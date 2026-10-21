/** Editorial copy based on the official site; provenance and ambiguities: CONTENT-SOURCES.md. */
export const company = {
  name: 'Patak Holdings',
  phone: '+1 (305) 751 2343',
  telephone: 'tel:+13057512343',
  address: '7110 NE 4th Ct, Miami, FL 33138, United States',
  map: 'https://www.google.com/maps/search/?api=1&query=7110+NE+4th+Ct+Miami+FL+33138',
}

export const navigation = [
  { href: '/our-projects', label: 'Our projects' },
  { href: '/baran-townhouses', label: 'Leasing' },
  { href: '/who-we-are', label: 'About us' },
  { href: '/contactus', label: 'Contact' },
]

export const companies = [
  {
    name: 'Globaltex Fine Linens',
    location: 'Hospitality & residential textiles',
    url: 'https://globaltexusa.com',
    description:
      'Founded in 2013, Globaltex Fine Linens brings Turkish textile craftsmanship to hotels, spas and private residences. Its collections connect the comfort of quality linens with the practical demands of hospitality.',
  },
  {
    name: 'Patak Textile',
    location: 'Denizli, Türkiye',
    url: 'https://www.pataktextile.com',
    description:
      'Rooted in Denizli’s textile tradition, Patak Textile combines manufacturing expertise with modern production methods. Customized textiles support hospitality and residential clients across domestic and international markets.',
  },
]

export const projects = [
  {
    slug: 'baran-townhouses',
    href: '/baran-townhouses',
    name: 'Baran Townhouses',
    location: 'Miami, Florida',
    type: 'Residential',
    status: 'Completed',
    leasing: true,
    image: '/projects/updated-2026/baran-hero.webp',
    gallery: [
      '/projects/updated-2026/baran-hero.webp',
      '/projects/updated-2026/baran-aerial.webp',
      '/projects/updated-2026/baran-exterior.webp',
    ],
    description:
      'Five completed boutique townhouses in Miami. Explore the residences and contact our team for current leasing information.',
  },
  {
    slug: 'miami-warehouse-showroom',
    href: '/projects/miami-warehouse-showroom',
    name: 'Miami Warehouse & Showroom',
    location: 'Miami, Florida',
    type: 'Commercial',
    status: 'Completed',
    leasing: false,
    image: '/projects/miami.webp',
    gallery: ['/projects/miami.webp'],
    description:
      'A combined logistics and textile presentation space, connecting hospitality buyers with collections and supporting access to Latin American and Caribbean markets.',
  },
  {
    slug: 'houston-warehouse-showroom',
    href: '/projects/houston-warehouse-showroom',
    name: 'Houston Warehouse & Showroom',
    location: 'Houston, Texas',
    type: 'Commercial',
    status: 'Completed',
    leasing: false,
    image: '/projects/houston.webp',
    gallery: ['/projects/houston.webp'],
    description:
      'A warehouse and showroom serving the Southern United States, bringing distribution operations and client product consultations into one setting.',
  },
  {
    slug: 'denizli-office-showroom',
    href: '/projects/denizli-office-showroom',
    name: 'Denizli Office & Showroom',
    location: 'Denizli, Türkiye',
    type: 'Office & showroom',
    status: 'Completed',
    leasing: false,
    image: '/projects/denizli.webp',
    gallery: ['/projects/denizli.webp'],
    description:
      'A workplace connecting management, product development and production coordination in Türkiye’s textile center.',
  },
  {
    slug: 'lavender-dome-hotel',
    href: '/projects/lavender-dome-hotel',
    name: 'Lavender Dome Hotel',
    location: 'Hospitality concept',
    type: 'Hospitality',
    status: 'Concept & prototype',
    leasing: false,
    image: '/projects/lavender.webp',
    gallery: ['/projects/lavender.webp'],
    description:
      'A hospitality project in concept and prototype development. Exploring dome architecture, a connection with nature and a distinctive guest experience. It is not an operating hotel.',
  },
]

export type PatakProject = {
  experience?: import('./cms/experience').Experience
  content?: Record<string, import('./cms/sections').ContentSection>
  address?: string
  id?: string
  slug: string
  href: string
  name: string
  location: string
  type: string
  status: string
  leasing: boolean
  image: string
  gallery: string[]
  galleryCaptions?: string[]
  description: string
  featured?: boolean
  heroTitle?: string
  heroDescription?: string
  seoTitle?: string
  seoDescription?: string
}

export const pageContent = {
  'little-river': {
    title: 'Little River: A Long-Term Perspective',
    description:
      'Explore the evolving Little River area in Miami, its district redevelopment plans and planned transit connections through Patak Holdings’ long-term perspective.',
  },
  home: {
    title: 'Construction, Real Estate & Leasing',
    description:
      'Explore Patak Holdings’ completed construction projects, real estate developments and Baran Townhouses leasing in Miami.',
  },
  'about-us': {
    title: 'Building spaces. Creating opportunities.',
    description:
      'Meet Patak Holdings, an investment group connecting textiles, real estate and international trade.',
  },
  'who-we-are': {
    title: 'Building spaces. Creating opportunities.',
    description:
      'Meet Patak Holdings and founder Ramazan Patak, connecting Turkish textile expertise with international markets.',
  },
  'our-companies': {
    title: 'Specialist companies. A shared perspective.',
    description:
      'Explore Globaltex Fine Linens and Patak Textile, the textile businesses within Patak Holdings.',
  },
  'our-projects': {
    title: 'Our projects',
    description:
      'Explore Patak Holdings’ commercial spaces in Miami, Houston and Denizli, and the Baran Townhouses residential project.',
  },
  'completed-projects': {
    title: 'Completed projects',
    description:
      'Discover completed residential, warehouse, showroom and office projects in Miami, Houston and Denizli.',
  },
  'under-construction-projects': {
    title: 'Concepts & future projects',
    description:
      'Explore Lavender Dome Hotel, a Patak Holdings project in concept and prototype development.',
  },
  'baran-townhouses': {
    title: 'Baran Townhouses',
    description:
      'Five completed boutique residences in Miami. Three bedrooms, two bathrooms and two car spaces per home. Explore leasing with Patak Holdings.',
  },
  contactus: {
    title: 'Let’s start a conversation.',
    description:
      'Contact Patak Holdings’ Miami corporate office for company, project and leasing inquiries.',
  },
} satisfies Record<string, { title: string; description: string }>

export type PatakSlug = keyof typeof pageContent
export type PatakPageCopy = {
  sections?: Record<string, import('./cms/sections').ContentSection>
  eyebrow?: string
  caption?: string
  button?: string
  secondaryButton?: string
  title: string
  description: string
  heading?: string
  introduction?: string
  heroImage?: string
  storyTitle?: string
  storyLead?: string
  storyBody?: string
}
export const isPatakSlug = (slug: string): slug is PatakSlug => Object.hasOwn(pageContent, slug)
