import {
  Database,
  Code2,
  Cpu,
  Globe,
  Handshake,
  Gem,
  Zap,
  Headset,
  Search,
  ListChecks,
  Settings,
  Shield,
  Factory,
  Building2,
  Store,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";
import erpImplementation from "@/assets/services/erp-implementation.jpg";
import { getCaseStudyPath } from "./portfolio";

export const ENTERPRISE_SOLUTIONS = [
  {
    title: "ERP & Business Management",
    description:
      "Inventory management, accounting, sales and procurement, HR and manufacturing — on ERPNext and integrated systems.",
    bullets: ["Inventory management", "Accounting", "Sales and procurement", "HR and manufacturing"],
    href: "/erp-software-pakistan",
    cta: "Explore ERP Solutions",
    Icon: Database,
  },
  {
    title: "Custom Software Development",
    description:
      "Business management systems, custom applications and enterprise software built around how your team actually works.",
    bullets: ["Business management systems", "Custom applications", "Enterprise software"],
    href: "/services/web-development",
    cta: "Explore Development",
    Icon: Code2,
  },
  {
    title: "AI & Business Automation",
    description:
      "Workflow automation, system integrations and AI-powered features that reduce manual work and errors.",
    bullets: ["Workflow automation", "System integrations", "AI-powered solutions"],
    href: "/services/ai-solutions",
    cta: "Explore Automation",
    Icon: Cpu,
  },
  {
    title: "Web, Mobile & Digital Growth",
    description:
      "Websites, mobile apps, e-commerce, SEO and digital marketing — one partner for build and growth.",
    bullets: ["Website development", "Mobile applications", "E-commerce", "SEO and digital marketing"],
    href: "/services",
    cta: "Explore Digital Solutions",
    Icon: Globe,
  },
] as const;

export const ENTERPRISE_INDUSTRIES = [
  {
    title: "Manufacturing & Textile",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
    href: "/erpnext-implementation",
    Icon: Factory,
  },
  {
    title: "Construction & Real Estate",
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80",
    href: "/contact",
    Icon: Building2,
  },
  {
    title: "Retail & Distribution",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80",
    href: "/shopify-development-company",
    Icon: Store,
  },
  {
    title: "Education & Institutions",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80",
    href: "/portfolio/khadija-tul-kubra",
    Icon: GraduationCap,
  },
] as const;

export const ENTERPRISE_WHY = [
  {
    title: "Business-First Approach",
    description: "We understand your business needs before we recommend technology.",
    Icon: Handshake,
  },
  {
    title: "Tailored Solutions",
    description: "Built around your business — not forced templates.",
    Icon: Gem,
  },
  {
    title: "End-to-End Delivery",
    description: "From planning to implementation and go-live.",
    Icon: Zap,
  },
  {
    title: "Ongoing Support",
    description: "We're with you for the long run after launch.",
    Icon: Headset,
  },
] as const;

export const ENTERPRISE_PROCESS = [
  { step: "1", title: "Discover", description: "Understand your business needs.", Icon: Search },
  { step: "2", title: "Plan", description: "Define the right strategy.", Icon: ListChecks },
  { step: "3", title: "Implement", description: "Build and deploy the solution.", Icon: Settings },
  { step: "4", title: "Support", description: "Help you grow with confidence.", Icon: Shield },
] as const;

export const ENTERPRISE_FEATURED_WORK = [
  {
    slug: "zakaria-masjid",
    href: getCaseStudyPath("zakaria-masjid"),
    title: "Zakaria Masjid",
    category: "Community platform",
    description: "Masjid website and community portal — timings, media, and engagement.",
  },
  {
    slug: "khadija-tul-kubra",
    href: getCaseStudyPath("khadija-tul-kubra"),
    title: "Khadija Tul Kubra Welfare Trust",
    category: "Non-profit & education",
    description: "Charity website with donations and welfare programs across Pakistan.",
  },
  {
    slug: "erp-implementation-card",
    href: "/erpnext-implementation",
    title: "ERP & business management",
    category: "ERP implementation",
    description: "ERPNext deployments for inventory, finance, and operations for Pakistani businesses.",
    image: erpImplementation,
  },
] as const;

export type EnterpriseNavLink = { href: string; label: string; description?: string };

export const NAV_SOLUTIONS: EnterpriseNavLink[] = [
  { href: "/erp-software-pakistan", label: "ERP & Business Management", description: "ERPNext, inventory & finance" },
  { href: "/erpnext-implementation", label: "ERPNext Implementation", description: "Consulting, go-live & support" },
  { href: "/services/web-development", label: "Custom Software", description: "Web apps & business systems" },
  { href: "/services/ai-solutions", label: "AI & Automation", description: "Workflows & integrations" },
  { href: "/shopify-development-company", label: "E-commerce & Shopify", description: "Online stores in Pakistan" },
  { href: "/seo-services-pakistan", label: "SEO Services", description: "Organic visibility" },
  { href: "/digital-marketing-pakistan", label: "Digital Marketing", description: "Paid media & growth" },
  { href: "/services", label: "All solutions", description: "View full services" },
];

export const NAV_INDUSTRIES: EnterpriseNavLink[] = [
  { href: "/erpnext-implementation", label: "Manufacturing & textile" },
  { href: "/contact", label: "Construction & real estate" },
  { href: "/shopify-development-company", label: "Retail & distribution" },
  { href: "/portfolio/khadija-tul-kubra", label: "Education & institutions" },
  { href: "/#industries", label: "All industries" },
];

export const NAV_INSIGHTS: EnterpriseNavLink[] = [
  { href: "/blog", label: "Blog", description: "Guides & insights" },
  { href: "/blog/erpnext-implementation-guide-pakistan", label: "ERPNext guides" },
  { href: "/blog/best-erp-software-small-business-pakistan", label: "ERP for SMEs" },
  { href: "/careers", label: "Careers" },
];

export { type LucideIcon };