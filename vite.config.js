import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

// Update SITE_URL when connecting a custom domain (e.g. https://ozfero.info/)
const rawSiteUrl = process.env.SITE_URL || 'https://ozfero.info/'
const SITE_URL = rawSiteUrl.endsWith('/') ? rawSiteUrl : `${rawSiteUrl}/`

const SEO_ROUTES = [
  {
    slug: 'about',
    title: 'About Ashique P K | 2K Global Entrepreneur & Investment Team Executive',
    description: 'Learn about Ashique P K — UAE-based technology entrepreneur, Co-Founder & MD of Ozfero Digital Solutions, and India-based Investment Team Executive from Kerala, India.',
    breadcrumb: 'About',
    priority: '0.9'
  },
  {
    slug: 'ventures',
    title: 'Companies & Ventures | Ozfero Digital Solutions, WE4V, Wavenpixel & Kickform',
    description: 'Explore Ashique P K’s primary business Ozfero Digital Solutions in Dubai and professional associations with WE4V Events, Wavenpixel, and Kickform Sports Academy.',
    breadcrumb: 'Companies & Ventures',
    priority: '0.9'
  },
  {
    slug: 'products',
    title: 'Products by Ozfero | Ozfero Offers & Attendance Payroll App',
    description: 'Discover digital products built by Ozfero Digital Solutions: Ozfero Offers deals discovery platform and the smart Attendance & Payroll workforce management app.',
    breadcrumb: 'Products',
    priority: '0.8'
  },
  {
    slug: 'moments',
    title: 'Moments & Community | Ashique P K in Dubai, UAE',
    description: 'Highlights from Dubai Run on Sheikh Zayed Road, podcast entrepreneurship interviews, international tech expos, and Dubai Fitness Challenge with Team Ozfero.',
    breadcrumb: 'Moments',
    priority: '0.7'
  },
  {
    slug: 'contact',
    title: 'Contact & Book a Meeting | Ashique P K (Dubai, UAE)',
    description: 'Connect with Ashique P K for software projects, SaaS partnerships, event collaborations, or investment inquiries. Call +971 58 554 4961 or book via WhatsApp.',
    breadcrumb: 'Contact',
    priority: '0.8'
  }
]

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function seoPlugin() {
  let outDir = 'dist'
  return {
    name: 'ashique-seo-prerender',
    configResolved(config) {
      outDir = config.build.outDir || 'dist'
    },
    transformIndexHtml(html) {
      return html.replace(/__SITE_URL__/g, SITE_URL)
    },
    closeBundle() {
      const distPath = path.resolve(outDir)
      const indexFile = path.join(distPath, 'index.html')
      if (!fs.existsSync(indexFile)) return

      const baseHtml = fs.readFileSync(indexFile, 'utf8')
      const today = new Date().toISOString().slice(0, 10)

      for (const route of SEO_ROUTES) {
        const routeUrl = `${SITE_URL}${route.slug}/`
        const safeTitle = escapeHtml(route.title)
        const safeDesc = escapeHtml(route.description)

        const breadcrumbSchema = JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
            { '@type': 'ListItem', position: 2, name: route.breadcrumb, item: routeUrl }
          ]
        })

        let pageHtml = baseHtml
          .replace('<meta name="asset-prefix" content="." />', '<meta name="asset-prefix" content=".." />')
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
          .replace(/<meta name="title" content="[^"]*" \/>/, `<meta name="title" content="${safeTitle}" />`)
          .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${safeDesc}" />`)
          .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${routeUrl}" />`)
          .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${routeUrl}" />`)
          .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${safeTitle}" />`)
          .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${safeDesc}" />`)
          .replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${safeTitle}" />`)
          .replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${safeDesc}" />`)
          .replace(/(src|href)="\.\/assets\//g, '$1="../assets/')
          .replace(/(src|href)="\.\/favicon/g, '$1="../favicon')
          .replace(/(src|href)="\.\/site\.webmanifest"/g, '$1="../site.webmanifest"')
          .replace('</head>', `  <script type="application/ld+json">${breadcrumbSchema}</script>\n</head>`)

        const routeDir = path.join(distPath, route.slug)
        fs.mkdirSync(routeDir, { recursive: true })
        fs.writeFileSync(path.join(routeDir, 'index.html'), pageHtml, 'utf8')
      }

      const sitemapUrls = [
        { loc: SITE_URL, changefreq: 'weekly', priority: '1.0' },
        ...SEO_ROUTES.map((r) => ({
          loc: `${SITE_URL}${r.slug}/`,
          changefreq: 'monthly',
          priority: r.priority
        }))
      ]

      const sitemapXml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...sitemapUrls.map(
          (u) =>
            `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
        ),
        '</urlset>',
        ''
      ].join('\n')

      fs.writeFileSync(path.join(distPath, 'sitemap.xml'), sitemapXml, 'utf8')

      const robotsTxt = [
        '# https://www.robotstxt.org/robotstxt.html',
        'User-agent: *',
        'Allow: /',
        '',
        `Sitemap: ${SITE_URL}sitemap.xml`,
        ''
      ].join('\n')

      fs.writeFileSync(path.join(distPath, 'robots.txt'), robotsTxt, 'utf8')
    }
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), seoPlugin()],
  base: './'
})
