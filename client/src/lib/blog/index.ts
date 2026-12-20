import type { BlogPost } from "./types";
import { getBlogCoverImagePath } from "./cover-themes";
import {
  BestErpSmallBusinessPakistan,
  ErpnextCostPakistan,
  ErpnextVsOdooPakistan,
  MigrateExcelToErp,
} from "./articles/erp-articles";
import {
  CustomBusinessManagementSystem,
  MobileAppCostPakistan,
  ReactVsNextjs,
  ShopifyCostPakistan,
} from "./articles/dev-articles";
import {
  AiAgentsPlaybook,
  ChoosingTechStack2026,
  ErpnextGuidePakistan,
  ErpnextVsTraditionalErp,
  MvpProductionChecklist,
} from "./articles/legacy-articles";

import {
  ErpImplementationChecklist,
  ErpnextHostingPakistan,
  ErpnextManufacturingPakistan,
  TallyVsErpnextPakistan,
} from "./articles/seo-articles";

const ALL_BLOG_POSTS: BlogPost[] = [
  {
    slug: "tally-vs-erpnext-pakistan",
    title: "Tally vs ERPNext in Pakistan: When to Switch",
    seoTitle: "Tally vs ERPNext in Pakistan — When to Switch (2026) | CodeVente",
    seoDescription:
      "Tally vs ERPNext for Pakistani businesses: accounting, inventory, HR and customization compared, plus when moving from Tally to ERPNext makes sense.",
    excerpt:
      "When Tally is enough, when it is not, and how to move to ERPNext without losing your accounting history.",
    category: "ERP",
    readTime: "6 min read",
    date: "Dec 2, 2026",
    image: getBlogCoverImagePath("tally-vs-erpnext-pakistan"),
    relatedSlugs: ["best-erp-software-small-business-pakistan", "migrate-excel-to-erp-software", "erpnext-vs-odoo-small-business-pakistan"],
    Content: TallyVsErpnextPakistan,
  },
  {
    slug: "erpnext-hosting-pakistan",
    title: "ERPNext Hosting in Pakistan: Cloud, VPS or On-Premise?",
    seoTitle: "ERPNext Hosting in Pakistan — Cloud vs VPS vs On-Premise | CodeVente",
    seoDescription:
      "Where to host ERPNext in Pakistan: managed cloud, self-managed VPS or on-premise. Backups, security, latency and upgrade checklist.",
    excerpt:
      "How to choose between managed cloud, VPS, and on-premise hosting for ERPNext, and what to check first.",
    category: "ERP",
    readTime: "5 min read",
    date: "Dec 2, 2026",
    image: getBlogCoverImagePath("erpnext-hosting-pakistan"),
    relatedSlugs: ["erpnext-implementation-cost-pakistan", "erpnext-implementation-guide-pakistan"],
    Content: ErpnextHostingPakistan,
  },
  {
    slug: "erpnext-manufacturing-pakistan",
    title: "ERPNext for Manufacturing Companies in Pakistan",
    seoTitle: "ERPNext Manufacturing Module for Pakistani Factories | CodeVente",
    seoDescription:
      "ERPNext for manufacturers in Pakistan: BOMs, work orders, production planning, stock and costing, and a sensible rollout order.",
    excerpt:
      "BOMs, work orders, stock and costing: what ERPNext covers for small and mid-size manufacturers and how to roll it out.",
    category: "ERP",
    readTime: "5 min read",
    date: "Dec 2, 2026",
    image: getBlogCoverImagePath("erpnext-manufacturing-pakistan"),
    relatedSlugs: ["erpnext-implementation-guide-pakistan", "best-erp-software-small-business-pakistan"],
    Content: ErpnextManufacturingPakistan,
  },
  {
    slug: "erp-implementation-checklist",
    title: "ERP Implementation Checklist for Distributors & Small Business",
    seoTitle: "ERP Implementation Checklist for Distributors (2026) | CodeVente",
    seoDescription:
      "ERP implementation checklist for distributors and SMEs — prepare master data, warehouses, purchasing, and go-live steps before ERPNext or any ERP rollout in Pakistan.",
    excerpt:
      "Before you choose software, start build, or go live — a checklist for trading & distribution teams plus general SME ERP rollout steps.",
    category: "ERP",
    readTime: "7 min read",
    date: "Dec 18, 2026",
    image: getBlogCoverImagePath("erp-implementation-checklist"),
    relatedSlugs: [
      "best-erp-software-small-business-pakistan",
      "migrate-excel-to-erp-software",
      "erpnext-implementation-guide-pakistan",
    ],
    Content: ErpImplementationChecklist,
  },
  {
    slug: "erpnext-implementation-cost-pakistan",
    title: "ERPNext Implementation Scope & Quoting in Pakistan (2026 Guide)",
    seoTitle: "ERPNext Implementation Cost — What Affects Your Quote (2026) | CodeVente",
    seoDescription:
      "ERPNext implementation cost explained — modules, customization, migration, hosting & training for Pakistan and global SMEs. How quoting works without fake price lists.",
    excerpt:
      "What drives your ERPNext quote — modules, customization, migration, and support — without published price lists.",
    category: "ERP",
    readTime: "10 min read",
    date: "Aug 20, 2026",
    image: getBlogCoverImagePath("erpnext-implementation-cost-pakistan"),
    relatedSlugs: [
      "erpnext-implementation-guide-pakistan",
      "erpnext-vs-odoo-small-business-pakistan",
      "best-erp-software-small-business-pakistan",
    ],
    Content: ErpnextCostPakistan,
  },
  {
    slug: "erpnext-vs-odoo-small-business-pakistan",
    title: "ERPNext vs Odoo for Small Businesses in Pakistan",
    excerpt:
      "An honest comparison of licensing, customization, cost, and which open-source ERP fits Pakistani SMEs better.",
    category: "ERP",
    readTime: "9 min read",
    date: "Aug 18, 2026",
    image: getBlogCoverImagePath("erpnext-vs-odoo-small-business-pakistan"),
    relatedSlugs: [
      "erpnext-implementation-cost-pakistan",
      "best-erp-software-small-business-pakistan",
      "erpnext-vs-traditional-erp",
    ],
    Content: ErpnextVsOdooPakistan,
  },
  {
    slug: "shopify-development-cost-pakistan",
    title: "How Much Does Shopify Development Cost in Pakistan? (2026)",
    seoTitle: "Shopify Development Cost & Store Design Price in Pakistan (2026) | CodeVente",
    seoDescription:
      "How Shopify store design price in Pakistan and full development quotes are scoped — theme vs custom build, catalogs, checkout. Links to our Shopify development company services.",
    excerpt:
      "PKR pricing for Shopify store setup, custom themes, integrations, and what a professional e-commerce build includes.",
    category: "E-Commerce",
    readTime: "8 min read",
    date: "Aug 17, 2026",
    image: getBlogCoverImagePath("shopify-development-cost-pakistan"),
    relatedSlugs: ["react-vs-nextjs-business-websites"],
    Content: ShopifyCostPakistan,
  },
  {
    slug: "mobile-app-development-cost-pakistan",
    title: "How Much Does Mobile App Development Cost in Pakistan? (2026)",
    excerpt:
      "Cross-platform and native app pricing, timelines, and how to scope an MVP without overpaying.",
    category: "Mobile",
    readTime: "9 min read",
    date: "Aug 16, 2026",
    image: getBlogCoverImagePath("mobile-app-development-cost-pakistan"),
    relatedSlugs: ["custom-business-management-system"],
    Content: MobileAppCostPakistan,
  },
  {
    slug: "react-vs-nextjs-business-websites",
    title: "React vs Next.js for Business Websites: Which Should You Choose?",
    excerpt:
      "A founder-friendly guide to SEO, performance, and when each framework makes sense for your product.",
    category: "Engineering",
    readTime: "7 min read",
    date: "Aug 14, 2026",
    image: getBlogCoverImagePath("react-vs-nextjs-business-websites"),
    relatedSlugs: ["choosing-tech-stack-2026", "shopify-development-cost-pakistan"],
    Content: ReactVsNextjs,
  },
  {
    slug: "migrate-excel-to-erp-software",
    title: "How to Migrate a Business from Excel to ERP Software",
    excerpt:
      "A step-by-step playbook for cleaning data, choosing modules, and going live without operational chaos.",
    category: "ERP",
    readTime: "8 min read",
    date: "Aug 12, 2026",
    image: getBlogCoverImagePath("migrate-excel-to-erp-software"),
    relatedSlugs: [
      "best-erp-software-small-business-pakistan",
      "erpnext-implementation-cost-pakistan",
    ],
    Content: MigrateExcelToErp,
  },
  {
    slug: "best-erp-software-small-business-pakistan",
    title: "Best ERP Software for Small Businesses in Pakistan (2026)",
    seoTitle: "Best ERP Software in Pakistan (2026) — SME Shortlist | CodeVente",
    seoDescription:
      "Best ERP software in Pakistan for SMEs — ERPNext, Tally, Odoo compared. Start with our ERP solutions Pakistan hub, then use this shortlist for 5–100 employee teams.",
    excerpt:
      "ERPNext, Tally, Odoo, and more — compared for Pakistani SMEs with honest pros, cons, and fit.",
    category: "ERP",
    readTime: "10 min read",
    date: "Aug 10, 2026",
    image: getBlogCoverImagePath("best-erp-software-small-business-pakistan"),
    relatedSlugs: [
      "erpnext-vs-odoo-small-business-pakistan",
      "erpnext-implementation-cost-pakistan",
    ],
    Content: BestErpSmallBusinessPakistan,
  },
  {
    slug: "custom-business-management-system",
    title: "How to Build a Custom Business Management System",
    excerpt:
      "When off-the-shelf ERP is not enough, what custom software includes, costs, and how to avoid failure.",
    category: "Strategy",
    readTime: "9 min read",
    date: "Aug 8, 2026",
    image: getBlogCoverImagePath("custom-business-management-system"),
    relatedSlugs: [
      "migrate-excel-to-erp-software",
      "mobile-app-development-cost-pakistan",
    ],
    Content: CustomBusinessManagementSystem,
  },
  {
    slug: "erpnext-implementation-guide-pakistan",
    title: "ERPNext Implementation Guide for Pakistani Businesses (2026)",
    seoTitle: "ERPNext Implementation Guide for Pakistan (2026) | CodeVente",
    seoDescription:
      "Plan ERPNext rollout in Pakistan — modules, timelines, migration, training, and go-live support from a Karachi implementation partner.",
    excerpt:
      "Everything you need to know before implementing ERPNext — modules, timeline, quoting, and how to choose the right partner in Pakistan.",
    category: "ERP",
    readTime: "12 min read",
    date: "Aug 15, 2026",
    image: getBlogCoverImagePath("erpnext-implementation-guide-pakistan"),
    relatedSlugs: ["erpnext-implementation-cost-pakistan"],
    Content: ErpnextGuidePakistan,
  },
  {
    slug: "erpnext-vs-traditional-erp",
    title: "ERPNext vs Traditional ERP: Why Startups Are Switching",
    excerpt:
      "Compare ERPNext with SAP, Oracle, and Tally — cost, customization, and why open-source ERP wins for growing businesses.",
    category: "ERP",
    readTime: "9 min read",
    date: "Aug 5, 2026",
    image: getBlogCoverImagePath("erpnext-vs-traditional-erp"),
    relatedSlugs: ["erpnext-vs-odoo-small-business-pakistan"],
    Content: ErpnextVsTraditionalErp,
  },
  {
    slug: "ai-agents-startup-playbook",
    title: "The Startup Playbook for AI Agents in 2026",
    excerpt:
      "How early-stage companies are using autonomous AI agents to automate ops, support, and growth.",
    category: "AI",
    readTime: "8 min read",
    date: "Aug 10, 2026",
    image: getBlogCoverImagePath("ai-agents-startup-playbook"),
    relatedSlugs: [],
    Content: AiAgentsPlaybook,
  },
  {
    slug: "mvp-to-production-checklist",
    title: "From MVP to Production: A Technical Checklist",
    excerpt:
      "The 12 things every startup must harden before launching to real users and investors.",
    category: "Engineering",
    readTime: "6 min read",
    date: "Jul 28, 2026",
    image: getBlogCoverImagePath("mvp-to-production-checklist"),
    relatedSlugs: [],
    Content: MvpProductionChecklist,
  },
  {
    slug: "choosing-tech-stack-2026",
    title: "Choosing Your Tech Stack in 2026",
    excerpt:
      "React, Next.js, or something else? A pragmatic guide for founders who aren't engineers.",
    category: "Strategy",
    readTime: "5 min read",
    date: "Jul 15, 2026",
    image: getBlogCoverImagePath("choosing-tech-stack-2026"),
    relatedSlugs: ["react-vs-nextjs-business-websites"],
    Content: ChoosingTechStack2026,
  },
];

export type BlogPostMeta = Omit<BlogPost, "Content">;

export const BLOG_POSTS: BlogPostMeta[] = ALL_BLOG_POSTS.map(({ Content: _c, ...meta }) => meta);

export function getBlogPost(slug: string): BlogPost | undefined {
  return ALL_BLOG_POSTS.find((p) => p.slug === slug);
}

export function getRelatedPosts(slug: string, limit = 3): BlogPostMeta[] {
  const post = getBlogPost(slug);
  if (!post?.relatedSlugs?.length) {
    return BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, limit);
  }
  const related = post.relatedSlugs
    .map((s) => BLOG_POSTS.find((p) => p.slug === s))
    .filter((p): p is BlogPostMeta => !!p);
  return related.slice(0, limit);
}
