export type ProjectCategory =
  | "All"
  | "AI & Automation"
  | "Full Stack & SaaS"
  | "E-Commerce & Web"
  | "Design & WordPress";

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  category: Exclude<ProjectCategory, "All">;
  tags: string[];
  image?: string;
  liveUrl?: string;
  internalRoute?: string;
  featured?: boolean;
  isLive?: boolean;
  accent?: string;
  badge?: string;
}

export const marqueeTech = [
  "n8n",
  "Make",
  "FreeSWITCH",
  "Deepgram",
  "OpenRouter LLMs",
  "React.js",
  "Next.js",
  "Laravel",
  "PHP",
  "Tailwind CSS",
  "MySQL",
  "PostgreSQL",
  "Supabase",
  "Docker",
  "REST APIs",
  "Webhooks",
  "Figma",
];

export const experienceList = [
  {
    role: "AI Automation & Full Stack Developer",
    company: "Invisco Marketing",
    period: "Current",
    current: true,
    bullets: [
      "Designed and deployed automated workflow pipelines using n8n and Make to streamline business operations and lead processing.",
      "Integrated third-party REST APIs and backend webhooks with internal CRM databases for real-time data synchronization.",
      "Collaborated on full-stack web solutions, optimizing database queries and backend logic to support marketing automation tools.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "New Vision",
    period: "7 months",
    current: false,
    bullets: [
      "Developed responsive web apps and modular UI using React and Tailwind CSS.",
      "Built backend CRUD features and optimized MySQL queries in Laravel.",
    ],
  },
  {
    role: "Full Stack Developer Intern",
    company: "Bitzsol Pvt Ltd",
    period: "3 months",
    current: false,
    bullets: [
      "Developed clean frontend components using React and Bootstrap.",
      "Assisted in integrating Laravel RESTful endpoints and debugging core issues.",
    ],
  },
];

export const educationList = [
  {
    year: "2024 – 2026",
    degree: "Associate Degree in Web Development & Design",
    school: "Hamdard University",
  },
  {
    year: "2022 – 2024",
    degree: "Intermediate in Computer Science (ICS)",
    school: "Steps College",
  },
  {
    year: "2020 – 2022",
    degree: "Matriculation in Computer Science",
    school: "Allied School",
  },
];

export const skillGroups = [
  {
    title: "AI & Automation",
    dotColor: "#0B2A7A",
    items: [
      "n8n & Make workflow pipelines",
      "AI Voice Agents (FreeSWITCH, Deepgram, Sarvam)",
      "OpenRouter LLMs & Chatbot development",
      "Zapier & Web Scraping",
      "REST APIs & Webhook integrations",
    ],
  },
  {
    title: "Frontend & Design",
    dotColor: "#1F4FE0",
    items: [
      "React.js & Next.js",
      "JavaScript (ES6+), HTML5 & CSS3",
      "Tailwind CSS, Bootstrap & jQuery",
      "Flutter (Basics) & Responsive Design",
      "Figma (UI/UX) & Google Stitch",
    ],
  },
  {
    title: "Backend & Infrastructure",
    dotColor: "#E5303F",
    items: [
      "PHP & Laravel",
      "Python (Basics)",
      "MySQL, PostgreSQL & Supabase",
      "Git, GitHub & Docker",
      "AWS (Basics) & Component Architecture",
    ],
  },
];

export const projectsData: ProjectItem[] = [
  {
    id: "jadid-khata",
    title: "Jadid Khata – Cloud POS & Business Management",
    description:
      "Cloud-based POS and business management platform covering sales & billing, inventory, stock reports, staff & role management, HR, CRM, and QR-based digital catalog ordering for multi-branch businesses.",
    category: "Full Stack & SaaS",
    image: "/projects/jadidkhata.webp",
    liveUrl: "https://business.jadidkhata.com/",
    tags: ["Laravel", "React", "MySQL", "Cloud POS", "Multi-Branch", "SaaS"],
    featured: true,
    isLive: true,
  },
  {
    id: "mere-swari",
    title: "Mere Swari – Ride & Admin Platform",
    description:
      "Web platform and admin application for the Mere Swari ride-hailing service, featuring responsive UI, booking workflows, and full backend integration deployed live in production.",
    category: "Full Stack & SaaS",
    image: "/projects/mereswari.webp",
    liveUrl: "https://mereswari.com/",
    tags: ["Laravel", "PHP", "MySQL", "Admin Panel", "REST API"],
    isLive: true,
  },
  {
    id: "pingzaar",
    title: "PingZaar – SMS & WhatsApp Gateway",
    description:
      "Full-stack SMS and WhatsApp gateway web platform for sending alerts, OTPs, and transaction notifications worldwide with client portal, pricing plans, and backend API integration.",
    category: "Full Stack & SaaS",
    image: "/projects/pingzaar.webp",
    liveUrl: "https://pingzaar.com/home-R63ojp",
    tags: ["Full Stack", "SMS/WhatsApp API", "Laravel", "Responsive UI"],
    isLive: true,
  },
  {
    id: "epower-education",
    title: "e-Power Education Management System",
    description:
      "All-in-one digital school management system for admissions, attendance, fees, exams, teachers, students, and online learning designed for modern educational institutions.",
    category: "Full Stack & SaaS",
    image: "/projects/epowereducation.webp",
    liveUrl: "https://epowereducation.com/",
    tags: ["Education SaaS", "Laravel", "MySQL", "Admin Dashboard"],
    isLive: true,
  },
  {
    id: "uabat",
    title: "UABAT – International E-Commerce",
    description:
      "Production e-commerce storefront for sneakers, luxury shoes, apparel, and accessories with multi-category filtering, US warehouse fulfillment, and responsive shopping experience.",
    category: "E-Commerce & Web",
    image: "/projects/uabat.webp",
    liveUrl: "https://uabat.ru/",
    tags: ["E-Commerce", "Full Stack", "Catalog Management"],
    isLive: true,
  },
  {
    id: "vanta-dubai",
    title: "Vanta Dubai – UAE Online Store",
    description:
      "Dubai-based online shopping platform for electronics, smart gadgets, and accessories featuring Cash on Delivery across the UAE, SKU search, and live order tracking.",
    category: "E-Commerce & Web",
    image: "/projects/vantadubai.webp",
    liveUrl: "https://vantadubai.com/",
    tags: ["E-Commerce", "Order Tracking", "UI/UX"],
    isLive: true,
  },
  {
    id: "realestate-crm",
    title: "Real Estate CRM & Inventory Marketplace",
    description:
      "Centralized real estate CRM and property inventory marketplace allowing agencies to manage shops, verified listings, views, client pipelines, and direct in-app messaging.",
    category: "Full Stack & SaaS",
    image: "/projects/realestate-crm.webp",
    tags: ["Real Estate CRM", "Inventory", "React", "Laravel", "MySQL"],
    badge: "CRM",
  },
  {
    id: "ai-voice-agent",
    title: "AI Voice Calling Agent",
    description:
      "Self-hosted AI voice calling agent for automated phone conversations using FreeSWITCH for telephony, Deepgram for speech-to-text, Sarvam for voice synthesis, and OpenRouter LLMs.",
    category: "AI & Automation",
    tags: ["FreeSWITCH", "Deepgram", "Sarvam", "OpenRouter LLMs"],
    accent: "from-[#0B2A7A] to-[#1F4FE0]",
    badge: "AI Voice",
  },
  {
    id: "n8n-automation",
    title: "n8n & Make Workflow Automation",
    description:
      "Automated workflow pipelines built with n8n and Make to streamline lead processing, third-party REST API & webhook integrations, real-time CRM sync, and AI chatbots.",
    category: "AI & Automation",
    tags: ["n8n", "Make", "Webhooks", "REST APIs", "CRM Sync"],
    accent: "from-[#1F4FE0] to-[#E5303F]",
    badge: "Automation",
  },
  {
    id: "ai-cv-recruitment",
    title: "AI CV Management & Recruitment System",
    description:
      "AI-powered CV management system for uploading, parsing, and organizing candidate resumes into a searchable database with AI data extraction, skill filtering, and automated matching.",
    category: "AI & Automation",
    liveUrl: "https://app.abzuamanpower.com",
    tags: ["AI CV Parsing", "LLMs", "Full Stack", "Candidate Matching"],
    isLive: true,
    accent: "from-[#0B1530] to-[#1F4FE0]",
  },
  {
    id: "umrah-crm",
    title: "Travel Agency CRM & Umrah System",
    description:
      "Role-based CRM for Super Admin, Sales Officers, Agents, and Customers managing Umrah packages, hotel & ticket bookings, and automated hotel, ticket, and Umrah voucher generation.",
    category: "Full Stack & SaaS",
    liveUrl: "https://app.umrahbooking.pk",
    tags: ["Role-Based CRM", "Laravel", "MySQL", "Voucher Automation"],
    isLive: true,
    accent: "from-[#0B2A7A] to-[#0B1530]",
  },
  {
    id: "desktop-offline-app",
    title: "Desktop Offline Application",
    description:
      "Offline-capable desktop application built to run reliably without an internet connection for uninterrupted local business operations and record management.",
    category: "Full Stack & SaaS",
    tags: ["Desktop App", "Offline-First", "Local Storage"],
    accent: "from-[#1E293B] to-[#0B1530]",
    badge: "Desktop",
  },
  {
    id: "fullstack-gallery",
    title: "Full Stack E-Commerce Gallery",
    description:
      "Custom Laravel & PHP e-commerce builds including admin panels, order management, and responsive storefronts.",
    category: "E-Commerce & Web",
    image:
      "/img for portfolio/screencapture-127-0-0-1-8000-2026-02-20-15_56_12.webp",
    internalRoute: "/projects/fullstack",
    tags: ["React", "Laravel", "PHP", "Tailwind CSS", "MySQL"],
    badge: "Gallery",
  },
  {
    id: "wordpress-site",
    title: "WordPress E-Commerce Site",
    description:
      "Business and WooCommerce website built with WordPress, Elementor, and custom theme styling.",
    category: "Design & WordPress",
    image:
      "/img for portfolio/screencapture-localhost-wordpress-2026-01-25-03_30_10.webp",
    internalRoute: "/projects/wordpress",
    tags: ["WordPress", "WooCommerce", "Elementor", "PHP"],
    badge: "Gallery",
  },
  {
    id: "figma-uiux",
    title: "Portfolio & Product Figma UI/UX",
    description:
      "Clean, modern UI/UX layouts, wireframes, and interactive prototypes designed in Figma.",
    category: "Design & WordPress",
    image: "/img for portfolio/Screenshot (495).webp",
    internalRoute: "/projects/figma",
    tags: ["Figma", "UI Design", "UX Design", "Prototyping"],
    badge: "Gallery",
  },
];

export const testimonialsData = [
  {
    quote:
      "Sohaib automated our entire lead intake with n8n and synced it directly into our CRM. Manual follow-ups dropped immediately and our team finally trusts the pipeline.",
    name: "Ubaid Nasir",
    role: "Director · Invisco Marketing",
    initials: "UN",
  },
  {
    quote:
      "He delivered Jadid Khata's multi-branch POS and stock reporting modules cleanly and on schedule. Reliable backend work and responsive UI throughout.",
    name: "Kamran Siddiqui",
    role: "Product Lead · Jadid Khata",
    image: "/img for portfolio/Ali Khan.webp",
    initials: "KS",
  },
  {
    quote:
      "From CV parsing automation to our role-based booking workflows, Sohaib focuses on practical tools that teams actually use every day.",
    name: "Tariq Mehmood",
    role: "Operations Manager · Abzua Manpower",
    image: "/img for portfolio/Ahmed Raza.webp",
    initials: "TM",
  },
];
