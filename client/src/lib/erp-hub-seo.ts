import { COMPANY_INFO } from "./constants";
import { absoluteUrl, breadcrumbJsonLd, DEFAULT_OG_IMAGE, webPageJsonLd } from "./seo";

export const ERP_HUB_CANONICAL_PATH = "/erp-software-pakistan";

export const ERP_HUB_OG_IMAGE = absoluteUrl("/erp-hub/hero-header.png");

export const ERP_HUB_KEYWORDS = [
  "erp software in pakistan",
  "erp software pakistan",
  "best erp software in pakistan",
  "erp system in pakistan",
  "erp accounting software in pakistan",
  "erp accounting software pakistan",
  "erp solutions pakistan",
  "erp solutions in pakistan",
  "erp solution pakistan",
  "best erp in pakistan",
  "open source erp pakistan",
  "erp software for small business pakistan",
  "erp implementation pakistan",
  "erpnext pakistan",
  "tally alternative erp",
  "erp software karachi",
  "erp software lahore",
  "erp software islamabad",
  "erp system for small business",
  "erp for small business",
  "erp solution providers in pakistan",
  "erp in pakistan",
].join(", ");

export const ERP_HUB_PAGE_TITLE =
  "ERP Solutions Pakistan | ERP Software & ERPNext Provider (2026)";

export const ERP_HUB_PAGE_DESCRIPTION =
  "ERP solutions in Pakistan — compare ERPNext, Tally & Odoo, free ERP audit, implementation for distributors & SMEs. Karachi-based ERP software partner. Book a call.";

export const ERP_HUB_OG_TITLE = "ERP Solutions Provider in Pakistan | CodeVente ERPNext";

export const ERP_HUB_FAQS = [
  {
    question: "What is the best ERP software in Pakistan for small businesses?",
    answer:
      "For most Pakistani SMEs outgrowing Excel or Tally, ERPNext is the strongest balance of features, customization, and total cost — no per-user licensing. Tally suits accounting-only micro businesses. Odoo and SAP fit when you have larger budgets and dedicated IT. CodeVente implements ERPNext nationwide from Karachi.",
  },
  {
    question: "How much does ERP software cost in Pakistan?",
    answer:
      "Costs depend on modules, customization, migration, and hosting — not a single license fee. Open-source ERPNext avoids per-seat fees; you pay for implementation and support. CodeVente scopes fixed-price quotes after a free audit rather than publishing generic rate cards.",
  },
  {
    question: "What is the difference between ERP software and ERPNext?",
    answer:
      "ERP software is the category — systems that unify accounting, inventory, sales, HR, and operations. ERPNext is one open-source ERP product on the Frappe framework. If search results mention “ERP software in Pakistan,” ERPNext is often the best fit for growing businesses that need full operations, not spreadsheets.",
  },
  {
    question: "Which ERP systems work for Pakistani tax and accounting?",
    answer:
      "ERPNext, Tally, and several mid-market ERPs can be configured for Pakistani chart of accounts, invoicing, and multi-company setups. The right choice depends on whether you need operations (inventory, manufacturing, HR) or finance-only workflows.",
  },
  {
    question: "Do you provide ERP software implementation in Karachi, Lahore, and Islamabad?",
    answer:
      "Yes. CodeVente is based in Karachi and delivers ERP implementations remotely across Pakistan — with on-site workshops when needed. We serve Lahore, Islamabad, and nationwide branches with the same phased go-live approach.",
  },
  {
    question: "When should we migrate from Excel to ERP software?",
    answer:
      "When inventory, sales, and accounts live in conflicting spreadsheets, month-end close takes days, or you cannot trace a sale to stock and invoice in one system. Our Excel-to-ERP guide walks through data cleanup and phased go-live.",
  },
  {
    question: "What is the best ERP in Pakistan?",
    answer:
      "Best ERP in Pakistan depends on scope: Tally for finance-only micro businesses, ERPNext for growing SMEs that need inventory and operations without per-seat license fees, Odoo or SAP when budget and IT capacity justify enterprise tools. CodeVente implements ERPNext when it matches your process map.",
  },
  {
    question: "What is the best ERP accounting software in Pakistan?",
    answer:
      "Teams searching ERP accounting software in Pakistan often need ledgers, invoicing, and tax setup plus optional inventory. ERPNext and Tally both cover accounting; ERPNext extends into warehouse, manufacturing, and HR in one system. We configure chart of accounts and reporting for how Pakistani finance teams close books.",
  },
  {
    question: "Who are ERP solution providers in Pakistan?",
    answer:
      "ERP solution providers in Pakistan include global vendors, local Tally partners, and Frappe/ERPNext implementers like CodeVente. Choose a provider with production references, fixed-scope quotes, and clear migration ownership — not only software installation.",
  },
  {
    question: "What ERP solutions in Pakistan fit growing SMEs?",
    answer:
      "ERP solutions in Pakistan range from accounting-only (Tally) to full operations platforms (ERPNext, Odoo, SAP). Pakistani SMEs often need inventory, purchasing, and finance in one database — ERPNext is a common ERP solution Pakistan teams pick when they want open-source software and a local implementation partner.",
  },
  {
    question: "Is there an ERP implementation checklist for distributors?",
    answer:
      "Yes. CodeVente maintains an ERP implementation checklist for distributors and trading companies — multi-warehouse stock, purchasing, sales flows, opening balances, and go-live steps — plus general SME preparation. It is published on our blog as ERP Implementation Checklist for Distributors.",
  },
] as const;

export function erpHubFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: ERP_HUB_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function erpHubBreadcrumbJsonLd() {
  return breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "ERP Software in Pakistan", path: ERP_HUB_CANONICAL_PATH },
  ]);
}

export function erpHubWebPageJsonLd() {
  return webPageJsonLd({
    title: ERP_HUB_PAGE_TITLE,
    description: ERP_HUB_PAGE_DESCRIPTION,
    path: ERP_HUB_CANONICAL_PATH,
  });
}

export function erpHubProfessionalServiceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: COMPANY_INFO.name,
    description: "ERP solutions provider in Pakistan — ERPNext consulting, implementation, migration, hosting, and support",
    url: absoluteUrl(ERP_HUB_CANONICAL_PATH),
    telephone: COMPANY_INFO.phone,
    email: COMPANY_INFO.email,
    image: DEFAULT_OG_IMAGE,
    areaServed: [
      { "@type": "Country", name: "Pakistan" },
      { "@type": "City", name: "Karachi" },
      { "@type": "City", name: "Lahore" },
      { "@type": "City", name: "Islamabad" },
    ],
  };
}

export function erpHubAllJsonLd() {
  return [erpHubWebPageJsonLd(), erpHubBreadcrumbJsonLd(), erpHubFaqJsonLd(), erpHubProfessionalServiceJsonLd()];
}

export const ERP_HUB_GUIDES = [
  {
    title: "ERP implementation checklist (distributors & SMEs)",
    href: "/blog/erp-implementation-checklist",
    desc: "Prepare warehouses, purchasing, and go-live before you sign with any vendor.",
  },
  {
    title: "Best ERP software for small businesses in Pakistan",
    href: "/blog/best-erp-software-small-business-pakistan",
    desc: "ERPNext, Tally, Odoo compared for Pakistani SMEs.",
  },
  {
    title: "ERPNext implementation scope & quoting",
    href: "/blog/erpnext-implementation-cost-pakistan",
    desc: "What drives your implementation quote — modules, migration, support.",
  },
  {
    title: "ERP system for small business",
    href: "/erp-system-small-business",
    desc: "Phased modules and when SMEs should adopt ERP.",
  },
  {
    title: "Migrate from Excel to ERP",
    href: "/blog/migrate-excel-to-erp-software",
    desc: "Step-by-step data cleanup and phased go-live.",
  },
  {
    title: "ERPNext vs Odoo for Pakistan",
    href: "/blog/erpnext-vs-odoo-small-business-pakistan",
    desc: "Licensing, customization, and total cost of ownership.",
  },
  {
    title: "ERPNext implementation guide",
    href: "/blog/erpnext-implementation-guide-pakistan",
    desc: "End-to-end rollout for Pakistani businesses.",
  },
] as const;