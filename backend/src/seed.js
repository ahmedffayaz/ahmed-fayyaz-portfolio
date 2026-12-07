import mongoose from "mongoose";
import { pathToFileURL } from "node:url";
import { connectDatabase } from "./config/db.js";
import { Portfolio } from "./models/Portfolio.js";

export const portfolio = {
  key: "main",
  contentVersion: 20,
  profile: {
    name: "Ahmed Fayyaz",
    title: "Senior Full Stack Developer",
    email: "ahmedfayyaz7891@gmail.com",
    whatsappNumber: "923008467030",
    experienceLabel: "7+ years",
    eyebrow: "I turn complex business workflows into dependable software.",
    summary:
      "Senior full-stack developer with 7+ years of experience building multi-tenant SaaS and ERP systems, AI and LLM workflow automation, e-commerce, and B2B products from requirements through production delivery.",
    location: "Lahore, Pakistan",
    availability: "Open to ambitious products and technical conversations",
    heroImage: "/images/professional-monochrome-portrait.webp",
    workspaceImage: "/images/monochrome-developer-at-work.webp",
    resumeUrl: "/Ahmed_Fayyaz_CV.pdf",
    linkedinUrl: "https://www.linkedin.com/in/im-ahmed-fayyaz",
    githubUrl: "https://github.com/ahmedffayaz",
    stats: [
      { value: "7+", label: "Years in product delivery" },
      { value: "6", label: "Selected case studies" },
      { value: "End to end", label: "Interface, API, data, delivery" },
    ],
  },
  site: {
    navigation: [
      { label: "Work", href: "#work" },
      { label: "Expertise", href: "#expertise" },
      { label: "Experience", href: "#experience" },
      { label: "Contact", href: "#contact" },
    ],
    header: {
      availabilityLabel: "Available",
      contactCta: "Let’s talk",
    },
    hero: {
      headline: "Complex systems.",
      headlineAccent: "Clear products.",
      primaryCta: "Explore my work",
      resumeCta: "Download CV",
      currentFocusLabel: "Current focus",
      currentFocus: "Multi-tenant SaaS & workflow automation",
    },
    sections: {
      work: {
        index: "01",
        kicker: "Selected case studies",
        title: "The product, the ownership, the outcome.",
        body: "Production systems presented through the problem space, the engineering I owned, and the value delivered.",
      },
      expertise: {
        index: "02",
        kicker: "Technical range",
        title: "Strong on both sides of the stack.",
        body: "I connect product thinking with implementation detail—shaping data, APIs, integrations, and interfaces as one system.",
      },
      experience: {
        index: "03",
        kicker: "Experience",
        title: "From backend foundations to full product ownership.",
        body: "Seven years of full-stack product delivery, from early API and interface work to owning complete features and production systems across SaaS, commerce, ERP, banking, logistics, and automation.",
      },
    },
    projectLabels: {
      context: "Product context",
      ownership: "What I owned",
      value: "Delivered value",
      selectedSystem: "Selected system",
      fallbackRole: "Full Stack Development",
    },
    feature: {
      quote: "Good software makes a difficult process feel",
      emphasis: "obvious.",
      workspaceImageAlt: "Ahmed Fayyaz working at his laptop in an office",
      educationLabel: "Education",
      certificationsLabel: "Certifications",
    },
    contact: {
      eyebrow: "Start a conversation",
      title: "Have a product in mind?",
      body: "Share the problem, timeline, or technical challenge. I’ll review it and reply with the most useful next step.",
    },
    footer: {
      backToTopLabel: "Back to top",
    },
  },
  skillGroups: [
    {
      title: "Backend systems",
      description: "Production APIs and business logic designed around clear boundaries, secure access, and maintainable services.",
      skills: ["Laravel", "Symfony", "PHP", "Node.js", "Express", "Python", "FastAPI", "REST", "GraphQL", "OOP / SOLID"],
    },
    {
      title: "Product interfaces",
      description: "Responsive product interfaces translated from real workflows and Figma—not isolated screens.",
      skills: ["Vue.js", "Nuxt.js", "React", "Next.js", "TypeScript", "Pinia", "Tailwind CSS", "Livewire"],
    },
    {
      title: "Data & delivery",
      description: "Data models, storage, caching, and delivery practices that keep products reliable as requirements grow.",
      skills: ["MySQL", "PostgreSQL", "MongoDB", "Redis", "Database Design", "AWS services", "CI/CD", "Git / GitHub / GitLab", "Docker", "Agile / Scrum"],
    },
    {
      title: "APIs & automation",
      description: "Third-party and AI integrations shaped into dependable features, documented flows, and useful automation.",
      skills: ["OpenAI", "Google APIs", "SEO / Audit APIs", "Shopware", "Payment gateways", "Swagger / OpenAPI", "VideoGen", "Postman"],
    },
  ],
  experiences: [
    {
      company: "XpertDigi",
      role: "Full Stack Web Developer",
      location: "Lahore",
      period: "Aug 2025 — Present",
      summary: "Delivering full-stack SaaS, SEO automation, and generative video features across Laravel/Vue.js and Next.js/FastAPI products.",
      highlights: [
        "Built MY AIO SEO workflows with Laravel, Vue.js, and MySQL, integrating BrightLocal, Serpstat, OpenAI, and Google APIs for audits, search insights, and automated reporting.",
        "Developed Next.js/TypeScript interfaces and FastAPI services for agency accounts, teams, subscriptions, role-based access, and client quotas; integrated Stripe billing and documented APIs with Swagger/OpenAPI.",
        "Created Python/VideoGen workflows for prompt-to-video, voice, and audio generation, using Redis, queued jobs, and AWS S3 for long-running tasks and generated assets.",
        "Partnered with product, business analysis, and QA teams on Agile delivery, code reviews, CI/CD, release validation, and production deployments.",
      ],
    },
    {
      company: "Technology Innovation",
      role: "Full Stack Developer",
      location: "Lahore",
      period: "Jun 2024 — Jul 2025",
      summary: "Built and modernized Capone's B2B food and bakery commerce platform across its established Symfony application and newer customer portal.",
      highlights: [
        "Developed product, bakery, agent, and ordering workflows with Symfony, Twig, and MySQL; built REST APIs and integrated Stripe and third-party services.",
        "Modernized the customer portal with Nuxt.js, TypeScript, and Pinia over the existing Symfony backend, adding client and admin sales analytics and comparative reporting.",
        "Built Node.js/Express services and GraphQL queries to normalize supplier and pricing data; implemented supplier, discount, markup, and sales price calculations with Redis caching.",
        "Worked with an Italy-based project manager and QA team to clarify requirements, resolve QA findings, review code, and deploy releases through CI/CD.",
      ],
    },
    {
      company: "The Right Software",
      role: "Full Stack Developer",
      location: "Islamabad",
      period: "May 2022 — Apr 2024",
      summary: "Delivered full-stack e-commerce and ERP features using Laravel, Vue.js, Livewire, and MySQL for products spanning marketplace and business operations.",
      highlights: [
        "Built Cash Black marketplace workflows across cosmetics, clothing, footwear, and hotel bookings with Laravel, Vue.js, Blade, and MySQL.",
        "Developed The Right Apps ERP with Laravel and Livewire, including custom business processes, event-driven UI updates, role-specific navigation, and granular Spatie permissions.",
        "Designed MySQL schemas and Eloquent relationships, applying OOP/SOLID across controllers, services, and middleware; gathered requirements directly from clients in the UK and Canada.",
        "Delivered changes through GitLab merge requests, code reviews, and Jira-managed Agile sprints.",
      ],
    },
    {
      company: "SoftSquare",
      role: "Laravel Backend Developer",
      location: "Lahore",
      period: "Feb 2020 — Apr 2022",
      summary: "Developed secure Laravel APIs and financial business logic for Finwiz, a banking platform supporting customer calculations and balance management.",
      highlights: [
        "Implemented token-based authentication and role-based authorization for sensitive financial and customer account workflows.",
        "Designed and optimized MySQL queries and Eloquent relationships, applying OOP/SOLID to keep financial logic consistent and maintainable.",
        "Prepared Swagger/OpenAPI specifications and Postman collections, documented mobile API contracts, and coordinated integration with mobile developers and QA through Git-based code review.",
      ],
    },
    {
      company: "Apponative",
      role: "Full Stack Developer",
      location: "Lahore",
      period: "Mar 2019 — Jan 2020",
      summary: "Built Moving with Sam, a logistics and booking platform for home relocation, travel, luggage, parcel, and courier services.",
      highlights: [
        "Delivered responsive React interfaces, Laravel REST APIs, backend logic, MySQL workflows, booking journeys, and delivery integrations.",
        "Stored uploaded files and media in AWS S3, validated endpoints with Postman, and coordinated frontend/backend delivery through Git and GitHub.",
      ],
    },
  ],
  projects: [
    {
      slug: "my-aio",
      title: "MY AIO",
      category: "SEO automation platform",
      company: "XpertDigi",
      role: "Full Stack Developer",
      description:
        "An SEO automation app covering site audits, local-search insights, and automated reporting, alongside agency account, subscription, client-quota, and video-generation workflows.",
      contributions: [
        "Built responsive Laravel/Vue.js features with Tailwind CSS for site audits, local-search insights, and automated reports; integrated BrightLocal and Serpstat for SEO data and OpenAI and Google APIs for recommendations.",
        "Delivered Next.js/TypeScript interfaces and FastAPI services for agency teams, subscriptions, role-based access, and client quotas, with Stripe billing and Swagger/OpenAPI documentation.",
        "Developed Python/VideoGen workflows for prompt-to-video generation, voice selection, and background audio, using Redis, queued jobs, and AWS S3 for generated assets.",
      ],
      impact: "Connected SEO data, AI-assisted recommendations, agency subscriptions, and video-generation workflows across the MY AIO product.",
      image: "/images/project-gallery/my-aio/03.png",
      url: "https://app.myaio.com",
      stack: ["Laravel", "Vue.js", "Tailwind CSS", "Next.js", "FastAPI", "Python", "MySQL"],
      order: 1,
    },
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
    {
      slug: "cash-black",
      title: "Cash Black",
      category: "E-commerce marketplace",
      company: "The Right Software",
      role: "Full Stack Developer",
      description:
        "A multi-category e-commerce marketplace spanning cosmetics, clothing, footwear, and hotel bookings, built with Laravel, Vue.js, Blade, and MySQL.",
      contributions: [
        "Delivered Laravel business logic and Vue.js interfaces for a multi-category marketplace with MySQL-backed product and service workflows.",
        "Built reusable business logic to support the different product and booking journeys.",
      ],
      impact: "Delivered shared marketplace workflows across retail categories and hotel bookings.",
      image: "/images/project-gallery/cash-black/03.jpg",
      url: "https://cashblack.com",
      stack: ["Laravel", "Vue.js", "Blade", "MySQL"],
      order: 4,
    },
    {
      slug: "the-right-apps",
      title: "The Right Apps",
      category: "Business ERP",
      company: "The Right Software",
      role: "Full Stack Developer",
      description:
        "A Laravel and Livewire ERP delivering custom business processes, event-driven interface updates, MySQL-backed records, and role-specific access controls.",
      contributions: [
        "Built custom ERP workflows with event-driven UI updates and MySQL-backed records.",
        "Implemented role-specific navigation and granular Spatie role and permission controls.",
        "Applied OOP/SOLID across controllers, services, and middleware, and designed MySQL schemas and Eloquent relationships.",
      ],
      impact: "Delivered custom business workflows with access and navigation aligned to user roles.",
      image: "/images/project-gallery/the-right-apps/01.png",
      url: "https://cms.therightapps.com",
      stack: ["Laravel", "Livewire", "MySQL", "Spatie"],
      order: 5,
    },
    {
      slug: "moving-with-sam",
      title: "Moving with Sam",
      category: "Logistics & booking",
      company: "Apponative",
      role: "Full Stack Developer",
      description:
        "A React and Laravel booking and logistics platform for home relocation, travel, luggage, parcels, and courier services.",
      contributions: [
        "Built React interfaces, Laravel REST APIs, backend logic, MySQL workflows, booking journeys, and delivery-related integrations.",
        "Stored uploaded files and media in AWS S3 and validated endpoints with Postman.",
      ],
      impact: "Delivered full-stack booking and logistics workflows across the platform's service categories.",
      image: "/images/project-gallery/moving-with-sam/01.jpg",
      url: "https://movingwithsam.com.au",
      stack: ["React", "Laravel", "MySQL", "REST APIs", "AWS S3"],
      order: 6,
    },
  ],
  education: [
    {
      degree: "BSIT — Bachelor of Science in Information Technology",
      institution: "University of Management & Technology, Lahore",
      year: "2020",
    },
  ],
  certifications: [
    { name: "Advanced Laravel", issuer: "LinkedIn Learning", year: "2024" },
    {
      name: "Vue.js: Creating and Hosting a Full-Stack Site",
      issuer: "LinkedIn Learning",
      year: "2024",
    },
  ],
};

async function seed() {
  await import("dotenv/config");
  await connectDatabase();
  await Portfolio.findOneAndUpdate(
    { key: "main" },
    { $set: portfolio },
    { upsert: true, returnDocument: "after", runValidators: true }
  );
  console.log("Portfolio content seeded successfully.");
  await mongoose.disconnect();
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  seed().catch(async (error) => {
    console.error("Seed failed:", error.message);
    await mongoose.disconnect();
    process.exit(1);
  });
}
