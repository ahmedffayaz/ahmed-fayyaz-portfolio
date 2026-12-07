import type { PortfolioData } from "@/types/portfolio";

export const caponeProjectFallbacks: PortfolioData["projects"] = [
  {
    slug: "capone-established",
    title: "Capone — Established B2B Platform",
    category: "Established B2B food commerce",
    company: "Technology Innovation",
    role: "Full Stack Developer",
    description:
      "The established Capone B2B food and bakery platform, with product, bakery, agent, ordering, and commerce workflows built on Symfony, Twig, and MySQL.",
    contributions: [
      "Built Twig page layouts and Symfony business logic for product, bakery, agent, and ordering workflows.",
      "Implemented REST endpoints and integrated Stripe payments and third-party services.",
      "Maintained MySQL workflows and validated endpoint behavior with Postman.",
    ],
    impact: "Extended the established platform's B2B commerce workflows and payment integrations.",
    image: "/images/project-gallery/capone-established/01.jpg",
    url: "https://www.capone-food.com/",
    stack: ["Symfony", "Twig", "MySQL", "REST APIs", "Stripe"],
    order: 2,
  },
  {
    slug: "capone-portal",
    title: "Capone — Newer B2B Portal",
    category: "Modernized B2B sales portal",
    company: "Technology Innovation",
    role: "Full Stack Developer",
    description:
      "A modernized customer portal built with Nuxt.js, TypeScript, and Pinia over Capone's existing Symfony backend, with sales analytics for bakery and restaurant accounts.",
    contributions: [
      "Improved frontend responsiveness while retaining the existing Symfony business services.",
      "Added client sales analytics, comparative bakery and restaurant reporting, product and inventory views, and centralized admin oversight of client records.",
      "Integrated supplier and pricing sources through supporting Node.js/Express services and GraphQL, with Redis caching for data-heavy workflows.",
    ],
    impact: "Modernized the customer experience and expanded sales visibility without replacing the established backend.",
    image: "/images/project-gallery/capone-portal/01.jpg",
    url: "https://sales.1-food.com/account/login/",
    stack: ["Nuxt.js", "TypeScript", "Pinia", "Symfony", "Node.js", "GraphQL", "Redis"],
    order: 3,
  },
];
