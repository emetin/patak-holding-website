export type ProjectStatus = "completed" | "under-construction" | "coming-soon";

export type Project = {
  slug: string;
  title: string;
  location: string;
  status: ProjectStatus;
  category: string;
  summary: string;
  href: string;
};

export const projects: Project[] = [
  {
    slug: "miami-showroom-warehouses",
    title: "Miami Warehouse & Showroom",
    location: "Miami, Florida",
    status: "completed",
    category: "Commercial Real Estate",
    summary:
      "A strategic commercial facility supporting showroom, logistics, and hospitality textile operations in South Florida.",
    href: "/completed-projects",
  },
  {
    slug: "houston-showroom-warehouses",
    title: "Houston Warehouse & Showroom",
    location: "Houston, Texas",
    status: "completed",
    category: "Commercial Real Estate",
    summary:
      "A business-focused commercial project created to strengthen operational reach across the Southern United States.",
    href: "/completed-projects",
  },
  {
    slug: "baran-townhouses",
    title: "Baran Townhouses",
    location: "Miami, Florida",
    status: "under-construction",
    category: "Residential Development",
    summary:
      "A boutique townhouse development designed for elevated leasing, privacy, and modern family living.",
    href: "/baran-townhouses",
  },
];