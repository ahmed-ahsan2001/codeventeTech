import { absoluteUrl, breadcrumbJsonLd, webPageJsonLd } from "./seo";

export const ERP_SMALL_BUSINESS_PATH = "/erp-system-small-business";

export const ERP_SMALL_BUSINESS_KEYWORDS = [
  "erp system for small business",
  "erp for small business",
  "erp system small business",
  "small business erp software",
  "erp for sme",
  "erpnext for small business",
  "best erp for small business",
].join(", ");

export const ERP_SMALL_BUSINESS_TITLE =
  "ERP System for Small Business — ERPNext Guide (2026) | CodeVente";

export const ERP_SMALL_BUSINESS_DESCRIPTION =
  "Choosing an ERP system for small business? Modules, cost, and why ERPNext fits SMEs in Pakistan — inventory, accounting, and growth without per-seat license fees. Free audit.";

export const ERP_SMALL_BUSINESS_FAQS = [
  {
    question: "What is an ERP system for small business?",
    answer:
      "It is software that connects accounting, inventory, sales, purchasing, and often HR in one place — so a small business does not run operations on scattered Excel files and accounting tools alone.",
  },
  {
    question: "Does a small business need a full ERP?",
    answer:
      "Not on day one. Many SMEs start with accounting plus inventory, then add manufacturing or HR later. ERPNext supports that phased rollout without switching platforms.",
  },
  {
    question: "What is the best ERP system for small business in Pakistan?",
    answer:
      "For businesses outgrowing Tally or spreadsheets, ERPNext is usually the best balance of features and total cost. See our comparison of ERP options for Pakistani SMEs for Tally, Odoo, and ERPNext.",
  },
] as const;

export function erpSmallBusinessFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: ERP_SMALL_BUSINESS_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function erpSmallBusinessAllJsonLd() {
  return [
    webPageJsonLd({
      title: ERP_SMALL_BUSINESS_TITLE,
      description: ERP_SMALL_BUSINESS_DESCRIPTION,
      path: ERP_SMALL_BUSINESS_PATH,
    }),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "ERP system for small business", path: ERP_SMALL_BUSINESS_PATH },
    ]),
    erpSmallBusinessFaqJsonLd(),
  ];
}