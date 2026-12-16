import { COMPANY_INFO } from "./constants";
import { absoluteUrl, breadcrumbJsonLd, DEFAULT_OG_IMAGE, webPageJsonLd } from "./seo";

export const SHOPIFY_CANONICAL_PATH = "/shopify-development-company";

export const SHOPIFY_KEYWORDS = [
  "shopify development company",
  "shopify store design price in pakistan",
  "shopify store design price pakistan",
  "shopify development company pakistan",
  "shopify developer karachi",
  "shopify store development",
  "shopify agency pakistan",
  "shopify e-commerce development",
  "shopify theme development",
  "shopify online store 2.0",
  "shopify customization",
  "e-commerce development company pakistan",
].join(", ");

export const SHOPIFY_PAGE_TITLE =
  "Shopify Development Company in Pakistan | Custom Stores | CodeVente";

export const SHOPIFY_PAGE_DESCRIPTION =
  "Shopify development company in Pakistan — custom stores, integrations, and Fiabila case study. Shopify store design price in Pakistan depends on scope; read our cost guide or book a free store audit.";

export const SHOPIFY_OG_TITLE = "Shopify Development Company | CodeVente";

export const SHOPIFY_FAQS = [
  {
    question: "What does a Shopify development company do?",
    answer:
      "A Shopify development company plans your catalog, designs or customizes themes, configures payments and shipping, integrates apps, optimizes performance, and launches your store. CodeVente handles theme work, PKR checkout setup, and handover training for Pakistani e-commerce brands.",
  },
  {
    question: "Why hire a Shopify agency instead of using a default theme?",
    answer:
      "Default themes work for testing, but growing brands need custom collections, filters, merchandising, speed, and checkout flows tuned for local shoppers. An agency ships a conversion-focused store faster than trial-and-error DIY.",
  },
  {
    question: "How much does Shopify development cost in Pakistan?",
    answer:
      "Scope depends on catalog size, custom features, and migrations. Read our Shopify development cost guide for Pakistan or request a quote after a free audit — we do not publish one-size-fits-all pricing.",
  },
  {
    question: "Can you show Shopify stores you have built?",
    answer:
      "Yes. See our Fiabila case study — a live skincare Shopify store we built for the Pakistani market.",
  },
  {
    question: "What is Shopify store design price in Pakistan?",
    answer:
      "Shopify store design price in Pakistan depends on whether you need a configured premium theme or a custom Online Store 2.0 build with collections, filters, and branded sections. CodeVente quotes after a free audit — see our Shopify development cost article for scope factors, not a public rate card.",
  },
] as const;

export function shopifyFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: SHOPIFY_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function shopifyBreadcrumbJsonLd() {
  return breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Shopify Development Company", path: SHOPIFY_CANONICAL_PATH },
  ]);
}

export function shopifyServiceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Shopify Development",
    description: SHOPIFY_PAGE_DESCRIPTION,
    url: absoluteUrl(SHOPIFY_CANONICAL_PATH),
    provider: {
      "@type": "Organization",
      name: COMPANY_INFO.name,
      url: absoluteUrl("/"),
    },
    areaServed: { "@type": "Country", name: "Pakistan" },
  };
}

export function shopifyAllJsonLd() {
  return [
    webPageJsonLd({
      title: SHOPIFY_PAGE_TITLE,
      description: SHOPIFY_PAGE_DESCRIPTION,
      path: SHOPIFY_CANONICAL_PATH,
    }),
    shopifyBreadcrumbJsonLd(),
    shopifyFaqJsonLd(),
    shopifyServiceJsonLd(),
  ];
}