import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring, useTransform, useMotionValue, useReducedMotion, useInView } from 'framer-motion'
import { assetUrl, book, phone, roles, statement, aboutText, aboutP2, aboutP3, aboutQuote, aboutExtra, logos, ozfero, associations, associatedPartners, products, moments, stats } from './data.js'

const ease = [0.22, 1, 0.36, 1]

function Reveal({ children, delay = 0, y = 36, className = '', as = 'div' }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })
  const [shown, setShown] = useState(false)
  const M = motion[as]

  useEffect(() => {
    if (shown || inView || reduce) {
      if (!shown) setShown(true)
      return
    }
    let rafCheck = 0
    const check = () => {
      rafCheck = 0
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      if (r.top < window.innerHeight * 0.96 && r.bottom > 0) {
        setShown(true)
      }
    }
    const scheduleCheck = () => {
      if (!rafCheck) rafCheck = requestAnimationFrame(check)
    }
    check()
    window.addEventListener('scroll', scheduleCheck, { passive: true })
    window.addEventListener('resize', scheduleCheck, { passive: true })
    return () => {
      if (rafCheck) cancelAnimationFrame(rafCheck)
      window.removeEventListener('scroll', scheduleCheck)
      window.removeEventListener('resize', scheduleCheck)
    }
  }, [shown, inView, reduce])

  return (
    <M
      ref={ref}
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      animate={reduce || shown ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.8, delay, ease }}
      style={{ willChange: shown ? 'auto' : 'transform, opacity' }}
    >
      {children}
    </M>
  )
}

function Progress() {
  const { scrollYProgress } = useScroll()
  const x = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  return <motion.div className="progress" style={{ scaleX: x }} />
}

function CursorGlow() {
  const x = useMotionValue(-600), y = useMotionValue(-600)
  const sx = useSpring(x, { stiffness: 110, damping: 20 }), sy = useSpring(y, { stiffness: 110, damping: 20 })
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const m = (e) => { x.set(e.clientX - 260); y.set(e.clientY - 260) }
    window.addEventListener('pointermove', m)
    return () => window.removeEventListener('pointermove', m)
  }, [x, y])
  return <motion.div className="glow" style={{ x: sx, y: sy }} aria-hidden="true" />
}

function ParticleField() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current, ctx = c.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = window.matchMedia('(pointer: coarse)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    const mouse = { x: -999, y: -999 }
    const LINK_DIST_SQ = 125 * 125
    const REPEL_DIST_SQ = 150 * 150
    const MOUSE_DIST_SQ = 170 * 170
    let w = 0, h = 0, raf = 0, pts = []

    const init = () => {
      w = window.innerWidth
      h = window.innerHeight
      c.width = w * dpr
      c.height = h * dpr
      c.style.width = w + 'px'
      c.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const cap = w < 768 ? 28 : 55
      const n = Math.min(cap, Math.max(18, Math.floor((w * h) / 24000)))
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4
      }))
    }

    const draw = () => {
      if (document.hidden && !reduce) return
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = 'rgba(21, 163, 72, 0.85)'
      ctx.lineWidth = 1

      for (let i = 0; i < pts.length; i++) {
        const p = pts[i]
        if (!reduce) {
          p.x += p.vx
          p.y += p.vy
          if (p.x < 0 || p.x > w) p.vx *= -1
          if (p.y < 0 || p.y > h) p.vy *= -1
          if (!coarse && mouse.x > -900) {
            const dx = p.x - mouse.x, dy = p.y - mouse.y
            const dSq = dx * dx + dy * dy
            if (dSq > 1 && dSq < REPEL_DIST_SQ) {
              const d = Math.sqrt(dSq)
              p.x += (dx / d) * 1.5
              p.y += (dy / d) * 1.5
            }
          }
        }
        ctx.beginPath()
        ctx.arc(p.x, p.y, 1.6, 0, 6.283)
        ctx.fill()

        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j]
          const dx = p.x - q.x, dy = p.y - q.y
          const dSq = dx * dx + dy * dy
          if (dSq < LINK_DIST_SQ) {
            const d = Math.sqrt(dSq)
            ctx.strokeStyle = `rgba(34, 197, 94, ${(1 - d / 125) * 0.4})`
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.stroke()
          }
        }

        if (!coarse && mouse.x > -900) {
          const mdx = p.x - mouse.x, mdy = p.y - mouse.y
          const mdSq = mdx * mdx + mdy * mdy
          if (mdSq < MOUSE_DIST_SQ) {
            const md = Math.sqrt(mdSq)
            ctx.strokeStyle = `rgba(21, 163, 72, ${(1 - md / 170) * 0.7})`
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(mouse.x, mouse.y)
            ctx.stroke()
          }
        }
      }
      if (!reduce) raf = requestAnimationFrame(draw)
    }

    const move = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }
    const leave = () => {
      mouse.x = -999
      mouse.y = -999
    }
    const onResize = () => {
      init()
      if (reduce) draw()
    }
    const onVisibility = () => {
      if (reduce) return
      cancelAnimationFrame(raf)
      if (!document.hidden) raf = requestAnimationFrame(draw)
    }

    init()
    draw()
    window.addEventListener('resize', onResize)
    if (!coarse) {
      window.addEventListener('pointermove', move, { passive: true })
      document.addEventListener('mouseleave', leave)
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      if (!coarse) {
        window.removeEventListener('pointermove', move)
        document.removeEventListener('mouseleave', leave)
      }
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return <canvas ref={ref} className="field" aria-hidden="true" />
}

function Typing({ words }) {
  const [i, setI] = useState(0), [t, setT] = useState(''), [del, setDel] = useState(false)
  useEffect(() => {
    const w = words[i]
    let id
    if (!del && t === w) id = setTimeout(() => setDel(true), 1400)
    else if (del && t === '') { setDel(false); setI((i + 1) % words.length) }
    else id = setTimeout(() => setT(w.slice(0, t.length + (del ? -1 : 1))), del ? 40 : 80)
    return () => clearTimeout(id)
  }, [t, del, i, words])
  return <span className="typing" aria-label={words[i]}>{t}<i className="caret" /></span>
}

function Magnetic({ children, className, href, ...rest }) {
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 15 }), sy = useSpring(y, { stiffness: 220, damping: 15 })
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * 0.3)
    y.set((e.clientY - r.top - r.height / 2) * 0.3)
  }
  return (
    <motion.a href={href} className={className} style={{ x: sx, y: sy }} onMouseMove={onMove}
      onMouseLeave={() => { x.set(0); y.set(0) }} {...rest}>{children}</motion.a>
  )
}

function Tilt({ children, className = '' }) {
  const ref = useRef(null)
  const rx = useMotionValue(0), ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 150, damping: 15 }), sry = useSpring(ry, { stiffness: 150, damping: 15 })
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height
    ry.set((px - 0.5) * 10); rx.set((0.5 - py) * 10)
    ref.current.style.setProperty('--mx', px * 100 + '%')
    ref.current.style.setProperty('--my', py * 100 + '%')
  }
  return (
    <motion.div ref={ref} className={'tilt ' + className} style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }}
      onMouseMove={onMove} onMouseLeave={() => { rx.set(0); ry.set(0) }}>{children}</motion.div>
  )
}

function Word({ w, i, n, p, reduce }) {
  const o = useTransform(p, [i / n, (i + 1) / n], [0.18, 1])
  return <motion.span style={{ opacity: reduce ? 1 : o }}>{w} </motion.span>
}

function ScrollText({ text }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 55%'] })
  const ws = text.split(' ')
  return <p ref={ref} className="scrolltext">{ws.map((w, i) => <Word key={i} w={w} i={i} n={ws.length} p={scrollYProgress} reduce={reduce} />)}</p>
}

function ParallaxImg({ src, alt, className = '' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  return (
    <div ref={ref} className={'pimg ' + className}>
      <motion.img style={{ y, scale: 1.18 }} src={src} alt={alt} loading="lazy" decoding="async" />
    </div>
  )
}

/* Kinetic Animated Counter for Stats */
function Counter({ value }) {
  const [display, setDisplay] = useState(0)
  const isNumeric = /^\d+/.test(value)
  const num = isNumeric ? parseInt(value, 10) : null
  const suffix = isNumeric ? value.replace(/^\d+/, '') : ''

  useEffect(() => {
    if (!isNumeric) return
    let start = 0
    const duration = 1500
    const startTime = performance.now()

    const step = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const easeProgress = 1 - Math.pow(1 - progress, 3)
      const current = Math.floor(easeProgress * num)
      setDisplay(current)
      if (progress < 1) {
        requestAnimationFrame(step)
      } else {
        setDisplay(num)
      }
    }
    const raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [num, isNumeric])

  if (!isNumeric) {
    return <span className="counter-text">{value}</span>
  }

  return (
    <span className="counter-num">
      {display}{suffix}
    </span>
  )
}

/* Futuristic 3D Parallax & Laser Pulse Hero Visual */
function HeroVisual() {
  const mx = useMotionValue(0), my = useMotionValue(0)
  const smx = useSpring(mx, { stiffness: 85, damping: 18 })
  const smy = useSpring(my, { stiffness: 85, damping: 18 })

  // 3D Parallax Layer Transformations
  const arcX = useTransform(smx, (v) => v * 0.35)
  const arcY = useTransform(smy, (v) => v * 0.35)
  const portraitX = useTransform(smx, (v) => v * 0.75)
  const portraitY = useTransform(smy, (v) => v * 0.75)
  const rotX = useTransform(smy, (v) => -v * 0.07)
  const rotY = useTransform(smx, (v) => v * 0.07)

  const badgeTopX = useTransform(smx, (v) => v * 1.35)
  const badgeTopY = useTransform(smy, (v) => v * 1.35)
  const badgeIndiaX = useTransform(smx, (v) => v * 1.45)
  const badgeIndiaY = useTransform(smy, (v) => v * 1.45)
  const badgeBotX = useTransform(smx, (v) => v * 1.6)
  const badgeBotY = useTransform(smy, (v) => v * 1.6)

  const onHeroMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    mx.set(x * 0.14)
    my.set(y * 0.14)
  }

  const onHeroLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <div className="hero-visual-wrap" onMouseMove={onHeroMove} onMouseLeave={onHeroLeave}>
      {/* Neon Crescent Glow Arc with Animated Laser Pulses & Traveling Satellite */}
      <motion.div className="neon-arc-container" style={{ x: arcX, y: arcY }} aria-hidden="true">
        <svg viewBox="0 0 500 500" className="neon-arc-svg">
          <defs>
            <linearGradient id="neonGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#15A348" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#22C55E" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#07150E" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="laserGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#15A348" stopOpacity="1" />
              <stop offset="50%" stopColor="#86EFAC" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#22C55E" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Deep Ambient Neon Back-Glow */}
          <circle cx="270" cy="230" r="200" fill="none" stroke="url(#neonGradient)" strokeWidth="8" opacity="0.35" />

          {/* Moving Laser Beam Ring */}
          <circle cx="270" cy="230" r="200" fill="none" stroke="url(#laserGrad)" strokeWidth="3" className="laser-beam-ring" />

          {/* Counter-Rotating Dashed Orbit Ring */}
          <circle cx="270" cy="230" r="224" fill="none" stroke="rgba(21, 163, 72, 0.4)" strokeWidth="1.5" className="orbit-dashed-ring" />

          {/* Satellite Orbit with Glowing Particle */}
          <g className="satellite-orbit">
            <circle cx="270" cy="230" r="180" fill="none" stroke="rgba(34, 197, 94, 0.25)" strokeWidth="1" />
            <circle cx="450" cy="230" r="4.5" fill="#15A348" className="satellite-spark" />
          </g>
        </svg>
        <div className="neon-radial-ambient" />
      </motion.div>

      {/* Main High-Res Portrait Frame with 3D Parallax & Gentle Levitation */}
      <motion.div
        className="portrait-frame"
        style={{ x: portraitX, y: portraitY, rotateX: rotX, rotateY: rotY }}
        animate={{ y: [-5, 5, -5] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
      >
        <div className="portrait-hologram-shimmer" />
        <img
          src={assetUrl('./assets/hero-new.jpg')}
          alt="Ashique P K - Co-Founder & Managing Director"
          className="portrait-photo"
          fetchPriority="high"
          decoding="async"
        />
        <div className="portrait-fade-overlay" />
      </motion.div>

      {/* Dynamic Floating Badges with Multi-Layer Parallax & Levitation */}
      <motion.div
        className="float-badge top-badge"
        style={{ x: badgeTopX, y: badgeTopY }}
        animate={{ y: [-6, 6, -6] }}
        transition={{ repeat: Infinity, duration: 4.8, ease: "easeInOut" }}
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.1 }}
      >
        <div className="badge-pulse-dot" />
        <div>
          <strong>Co-Founder &amp; MD</strong>
          <span>Ozfero Digital Solutions</span>
        </div>
      </motion.div>

      <motion.div
        className="float-badge india-badge"
        style={{ x: badgeIndiaX, y: badgeIndiaY }}
        animate={{ y: [-5, 5, -5] }}
        transition={{ repeat: Infinity, duration: 5.2, ease: "easeInOut", delay: 0.4 }}
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.1 }}
      >
        <span className="badge-icon-globe">🇮🇳</span>
        <div>
          <strong>India Based</strong>
          <span>Investment Team Executive</span>
        </div>
      </motion.div>

      <motion.div
        className="float-badge bottom-badge"
        style={{ x: badgeBotX, y: badgeBotY }}
        animate={{ y: [6, -6, 6] }}
        transition={{ repeat: Infinity, duration: 5.4, ease: "easeInOut" }}
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.1 }}
      >
        <span className="badge-icon-globe">🌐</span>
        <div>
          <strong>UAE Based</strong>
          <span>Building Global Impact</span>
        </div>
      </motion.div>
    </div>
  )
}

function Nav() {
  return (
    <header className="nav">
      <div className="wrap navrow">
        <a className="brand" href={assetUrl('./')} onClick={(e) => navigateSection(e, 'top', './')}>
          <span className="brand-dot">●</span> Ashique P K
        </a>
        <nav aria-label="Main">
          <a href={assetUrl('./about/')} onClick={(e) => navigateSection(e, 'about', './about/')}>About</a>
          <a href={assetUrl('./ventures/')} onClick={(e) => navigateSection(e, 'companies', './ventures/')}>Companies</a>
          <a href={assetUrl('./products/')} onClick={(e) => navigateSection(e, 'products', './products/')}>Products</a>
          <a href={assetUrl('./moments/')} onClick={(e) => navigateSection(e, 'moments', './moments/')}>Moments</a>
          <Magnetic className="btn primary small" href={book}>Book a Meeting</Magnetic>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap herogrid">
        <div>
          <div className="status-pill">
            <span className="pulse-dot" /> Tech Entrepreneur • Co-Founder • India based Investment Team Executive
          </div>
          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease }}>
            Ashique P K
          </motion.h1>
          <motion.p className="role" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.8 }}>
            Co-Founder &amp; Managing Director | Technology &amp; Digital Solutions
          </motion.p>
          <motion.p className="typeline" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
            2K Global Entrepreneur: <Typing words={roles} />
          </motion.p>
          <motion.p className="statement" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.8, ease }}>
            {statement}
          </motion.p>
          <motion.div className="ctas" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.8, ease }}>
            <Magnetic className="btn primary" href={book}>Book a Meeting</Magnetic>
            <Magnetic className="btn ghost" href={assetUrl('./contact/')} onClick={(e) => navigateSection(e, 'contact', './contact/')}>Contact Me</Magnetic>
          </motion.div>

          <div className="hero-stats">
            {stats.map((s) => (
              <div className="stat-item" key={s.label}>
                <strong><Counter value={s.value} /></strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease }}>
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  )
}

function Marquee() {
  const row = [...logos, ...logos, ...logos, ...logos]
  return (
    <div className="marquee" aria-label="Ventures">
      <div className="track">
        {row.map((l, i) => (
          <a
            href={l.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mlogo"
            key={i}
            title={`Visit ${l.name} (${l.url})`}
            aria-label={`Visit ${l.name} website`}
          >
            <img src={assetUrl(l.src)} alt={i < logos.length ? l.name : ''} />
          </a>
        ))}
      </div>
    </div>
  )
}

function About() {
  return (
    <section className="about" id="about">
      <div className="wrap aboutgrid">
        <Reveal><ParallaxImg src={assetUrl('./assets/about.jpg')} alt="Ashique P K standing outdoors among tropical plants" className="tall" /></Reveal>
        <div>
          <Reveal as="h2">About</Reveal>
          <ScrollText text={aboutText} />
          <Reveal>
            <div className="about-extended-text">
              <p className="about-para">{aboutP2}</p>
              <p className="about-para muted">{aboutP3}</p>
              <blockquote className="about-quote">
                <span>“</span>{aboutQuote}<span>”</span>
              </blockquote>
            </div>
          </Reveal>
          <Reveal>
            <dl className="facts">
              <div><dt>Based in</dt><dd>Dubai, UAE</dd></div>
              <div><dt>Originally from</dt><dd>Kerala, India</dd></div>
              <div><dt>Executive Role</dt><dd>India based Investment Team Executive</dd></div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Services({ list }) {
  return <ul className="svc">{list.map((s) => <li key={s}>{s}</li>)}</ul>
}

function Companies() {
  return (
    <section id="companies">
      <div className="wrap">
        <Reveal as="h2">Companies &amp; Ventures</Reveal>
        <Reveal>
          <p className="muted lead">
            Entrepreneurial ventures and professional associations across technology, events, and sports.
          </p>
        </Reveal>

        {/* 1. OZFERO DIGITAL SOLUTIONS (OWN VENTURE) */}
        <div className="tier-container primary-tier">
          <div className="tier-header-bar">
            <span className="badge-tier own">★ Own Business Venture</span>
            <span className="tier-subtitle">Ownership &amp; Leadership Defined by Official Records</span>
          </div>

          <Reveal>
            <Tilt className="feature primary-feature">
              <div>
                <a
                  href={ozfero.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="logo feature-logo"
                  title={`Visit ${ozfero.name} (${ozfero.url})`}
                  aria-label={`Visit ${ozfero.name} website`}
                >
                  <img src={assetUrl(ozfero.logo)} alt="Ozfero Digital Solutions logo" loading="lazy" decoding="async" />
                </a>
                <div className="meta-badge-row">
                  <span className="badge-highlight">Flagship Technology Venture</span>
                  <p className="place">{ozfero.place}</p>
                </div>
                <h3>{ozfero.name}</h3>
                <p className="venture-lead-text">{ozfero.tagline}</p>

                {/* Leadership Section */}
                <div className="leadership-section">
                  <h4 className="leadership-title">Leadership</h4>
                  <div className="leadership-grid">
                    {ozfero.leadership.map((l) => (
                      <div className="leader-pill" key={l.name}>
                        <span className="leader-icon">{l.icon}</span>
                        <div>
                          <strong>{l.name}</strong>
                          <span>{l.role}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="official-records-notice">
                    <span className="notice-icon">🛡️</span>
                    <p>{ozfero.officialNote}</p>
                  </div>
                </div>
              </div>

              <div>
                <h3>Services &amp; Capabilities</h3>
                <Services list={ozfero.services} />
                <div className="flag">
                  <strong>Flagship product:</strong> {ozfero.flagship}
                </div>
              </div>
            </Tilt>
          </Reveal>
        </div>

        {/* 2. PROFESSIONAL ASSOCIATIONS */}
        <div className="tier-container associated-tier">
          <div className="tier-header-alt">
            <div className="associations-header-badge">
              <span className="badge-highlight-alt">Executive Roles &amp; Collaborations</span>
            </div>
            <Reveal as="h3">PROFESSIONAL ASSOCIATIONS</Reveal>
            <Reveal>
              <p className="associations-intro-text">
                Alongside my entrepreneurial journey with Ozfero Digital Solutions, I maintain professional associations with organisations across events, business management and sports.
              </p>
            </Reveal>
          </div>

          <div className="associations-grid">
            {associations.map((a, i) => (
              <Reveal key={a.name} delay={i * 0.1}>
                <Tilt className="association-card">
                  <div className="assoc-top-row">
                    <span className="assoc-num">{a.num}</span>
                    <span className="partner-badge">{a.badge}</span>
                  </div>

                  <a
                    href={a.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="logo small"
                    title={`Visit ${a.name} (${a.url})`}
                    aria-label={`Visit ${a.name} website`}
                  >
                    <img src={assetUrl(a.logo)} alt={a.name + ' logo'} loading="lazy" decoding="async" />
                  </a>

                  <p className="place">{a.place}</p>
                  <h3>{a.name}</h3>
                  <div className="assoc-role-tag">{a.role}</div>
                  <p className="muted assoc-desc">{a.text}</p>
                  <Services list={a.services} />
                </Tilt>
              </Reveal>
            ))}
          </div>

          {/* 3. ASSOCIATED PARTNERS & COLLABORATIVE NETWORK */}
          <div className="partners-wrapper">
            <div className="partners-header">
              <span className="badge-highlight-alt">Partnership Network</span>
              <Reveal as="h4">Associated Partners &amp; Key Collaborators</Reveal>
              <Reveal>
                <p className="partners-intro-text">
                  Key partners and associates collaborating across business ventures, events, and strategic initiatives.
                </p>
              </Reveal>
            </div>

            <div className="partners-grid">
              {associatedPartners.map((p, idx) => (
                <Reveal key={p.name} delay={idx * 0.08}>
                  <div className="partner-pill">
                    <span className={p.image ? 'partner-icon has-photo' : 'partner-icon'}>
                      {p.image ? (
                        <img
                          src={assetUrl(p.image)}
                          alt={p.name}
                          className="partner-photo"
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        p.icon || '🤝'
                      )}
                    </span>
                    <div className="partner-details">
                      <strong>{p.name}</strong>
                      <span>{p.role}</span>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Products() {
  return (
    <section id="products">
      <div className="wrap">
        <Reveal as="h2">Products by Ozfero</Reveal>
        <Reveal><p className="muted lead">Two apps built by Ozfero Digital Solutions.</p></Reveal>
        {products.map((p) => (
          <div className="product" key={p.name}>
            <Reveal>
              <img className="ico" src={assetUrl(p.icon)} alt={p.name + ' icon'} loading="lazy" decoding="async" />
              <h3>{p.name}</h3>
              <p className="muted">{p.text}</p>
            </Reveal>
            <div className="shots" tabIndex={0} aria-label={p.name + ' screens'}>
              {p.shots.map(([src, alt], i) => <img key={src} src={assetUrl(src)} alt={alt} loading="lazy" decoding="async" style={{ animationDelay: i * 0.7 + 's' }} />)}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Moments() {
  return (
    <section id="moments">
      <div className="wrap">
        <Reveal as="h2">Moments</Reveal>
        <Reveal>
          <p className="muted lead">
            Snapshots from studio conversations, global exhibitions, team culture, and community moments across Dubai.
          </p>
        </Reveal>
        <div className="momentgrid">
          {moments.map((m, idx) => (
            <Reveal key={m.src} delay={idx * 0.1}>
              <div className="moment-card">
                <ParallaxImg src={assetUrl(m.src)} alt={m.alt} />
                <div className="moment-overlay">
                  <span className="moment-badge">{m.tag}</span>
                  <div className="moment-content">
                    <h3>{m.title}</h3>
                    <p>{m.subtitle}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact">
      <div className="wrap">
        <Reveal className="cta">
          <h2>Let’s build something together.</h2>
          <p>Partnerships, software projects, events or investment. Book a meeting and tell me what you have in mind.</p>
          <div className="ctas center">
            <Magnetic className="btn primary" href={book}>Book a Meeting</Magnetic>
            <Magnetic className="btn ghost" href={'tel:' + phone.replace(/\s/g, '')}>Contact Me: {phone}</Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function MobileTabBar() {
  const [activeTab, setActiveTab] = useState('top')

  useEffect(() => {
    const sections = ['top', 'about', 'companies', 'products', 'contact']
    const handleScroll = () => {
      const scrollPos = window.scrollY + 220
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && el.offsetTop <= scrollPos) {
          setActiveTab(sections[i])
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className="mobile-tab-bar" aria-label="Mobile Navigation">
      <a href={assetUrl('./')} onClick={(e) => navigateSection(e, 'top', './')} className={`tab-item ${activeTab === 'top' ? 'active' : ''}`}>
        <svg className="tab-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
        <span>Home</span>
      </a>
      <a href={assetUrl('./about/')} onClick={(e) => navigateSection(e, 'about', './about/')} className={`tab-item ${activeTab === 'about' ? 'active' : ''}`}>
        <svg className="tab-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        <span>About</span>
      </a>
      <a href={assetUrl('./ventures/')} onClick={(e) => navigateSection(e, 'companies', './ventures/')} className={`tab-item ${activeTab === 'companies' ? 'active' : ''}`}>
        <svg className="tab-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
        <span>Ventures</span>
      </a>
      <a href={assetUrl('./products/')} onClick={(e) => navigateSection(e, 'products', './products/')} className={`tab-item ${activeTab === 'products' ? 'active' : ''}`}>
        <svg className="tab-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>
        <span>Apps</span>
      </a>
      <a href={book} target="_blank" rel="noopener noreferrer" className="tab-item tab-book">
        <svg className="tab-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
        <span>Book</span>
      </a>
    </nav>
  )
}

const SECTION_ROUTES = {
  about: 'about',
  ventures: 'companies',
  companies: 'companies',
  products: 'products',
  moments: 'moments',
  contact: 'contact',
}

function scrollToSection(sectionId) {
  const el = document.getElementById(sectionId)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function navigateSection(e, sectionId, routePath) {
  e.preventDefault()
  scrollToSection(sectionId)
  if (typeof window !== 'undefined' && window.history?.replaceState) {
    try {
      window.history.replaceState(null, '', assetUrl(routePath))
    } catch {
      // Ignore history errors on non-HTTP contexts
    }
  }
}

export default function App() {
  useEffect(() => {
    const seg = window.location.pathname.replace(/\/+$/, '').split('/').filter(Boolean).pop()
    const targetId = SECTION_ROUTES[seg]
    if (targetId) {
      const id = setTimeout(() => scrollToSection(targetId), 120)
      return () => clearTimeout(id)
    }
  }, [])

  return (
    <>
      <Progress /><CursorGlow /><Nav />
      {/* Global Animated Cyber Background spanning across all sections */}
      <div className="global-bg" aria-hidden="true">
        <div className="aurora" />
        <div className="cyber-grid" />
        <ParticleField />
      </div>

      <main>
        <Hero />
        <div className="section-blur" aria-hidden="true" />
        <Marquee />
        <div className="section-blur" aria-hidden="true" />
        <About />
        <div className="section-blur" aria-hidden="true" />
        <Companies />
        <div className="section-blur" aria-hidden="true" />
        <Products />
        <div className="section-blur" aria-hidden="true" />
        <Moments />
        <div className="section-blur" aria-hidden="true" />
        <Contact />
      </main>
      <footer>
        <div className="wrap footer-inner">
          <nav className="footer-nav" aria-label="Footer Navigation">
            <a href={assetUrl('./')} onClick={(e) => navigateSection(e, 'top', './')}>Home</a>
            <a href={assetUrl('./about/')} onClick={(e) => navigateSection(e, 'about', './about/')}>About</a>
            <a href={assetUrl('./ventures/')} onClick={(e) => navigateSection(e, 'companies', './ventures/')}>Companies &amp; Ventures</a>
            <a href={assetUrl('./products/')} onClick={(e) => navigateSection(e, 'products', './products/')}>Products</a>
            <a href={assetUrl('./moments/')} onClick={(e) => navigateSection(e, 'moments', './moments/')}>Moments</a>
            <a href={assetUrl('./contact/')} onClick={(e) => navigateSection(e, 'contact', './contact/')}>Contact</a>
          </nav>
          <p className="footer-copy">© 2026 Ashique P K. Co-Founder &amp; MD, Ozfero Digital Solutions, Dubai, UAE.</p>
        </div>
      </footer>
      <MobileTabBar />
    </>
  )
}
