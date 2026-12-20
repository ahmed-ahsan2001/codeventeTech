/**
 * Routes to receive build-time HTML with patched <head> meta (post vite build).
 * Keep in sync with money pages and GSC target queries.
 */
export const PRERENDER_ROUTES = [
  {
    path: "/",
    title: "AI & Software Development Pakistan | ERPNext Partner | CodeVente",
    description:
      "AI, web & mobile apps for startups — plus ERPNext implementation from Karachi. Compare ERP options on our ERP software in Pakistan guide. Free audit.",
    keywords:
      "software development Pakistan, AI development Karachi, ERPNext implementation Pakistan, erp software in pakistan, erp solutions pakistan",
    ogTitle: "CodeVente — AI & Software Development Pakistan",
  },
  {
    path: "/erp-system-small-business",
    title: "ERP System for Small Business — ERPNext Guide (2026) | CodeVente",
    description:
      "Choosing an ERP system for small business? Modules, cost, and why ERPNext fits SMEs — inventory and accounting without per-seat license fees. Free audit.",
    keywords: "erp system for small business, erp for small business, erpnext for small business",
    ogTitle: "ERP System for Small Business | CodeVente",
  },
  {
    path: "/shopify-development-company",
    title: "Shopify Development Company in Pakistan | Custom Stores | CodeVente",
    description:
      "Shopify development company in Pakistan — Online Store 2.0 themes, catalogs, PKR checkout & integrations. Fiabila case study · free store audit.",
    keywords: "shopify development company, shopify development company pakistan, shopify agency pakistan",
    ogTitle: "Shopify Development Company | CodeVente",
  },
  {
    path: "/seo-services-pakistan",
    title: "SEO Services Pakistan | SEO Experts & Technical Audits | CodeVente",
    description:
      "SEO services in Pakistan — technical audits, on-page SEO, content strategy & local SEO for Karachi brands. Data-led SEO experts · free visibility audit.",
    keywords: "seo services pakistan, seo company pakistan, seo expert pakistan, technical seo audit",
    ogTitle: "SEO Services Pakistan | CodeVente",
  },
  {
    path: "/digital-marketing-pakistan",
    title: "Digital Marketing Pakistan | Experts for Growth & Paid Media | CodeVente",
    description:
      "Digital marketing experts in Pakistan — strategy, Meta & Google ads, content, email, and analytics for e-commerce and B2B. Karachi team · free growth audit.",
    keywords:
      "digital marketing pakistan, digital marketing agency pakistan, digital marketing expert pakistan",
    ogTitle: "Digital Marketing Pakistan | CodeVente",
  },
  {
    path: "/erp-software-pakistan",
    title: "ERP Solutions Pakistan | ERP Software & ERPNext Provider (2026)",
    description:
      "ERP solutions in Pakistan — compare ERPNext, Tally & Odoo, free ERP audit, implementation for distributors & SMEs. Karachi-based ERP software partner.",
    keywords:
      "erp solutions, erp solutions pakistan, erp software in pakistan, erp implementation checklist distributors, erp accounting software in pakistan",
    ogTitle: "ERP Solutions Pakistan | CodeVente",
    ogImage: "https://codevente.com/erp-hub/hero-header.png",
    seoExtraHtml: `
      <h2>ERP software in Pakistan</h2>
      <p>ERP solutions in Pakistan — compare ERPNext, Tally and Odoo, ERP accounting software, and ERP implementation for distributors and SMEs. Free ERP audit with CodeVente in Karachi.</p>
      <h2>ERP solutions Pakistan</h2>
      <p>CodeVente is an ERP solution provider: selection, ERPNext implementation, migration, training, and support nationwide.</p>
      <p><a href="/blog/erp-implementation-checklist">ERP implementation checklist for distributors</a></p>
    `,
  },
  {
    path: "/erpnext-implementation",
    title: "ERPNext Implementation Pakistan & GCC (2026) — Free Audit | CodeVente",
    description:
      "ERPNext implementation in Pakistan & GCC — consulting, customization, Frappe development, migration, VAT-ready finance & training. Karachi-based team, remote go-lives. Free requirements audit.",
    keywords:
      "ERPNext implementation, erpnext implementation, erpnext implementation cost, ERPNext implementation Pakistan, ERPNext consultant Karachi",
    ogTitle: "ERPNext Implementation — Pakistan & GCC | CodeVente",
    ogImage: "https://codevente.com/erpnext-implementation-og.png",
  },
  {
    path: "/hr-software",
    title: "HR & Payroll Software Pakistan | ERPNext HR | CodeVente",
    description:
      "HR and payroll software for Pakistani teams — ERPNext HR, attendance, leave, payslips & biometrics. Implementation from Karachi nationwide.",
    keywords: "hr software pakistan, payroll software pakistan, ERPNext HR Pakistan",
    ogTitle: "HR & Payroll Software Pakistan | CodeVente",
  },
  {
    path: "/contact",
    title: "Contact CodeVente — Free ERP & Software Audit | Karachi, Pakistan",
    description:
      "Contact CodeVente for ERP software, ERPNext implementation, web & mobile development. WhatsApp, phone, or form — free technical audit.",
    keywords: "contact software company pakistan, ERP consultant Karachi",
    ogTitle: "Contact CodeVente",
  },
  {
    path: "/services",
    title: "Software Development Services Pakistan | ERP, AI, Web & Mobile | CodeVente",
    description:
      "AI solutions, web and mobile development, ERPNext implementation, Shopify, UI/UX, and SEO — full-stack services for startups in Pakistan.",
    keywords: "software development services Pakistan, ERPNext services, web development Karachi",
    ogTitle: "Services | CodeVente",
  },
  {
    path: "/about",
    title: "About CodeVente — Software & ERP Company in Karachi, Pakistan",
    description:
      "CodeVente is an AI-first software development company in Karachi, Pakistan. We build web apps, mobile apps, ERPNext systems, and AI-powered products for startups worldwide.",
    keywords: "software development company Pakistan, software company Karachi",
    ogTitle: "About CodeVente",
  },
  {
    path: "/blog/best-erp-software-small-business-pakistan",
    title: "Best ERP Software in Pakistan (2026) — SME Shortlist | CodeVente",
    description:
      "Best ERP software in Pakistan for SMEs — ERPNext, Tally, Odoo compared. Links to ERP solutions Pakistan hub and implementation partners.",
    keywords: "erp system for small business, best erp software in pakistan, erp for small business",
    ogTitle: "ERP System for Small Business",
  },
  {
    path: "/blog/erpnext-implementation-guide-pakistan",
    title: "ERPNext Implementation Guide for Pakistan (2026) | CodeVente",
    description:
      "How Pakistani businesses plan ERPNext rollout — modules, timelines, migration, training, and go-live support from a Karachi implementation partner.",
    keywords: "erpnext implementation guide pakistan, erp implementation pakistan",
    ogTitle: "ERPNext Implementation Guide Pakistan",
  },
  {
    path: "/blog/erpnext-implementation-cost-pakistan",
    title: "ERPNext Implementation Cost — What Affects Your Quote (2026) | CodeVente",
    description:
      "ERPNext implementation cost — modules, customization, migration, hosting & training. How quoting works for Pakistan and SMEs worldwide.",
    keywords: "erpnext implementation cost, erpnext implementation cost pakistan, erp software cost",
    ogTitle: "ERPNext Implementation Cost",
  },
  {
    path: "/blog/shopify-development-cost-pakistan",
    title: "Shopify Store Design Price in Pakistan (2026) & Development Cost | CodeVente",
    description:
      "Shopify store design price in Pakistan — PKR ranges for theme, custom sections, and full Online Store 2.0 builds plus development cost factors.",
    keywords: "shopify store design price in pakistan, shopify development cost pakistan, shopify development company",
    ogTitle: "Shopify Store Design Price in Pakistan",
  },
  {
    path: "/blog/erpnext-vs-odoo-small-business-pakistan",
    title: "ERPNext vs Odoo for Small Business in Pakistan | CodeVente",
    description:
      "Licensing, customization, and total cost — which open-source ERP fits Pakistani SMEs better?",
    keywords: "erpnext vs odoo pakistan, best erp in pakistan",
    ogTitle: "ERPNext vs Odoo Pakistan",
  },
  {
    path: "/blog/migrate-excel-to-erp-software",
    title: "Migrate from Excel to ERP Software — Step-by-Step | CodeVente",
    description:
      "Practical playbook for Pakistani businesses moving off spreadsheets — data cleanup, module scope, validation, and go-live.",
    keywords: "excel to erp migration, erp system in pakistan",
    ogTitle: "Excel to ERP Migration Guide",
  },
  {
    path: "/blog/tally-vs-erpnext-pakistan",
    title: "Tally vs ERPNext in Pakistan — When to Switch (2026) | CodeVente",
    description:
      "Tally vs ERPNext for Pakistani businesses: accounting, inventory, HR and customization compared, plus when moving from Tally to ERPNext makes sense.",
    keywords: "tally vs erpnext, tally alternative pakistan, erp software in pakistan",
    ogTitle: "Tally vs ERPNext in Pakistan",
  },
  {
    path: "/blog/erpnext-hosting-pakistan",
    title: "ERPNext Hosting in Pakistan — Cloud vs VPS vs On-Premise | CodeVente",
    description:
      "Where to host ERPNext in Pakistan: managed cloud, self-managed VPS or on-premise. Backups, security, latency and upgrade checklist.",
    keywords: "erpnext hosting pakistan, erpnext cloud hosting, erp hosting",
    ogTitle: "ERPNext Hosting in Pakistan",
  },
  {
    path: "/blog/erpnext-manufacturing-pakistan",
    title: "ERPNext Manufacturing Module for Pakistani Factories | CodeVente",
    description:
      "ERPNext for manufacturers in Pakistan: BOMs, work orders, production planning, stock and costing, and a sensible rollout order.",
    keywords: "erpnext manufacturing pakistan, erp for manufacturing company pakistan",
    ogTitle: "ERPNext for Manufacturing in Pakistan",
  },
  {
    path: "/blog/erp-implementation-checklist",
    title: "ERP Implementation Checklist for Distributors (2026) | CodeVente",
    description:
      "ERP implementation checklist for distributors and SMEs — warehouses, purchasing, master data, and go-live steps before ERPNext or any ERP rollout in Pakistan.",
    keywords:
      "erp implementation checklist, erp implementation checklist for distributors, erp implementation steps, erp solutions",
    ogTitle: "ERP Implementation Checklist for Distributors",
  },
  {
    path: "/blog",
    title: "ERP, ERPNext & Software Development Blog | CodeVente",
    description:
      "Practical guides on ERPNext implementation, ERP software for Pakistani SMEs, Shopify, mobile apps and software development from the CodeVente team in Karachi.",
    keywords: "erpnext blog, erp software pakistan guides, erp implementation guides",
    ogTitle: "CodeVente Blog — ERP & Software Guides",
  },
  {
    path: "/portfolio",
    title: "Portfolio — Shopify, ERP, Mobile & Web Projects | CodeVente",
    description:
      "Selected CodeVente projects: Shopify stores, mobile apps, web platforms and ERP work for clients in Pakistan and abroad.",
    keywords: "software development portfolio pakistan, shopify store case study",
    ogTitle: "CodeVente Portfolio",
  },
];