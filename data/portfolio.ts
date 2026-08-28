import type { ComponentType } from "react";
import {
  Mail,
  MapPin,
  Code2,
  Braces,
  FileCode2,
  Layers,
  Boxes,
  Database,
  Server,
  GitBranch,
  Container,
  Workflow,
  Cloud,
  ShieldCheck,
  Sparkles,
  BookOpenCheck,
  Users,
  Trophy,
  Laptop,
  type LucideIcon,
} from "lucide-react";
import { Github, Linkedin, Facebook, Instagram } from "@/components/icons/BrandIcons";

export const siteConfig = {
  name: "Iftekhar Uddin Ahmed",
  role: "Backend / Full-Stack Developer",
  tagline:
    "ASP.NET Core & React specialist building enterprise-grade systems with the AI-DLC methodology",
  email: "ifti43905@gmail.com",
  location: "Uttara, Dhaka, Bangladesh",
  resumeFileName: "Iftekhar_Uddin_Ahmed_Resume.pdf",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Methodology", href: "#methodology" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

type IconComponent = ComponentType<{ size?: number; className?: string }>;

export interface SocialLink {
  label: string;
  href: string;
  icon: IconComponent;
  hoverClass: string;
}

export const socialLinks: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/IftekharUAhmed",
    icon: Github,
    hoverClass: "hover:text-white",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/iftekhar-uddin-ahmed-b75713266/",
    icon: Linkedin,
    hoverClass: "hover:text-sky-400",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/1ENmWqKbjv/",
    icon: Facebook,
    hoverClass: "hover:text-blue-500",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/ifti_a_56?igsh=MXB6cGtlZ2wyeDB6Yg==",
    icon: Instagram,
    hoverClass: "hover:text-pink-500",
  },
];

export interface Skill {
  name: string;
  icon: LucideIcon;
}

export interface SkillCategory {
  title: string;
  accent: string; // tailwind bg color class for the accent bar
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Backend & APIs",
    accent: "bg-sky-500",
    skills: [
      { name: "C#", icon: Code2 },
      { name: "ASP.NET Core", icon: Server },
      { name: "Entity Framework Core", icon: Layers },
      { name: "RESTful APIs", icon: Workflow },
      { name: "MVC Pattern", icon: Boxes },
      { name: "RBAC & Auth", icon: ShieldCheck },
    ],
  },
  {
    title: "Frontend",
    accent: "bg-indigo-500",
    skills: [
      { name: "React", icon: Braces },
      { name: "TypeScript / JS", icon: FileCode2 },
      { name: "Next.js", icon: Layers },
      { name: "HTML5 / CSS3", icon: Code2 },
      { name: "Tailwind CSS", icon: Sparkles },
      { name: "JSX", icon: Braces },
    ],
  },
  {
    title: "Databases",
    accent: "bg-teal-500",
    skills: [
      { name: "PostgreSQL", icon: Database },
      { name: "SQL Server", icon: Database },
      { name: "Oracle DB", icon: Database },
      { name: "MySQL", icon: Database },
    ],
  },
  {
    title: "DevOps & Cloud",
    accent: "bg-purple-500",
    skills: [
      { name: "Docker", icon: Container },
      { name: "CI/CD Pipelines", icon: Workflow },
      { name: "Cloud-Native Principles", icon: Cloud },
      { name: "Git / GitHub", icon: GitBranch },
      { name: "Agile / Scrum", icon: Users },
    ],
  },
];

export interface Methodology {
  title: string;
  icon: LucideIcon;
  summary: string;
  points: string[];
}

export const methodologies: Methodology[] = [
  {
    title: "AI-DLC Master",
    icon: Sparkles,
    summary:
      "As an AI-DLC Master, I lead enterprise builds through the AI-Driven Development Life Cycle — decomposing a product vision into clear, independently plannable modules, then executing each through structured design, build, and live-verification phases with AI-assisted engineering at every stage.",
    points: [
      "Modular roadmap decomposition for large, multi-module enterprise platforms",
      "Structured decision logs and ADRs so architectural choices stay traceable",
      "Focused, milestone-based construction scoped to one module at a time",
      "Live-verified delivery — every milestone is checked end-to-end before sign-off",
    ],
  },
  {
    title: "Requirements-First Engineering",
    icon: BookOpenCheck,
    summary:
      "Before a line of implementation code is written, I author the requirements as structured, numbered specifications — BRDs and PRDs — so the build has a single, reviewable source of truth from day one.",
    points: [
      "Numbered, traceable requirement IDs (BR-/FR-) linked from specification to code",
      "Explicit assumption registers for undecided or unconfirmed requirements",
      "Acceptance criteria written in Given/When/Then form ahead of implementation",
      "Non-functional requirements (security, SLAs, audit) scoped alongside features",
    ],
  },
];

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  category: string;
  featured: boolean;
  link?: string;
  repo?: string;
}

export const featuredProjects: Project[] = [
  {
    slug: "nexstore",
    name: "NexStore",
    tagline: "Enterprise N-Layer E-Commerce & Inventory Platform",
    description:
      "An enterprise-grade B2C e-commerce and admin inventory platform built on a layered .NET architecture (API / BLL / DAL) with a React storefront. Planned and delivered end-to-end using the AI-DLC methodology — Identity & RBAC, catalog with variants and dynamic attributes, cart, checkout, and an admin analytics dashboard, all decomposed into independently plannable modules.",
    highlights: [
      "AI-DLC-driven roadmap spanning Identity, Catalog, Cart, Checkout, and Admin Dashboard modules",
      "BFF-hybrid authentication: Identity cookie for the UI, server-held JWT for the API — never exposed to the browser",
      "Product/ProductVariant catalog model with JSONB dynamic attributes per category",
      "Concurrency-safe stock decrement and idempotent checkout to prevent overselling",
    ],
    stack: ["ASP.NET Core", "React", "PostgreSQL", "Entity Framework Core", "REST API"],
    category: "Enterprise Full-Stack",
    featured: true,
  },
  {
    slug: "smartcompli",
    name: "SmartCompli",
    tagline: "Multi-Tenant RMG Compliance Capture Platform",
    description:
      "A multi-tenant compliance platform for the Ready-Made Garments sector, replacing paper registers with a structured Corrective Action Plan workflow. I authored the full BRD and PRD — over 100 numbered business requirements — defining a strict, role-separated four-step approval flow with a Control Library architecture so one piece of evidence satisfies every buyer/audit framework at once.",
    highlights: [
      "Authored a 100+ requirement BRD/PRD with full traceability from objective to acceptance criteria",
      "Designed a non-blendable, 5-role RBAC model enforced at the permission layer, not just the UI",
      "Control Library architecture: capture evidence once, resolve it into every framework's view",
      "Offline-first incident capture with a layered safety guarantee for zero silently-lost reports",
    ],
    stack: ["ASP.NET Core", "React", "PostgreSQL", "Event Sourcing", "RBAC"],
    category: "Enterprise Full-Stack",
    featured: true,
  },
  {
    slug: "factoryshield",
    name: "FactoryShield",
    tagline: "Factory Incident Management Platform",
    description:
      "An API-first incident management platform taking factory-floor reports through approval, resolver investigation, corrective action, and closure. Built a traceable incident lifecycle for Reporter, Approver, Resolver, and Monitoring Governance personas with immutable audit trails and SLA-driven escalation.",
    highlights: [
      "Full incident lifecycle: report → claim → approve → investigate → CAPA → resolve → close",
      "Immutable, insert-only audit timeline for every lifecycle transition",
      "Confidentiality controls: reporter identity hidden from standard users, access itself audited",
      "SLA clocks with warning/breach stages driving automatic escalation",
    ],
    stack: ["ASP.NET Core", "React", "PostgreSQL", "REST API"],
    category: "Enterprise Full-Stack",
    featured: true,
  },
  {
    slug: "weighingms",
    name: "WeighingMS",
    tagline: "Guided Industrial Weighing Station (MES-Integrated)",
    description:
      "A guided dyestuff-weighing station integrated with a real textile MES (OrgaTEX). Recipes arrive digitally, the correct scale is auto-selected per component, out-of-tolerance weights are refused or escalated for supervisor override, and actual consumption is written back to the MES for full component-level traceability.",
    highlights: [
      "Real-time guided weighing with live target-vs-actual feedback from a continuous scale stream",
      "Offline-first operation — weighing continues through an MES outage and syncs without re-keying",
      "Tolerance enforcement with surplus compensation logic recalculating remaining recipe components",
      "Component-level traceability: operator, scale, dyestuff lot, and timestamp on every weighing",
    ],
    stack: ["ASP.NET Core", "React", "PostgreSQL", "REST API Integration"],
    category: "Enterprise Full-Stack",
    featured: true,
  },
  {
    slug: "mokamia-orient-club",
    name: "Mokamia Orient Club",
    tagline: "Club Management Website",
    description:
      "A live club management website built and shipped for a real client. Delivered the full frontend build with Next.js and Tailwind CSS — hands-on, practical Tailwind usage rather than deep specialization, applied to ship a working, presentable site on schedule.",
    highlights: [
      "Live, in-production site for a real club client",
      "Built entirely with Next.js and Tailwind CSS",
    ],
    stack: ["Next.js", "Tailwind CSS", "React"],
    category: "Web",
    featured: true,
    link: "https://mokamiaorientclub.netlify.app/",
  },
];

export const otherProjects: Project[] = [
  {
    slug: "shop-management-system",
    name: "Shop Management System",
    tagline: "Desktop Application",
    description:
      "Comprehensive desktop application for inventory and sales tracking with automated billing and role-based secure login.",
    highlights: [],
    stack: ["C#", ".NET"],
    category: "Desktop",
    featured: false,
  },
  {
    slug: "university-portal",
    name: "University Portal Management",
    tagline: "Command Line Interface",
    description:
      "CLI application mimicking the AIUB student portal, with modules for real-time student registration and automated grade viewing.",
    highlights: [],
    stack: ["Python", "CLI"],
    category: "Desktop",
    featured: false,
  },
  {
    slug: "virtual-health-clinic",
    name: "Virtual Health Clinic (VHC)",
    tagline: "Software Requirements Engineering",
    description:
      "Authored a complete SRS document for a telemedicine system, designed UML diagrams, and defined HIPAA-compliant security protocols.",
    highlights: [],
    stack: ["UML", "SRS"],
    category: "Requirements Engineering",
    featured: false,
  },
  {
    slug: "smart-health-assistant",
    name: "Smart Health Assistant (HAS)",
    tagline: "Software Quality Testing",
    description:
      "Authored a comprehensive Software Test Plan and executed unit/system testing using Appium for automated bug tracking.",
    highlights: [],
    stack: ["Appium", "QA Testing"],
    category: "QA",
    featured: false,
  },
  {
    slug: "saloon-management",
    name: "Saloon Management",
    tagline: "Database Design",
    description:
      "Relational database system for managing appointments, customer records, and service tracking.",
    highlights: [],
    stack: ["Oracle SQL"],
    category: "Database",
    featured: false,
  },
  {
    slug: "weather-app",
    name: "Weather App",
    tagline: "Web Application",
    description:
      "Responsive web app fetching and displaying real-time weather data for global locations via REST APIs.",
    highlights: [],
    stack: ["HTML", "JavaScript", "PHP"],
    category: "Web",
    featured: false,
  },
];

export interface EducationItem {
  period: string;
  title: string;
  institution: string;
  description?: string;
  current: boolean;
}

export const education: EducationItem[] = [
  {
    period: "2022 - PRESENT",
    title: "BSc in Computer Science & Engineering",
    institution: "American International University-Bangladesh (AIUB)",
    description:
      "Major: Software Engineering. Coursework: Algorithms & Data Structures, OOP, Database, Programming with Python, .NET, Software Quality Testing, Software Requirement Engineering.",
    current: true,
  },
  {
    period: "2021",
    title: "HSC (Science)",
    institution: "Moulavi Shamsul Karim College (Cumilla)",
    current: false,
  },
  {
    period: "2018",
    title: "SSC (Science)",
    institution: "Karerhat K.M High School (Chattogram)",
    current: false,
  },
];

export interface ActivityGroup {
  title: string;
  icon: LucideIcon;
  iconBg: string;
  iconColor: string;
  items: string[];
}

export const activityGroups: ActivityGroup[] = [
  {
    title: "Leadership & Community",
    icon: Users,
    iconBg: "bg-sky-900/30",
    iconColor: "text-sky-400",
    items: [
      "Captain, CS Main Cricket Team (AIUB).",
      "General Member at Office of Sports (AIUB).",
      "Member of CBDC (Chhagalnaiya Blood Donors Club).",
    ],
  },
  {
    title: "Awards & Certifications",
    icon: Trophy,
    iconBg: "bg-yellow-900/30",
    iconColor: "text-yellow-500",
    items: [
      "Champion: APL (AIUB Premier League) (2023)",
      "Certification: IT Essentials Course, Cisco (Dec 2023)",
    ],
  },
  {
    title: "Problem Solving & Sports",
    icon: Laptop,
    iconBg: "bg-emerald-900/30",
    iconColor: "text-emerald-500",
    items: [
      "Solved algorithmic problems on LeetCode.",
      "Player at AIUB Main Cricket Team & campaigned at BKSP.",
    ],
  },
];

export { MapPin, Mail };
