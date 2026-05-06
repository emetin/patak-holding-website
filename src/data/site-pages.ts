export type TextBlock = {
  title: string;
  eyebrow?: string;
  description: string;
  image?: string;
  href?: string;
  linkLabel?: string;
};

export type ProjectBlock = {
  title: string;
  location?: string;
  status?: string;
  category: string;
  description: string;
  image: string;
  href?: string;
  highlights: string[];
};

export const founderContent = {
  eyebrow: "Founder & CEO",
  name: "Ramazan Patak",
  image: "/images/home/ramazanpatak.jpg",
  description:
    "Ramazan Patak was born in Ceyhan, Turkey, and moved to Miami, Florida, in 2008. He is the founder and CEO of Globaltex Fine Linens and Patak Tekstil. In 2013, he established Globaltex Fine Linens with the vision of introducing Turkey’s rich textile tradition to international markets. Through his leadership, Patak has redefined standards of quality and durability by providing premium cotton products for luxury hotels and exclusive residences.",
  awards: [
    "Forbes Next 1000 Honor Award, 2021",
    "Miami Top 20 Under 40 Professionals, 2018",
    "Financial Times Top 50 Fastest Growing Companies Award",
    "Turkish Exporters Assembly Award",
  ],
};

export const companyBlocks: TextBlock[] = [
  {
    eyebrow: "Luxury Hospitality Textiles",
    title: "Globaltex Fine Linens",
    image: "/images/home/home.png",
    href: "https://www.globaltexusa.com/",
    linkLabel: "Visit Globaltex Fine Linens",
    description:
      "Globaltex Fine Linens is a leading brand in the luxury hospitality and residential textile sector, delivering the timeless quality of Turkish cotton craftsmanship to international markets. The company serves world-class hotels and exclusive residences with a commitment to elegance, comfort, durability, and responsible production.",
  },
  {
    eyebrow: "Vertical Textile Manufacturing",
    title: "Patak Textile",
    image: "/images/home/patak.jpg",
    href: "https://www.pataktextile.com/",
    linkLabel: "Visit Patak Textile",
    description:
      "Patak Textile is a vertically integrated textile manufacturer based in Denizli, Turkey, the heartland of Turkish textile heritage. With a strong focus on sustainability, innovation, and high-quality production, the company supplies domestic and global markets with customized textile solutions for hospitality and residential use.",
  },
  {
    eyebrow: "Investment & Development",
    title: "Patak Holding",
    image: "/images/home/main.png",
    description:
      "Patak Holding is a dynamic investment group operating across international trade, textiles, and construction sectors. The company focuses on responsible development, operational discipline, and long-term value creation through projects shaped by quality, safety, and modern living standards.",
  },
];

export const completedProjects: ProjectBlock[] = [
  {
    title: "Houston Warehouse & Showroom Project",
    location: "Houston, Texas",
    status: "Completed",
    category: "Commercial Real Estate",
    image: "/images/home/houston.png",
    description:
      "Strategically located to optimize service across the Southern United States, the Houston Warehouse & Showroom reflects Patak Holding’s focus on operational excellence and client engagement. The facility serves as both a logistics center and a refined showroom space for premium hospitality textiles.",
    highlights: [
      "Showroom and warehouse functionality",
      "Southern United States service coverage",
      "Business partner presentation area",
      "Operationally efficient commercial space",
    ],
  },
  {
    title: "Miami Warehouse & Showroom Project",
    location: "Miami, Florida",
    status: "Completed",
    category: "Commercial Real Estate",
    image: "/images/home/main.png",
    description:
      "Situated in one of the United States’ most dynamic commercial corridors, the Miami Warehouse & Showroom acts as a strategic gateway to Latin America and the Caribbean. The facility combines logistics capability with a curated showroom experience for designers, purchasing agents, and hospitality executives.",
    highlights: [
      "Strategic Miami location",
      "Gateway to Latin America and the Caribbean",
      "Curated hospitality showroom",
      "Commercial and logistics support",
    ],
  },
  {
    title: "Denizli Office Project",
    location: "Denizli, Turkey",
    status: "Completed",
    category: "Corporate Office",
    image: "/images/home/patakoffice.jpg",
    description:
      "Located in Turkey’s historic textile capital, the Denizli Office serves as a central point for Patak Holding’s global operations. The project brings together executive management, production coordination, international logistics, and innovation-focused teams under one modern working environment.",
    highlights: [
      "Modern headquarters environment",
      "Production and logistics coordination",
      "Located in Denizli textile region",
      "Collaboration-focused office planning",
    ],
  },
];

export const underConstructionProjects: ProjectBlock[] = [
  {
    title: "Baran Townhouses Miami",
    location: "Miami, Florida",
    status: "Under Construction",
    category: "Residential Development",
    image: "/images/home/baran.png",
    href: "/baran-townhouses",
    description:
      "Baran Townhouses Miami is a sustainable and minimalist lifestyle project designed in touch with nature. The development combines eco-conscious architecture, private living, and modern comfort through a limited collection of boutique townhouses.",
    highlights: [
      "5 boutique townhouse residences",
      "Sustainable and eco-modern approach",
      "Private outdoor living",
      "Modern family-focused planning",
    ],
  },
  {
    title: "Denizli Office & Showroom",
    location: "Denizli, Turkey",
    status: "Under Construction",
    category: "Office & Showroom Complex",
    image: "/images/home/patakofice2.jpg",
    description:
      "A modern office and showroom complex planned as a visionary trade hub in the heart of Denizli’s textile district. The space is designed to blend contemporary architecture, elegant meeting areas, product display zones, and operational efficiency.",
    highlights: [
      "Modern office and showroom complex",
      "Interactive product display areas",
      "Hospitality-focused guest experience",
      "Sustainable trade hub planning",
    ],
  },
  {
    title: "Lavender Dome Hotel Project",
    location: "Turkey",
    status: "Under Construction",
    category: "Hospitality Development",
    image: "/images/home/lavender.jpg",
    description:
      "Lavender Dome Hotel is an innovative tourism project that combines natural elegance, dome-shaped architecture, and the warmth of premium Turkish textiles. The project offers a sensory hospitality experience shaped by sustainability, comfort, and regional heritage.",
    highlights: [
      "Nature-integrated hotel concept",
      "Dome-inspired architecture",
      "Premium Turkish textile experience",
      "Sustainable tourism vision",
    ],
  },
];

export const baranTownhouses = {
  eyebrow: "Coming Soon",
  title: "Baran Townhouses",
  subtitle: "5 Boutique Townhouses Designed for Elevated Everyday Living",
  heroImage: "/images/home/baran.png",
  secondaryImage: "/images/gallery/1.jpg",
  description:
    "Baran Townhouses is a rare opportunity to secure a residence in a highly limited and architecturally considered development. Comprising just 5 boutique townhouses, this exclusive project is tailored for those who appreciate thoughtful design, lifestyle flexibility, and timeless street appeal.",
  leasing:
    "These residences will be available for lease, offering a premium rental option for those seeking quality, privacy, design, and convenience in one package.",
  facts: [
    {
      value: "5",
      label: "Unique Townhouses",
    },
    {
      value: "3",
      label: "Bedrooms",
    },
    {
      value: "2",
      label: "Bathrooms",
    },
    {
      value: "2",
      label: "Car Spaces",
    },
  ],
  features: [
    "Boutique residential development",
    "Private and peaceful living environment",
    "Open-plan kitchen and living area",
    "Private outdoor space",
    "Premium leasing opportunity",
    "Limited availability",
  ],
  gallery: [
    "/images/gallery/1.jpg",
    "/images/gallery/2.jpg",
    "/images/gallery/3.jpg",
    "/images/gallery/4.jpg",
    "/images/gallery/5.jpg",
    "/images/gallery/6.jpg",
  ],
};

export const contactDetails = {
  phone: "+1 (305) 751 2343",
  address: "7110 NE 4th Court, Miami, Florida, 33138",
  image: "/images/home/main.png",
  addressUrl:
    "https://www.google.com/maps/search/?api=1&query=7110%20NE%204th%20Court%2C%20Miami%2C%20Florida%2033138",
};