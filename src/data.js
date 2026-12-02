// EDIT YOUR LINKS AND TEXT HERE
const ROUTE_SLUGS = ['about', 'ventures', 'companies', 'products', 'moments', 'faq', 'contact']

export function assetUrl(path) {
  if (!path || !path.startsWith('./')) return path
  if (typeof document !== 'undefined') {
    const meta = document.querySelector('meta[name="asset-prefix"]')
    const prefix = meta ? meta.getAttribute('content') : '.'
    const pathname = window.location.pathname.replace(/\/+$/, '')
    const lastSeg = pathname.split('/').filter(Boolean).pop()
    if (ROUTE_SLUGS.includes(lastSeg)) {
      const rootPath = pathname.slice(0, -lastSeg.length) || '/'
      return rootPath.replace(/\/+$/, '') + '/' + path.slice(2)
    }
    if (prefix === '..') return '../' + path.slice(2)
  }
  return path
}

export const book = "https://wa.me/971585544961?text=Hi%20Ashique%2C%20I%27d%20like%20to%20book%20a%20meeting."
export const phone = "+971 58 554 4961"
export const roles = ["Co-Founder & MD", "India based Investment Team Executive", "Technology Entrepreneur", "Product Builder", "Digital Transformation Leader"]
export const statement = "I am a UAE-based technology entrepreneur, Co-Founder & Managing Director of Ozfero Digital Solutions, building innovative digital products and empowering businesses through technology and strategic digital transformation."
export const aboutText = "I am Ashique P K, a UAE-based entrepreneur, technology professional and business leader with a vision to build meaningful businesses and create opportunities across industries. I represent the identity of a 2K Global Entrepreneur, one shaped by innovation, strategic thinking, leadership and a forward-looking global business perspective."
export const aboutP2 = "As the Co-Founder and Managing Director of Ozfero Digital Solutions, I focus on digital innovation, technology-driven solutions, business development and long-term growth."
export const aboutP3 = "Beyond technology, I am associated with WE4V Events Dubai, Wave N Pixel Events Dubai and Kick Form Sports Academy Dubai, which expands my professional network across the events, creative and sports industries."
export const aboutQuote = "I believe in thinking beyond boundaries, turning ideas into opportunities and building businesses with a global perspective."
export const aboutExtra = `${aboutP2} ${aboutP3}`

export const associatedPartners = [
  { name: "Abdul Rasheed", role: "Associated Partner", icon: "🤝", image: "./assets/partner-abdul-rasheed.jpg" },
  { name: "Noufal Muhammed", role: "Associated Partner", icon: "🤝", image: "./assets/partner-noufal-muhammed.jpg" },
  { name: "Najad Abdul Salam", role: "Associated Partner", icon: "🤝", image: "./assets/partner-najad-abdul-salam.jpg" },
  { name: "Omar Salih", role: "Associated Partner", icon: "🤝" },
  { name: "Saidalavi", role: "Associated Partner", icon: "🤝" }
]

export const stats = [
  { value: "1", label: "Businesses" },
  { value: "5+", label: "Products & Services" },
  { value: "UAE", label: "Headquarters" },
  { value: "Global", label: "Vision" }
]

export const logos = [
  { name: "Ozfero Digital Solutions", src: "./assets/logo-ozfero.png", url: "https://ozfero.com/" },
  { name: "WE4V Events", src: "./assets/logo-weav.jpg", url: "https://we4vevents.com/" },
  { name: "Wavenpixel", src: "./assets/logo-wave.jpg", url: "https://wavenpixel.com/" },
  { name: "Kick Form", src: "./assets/logo-kick.jpg", url: "https://kickformuae.com/" },
  
]


export const ozfero = {
  name: "Ozfero Digital Solutions",
  url: "https://ozfero.com/",
  place: "Dubai, UAE",
  role: "Co-Founder & Managing Director",
  badge: "Primary Venture • Own Business",
  tagline: "My entrepreneurial venture, co-founded and managed with a shared vision of building innovative digital solutions and technology-driven businesses.",
  leadership: [
    { name: "Ashique P K", role: "Co-Founder & Managing Director", icon: "👨‍💼" },
    { name: "Abdul Rasheed & Team", role: "Co-Founder", icon: "🤝" }
  ],
  officialNote: "Ozfero Digital Solutions is our own business venture, with ownership and leadership as defined by the company’s official records.",
  logo: "./assets/logo-ozfero.png",
  services: [
    "Custom Software & Web Development",
    "Mobile Application Development",
    "SaaS Product Development",
    "CRM & Business Management Systems",
    "HRMS",
    "Attendance & Payroll Solutions",
    "Business Automation",
    "Digital Solutions for Businesses"
  ],
  flagship: "Ozfero Offers. A digital deals and offers platform connecting businesses with customers and helping users discover savings and exclusive offers.",
}

export const associations = [
  {
    num: "01",
    name: "WE4V Events",
    url: "https://we4vevents.com/",
    place: "Dubai, UAE",
    role: "Professional Associate | Management Coordination",
    badge: "Professional Associate • Events",
    logo: "./assets/logo-weav.jpg",
    text: "Associated with WE4V Events, contributing to management coordination, event operations and business activities.",
    services: [
      "Management Coordination",
      "Corporate Events & Exhibitions",
      "Event Operations & Planning"
    ]
  },
  {
    num: "02",
    name: "Wavenpixel",
    url: "https://wavenpixel.com/",
    place: "Dubai, UAE",
    role: "Professional Associate | Management Coordination",
    badge: "Professional Associate • Experiences",
    logo: "./assets/logo-wave.jpg",
    text: "Associated with Wavenpixel, a premium-focused events company specialising in events and experiences in Dubai.",
    services: [
      "Premium Event Experiences",
      "Event Production & Execution",
      "Luxury & Private Events"
    ]
  },
  {
    num: "03",
    name: "Kickform Sports Academy",
    url: "https://kickformuae.com/",
    place: "Dubai, UAE",
    role: "Professional Associate | Football Coach",
    badge: "Professional Associate • Sports",
    logo: "./assets/logo-kick.jpg",
    text: "Associated with Kickform Sports Academy, contributing to football coaching, player development and sports activities.",
    services: [
      "Football Coaching",
      "Player Development",
      "Sports Activities & Training"
    ]
  }
]

export const companies = associations;

export const products = [
  { name: "Ozfero Offers", icon: "./assets/icon-offers.jpg", text: "A digital deals and offers discovery platform developed by Ozfero Digital Solutions in the UAE. It connects businesses with customers through a centralised platform where users can discover exclusive deals, discounts, promotions, and hidden offers from local businesses.", shots: [["./assets/o1.jpg", "Offers home screen"], ["./assets/o2.jpg", "Reels with a restaurant offer"], ["./assets/o3.jpg", "Points and giveaways"], ["./assets/o4.jpg", "Redeem with your QR"]] },
  { name: "Attendance & Payroll Application", icon: "./assets/icon-att.jpg", text: "A smart workforce management solution by Ozfero Digital Solutions, designed to simplify employee attendance, workforce monitoring, and payroll management for businesses.", shots: [["./assets/a1.jpg", "Company settings"], ["./assets/a2.jpg", "Staff dashboard"], ["./assets/a3.jpg", "Add new staff"], ["./assets/a4.jpg", "Attendance calendar"]] },
]

export const moments = [
  {
    src: "./assets/moment-team.jpg",
    tag: "Team Ozfero",
    title: "Dubai Run on Sheikh Zayed Road",
    subtitle: "Leading the Ozfero Digital Solutions team across Dubai's iconic skyline",
    alt: "Ashique P K and the Ozfero team in branded sports jerseys on Sheikh Zayed Road Dubai"
  },
  {
    src: "./assets/pod.jpg",
    tag: "Studio & Voice",
    title: "Podcast & Entrepreneurship Dialogue",
    subtitle: "Conversations on technology innovation, leadership, and global business growth",
    alt: "Ashique P K at a studio podcast interview"
  },
  {
    src: "./assets/fair1.jpg",
    tag: "Global Expos",
    title: "International Tech Exhibition",
    subtitle: "Engaging with global partners, clients, and industry pioneers at trade fairs",
    alt: "Ashique P K in business discussions at an international exhibition booth"
  },
  {
    src: "./assets/moment-run.jpg",
    tag: "Community",
    title: "Dubai Fitness Challenge",
    subtitle: "Representing Ozfero Digital Solutions with pride at Dubai's flagship fitness event",
    alt: "Ashique P K in Ozfero Puma jersey giving thumbs-up with Dubai skyscrapers in the background"
  }
]

export const faqs = [
  {
    q: "Who is Ashique P K?",
    a: "Ashique P K is a UAE-based technology entrepreneur, 2K Global Entrepreneur, Co-Founder & Managing Director of Ozfero Digital Solutions in Dubai, and an India-based Investment Team Executive originally from Kerala, India."
  },
  {
    q: "What does Ozfero Digital Solutions build?",
    a: "Ozfero Digital Solutions builds custom software, web and mobile applications, SaaS products, CRM & business management systems, HRMS, attendance & payroll solutions, and business automation tools for businesses in the UAE and globally."
  },
  {
    q: "What are the flagship products by Ozfero?",
    a: "Ozfero's key products include Ozfero Offers (a digital deals, discounts, and hidden offers discovery platform in the UAE) and the Ozfero Attendance & Payroll Application (a smart workforce management, attendance tracking, and payroll system)."
  },
  {
    q: "Which organisations is Ashique P K associated with?",
    a: "Alongside leading Ozfero Digital Solutions, Ashique P K is professionally associated with WE4V Events Dubai (management coordination), Wavenpixel (premium events & experiences in Dubai), and Kickform Sports Academy UAE (football coaching and player development)."
  },
  {
    q: "How can I book a meeting or collaborate with Ashique P K?",
    a: "You can book a meeting directly via WhatsApp using the Book a Meeting button or call +971 58 554 4961 for technology projects, SaaS partnerships, event collaborations, or investment discussions."
  }
]
