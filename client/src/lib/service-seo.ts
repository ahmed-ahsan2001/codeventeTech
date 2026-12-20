import { COMPANY_INFO } from "./constants";
import { SERVICE_DETAILS } from "./content";
import { DIGITAL_MARKETING_CANONICAL_PATH } from "./digital-marketing-seo";
import { HR_SERVICE_META } from "./hr-seo";
import { SEO_SERVICES_CANONICAL_PATH } from "./seo-services-seo";
import { absoluteUrl, SITE_URL } from "./seo";
import { SHOPIFY_CANONICAL_PATH } from "./shopify-seo";

export interface ServiceMeta {
  id: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string;
  canonicalPath: string;
  intro?: string;
  relatedServices: string[];
  relatedCaseStudies: string[];
}

export const SERVICE_META: Record<string, ServiceMeta> = {
  "web-development": {
    id: "web-development",
    title: "Web & App Development",
    seoTitle: "Scalable Web Development for Pakistan SMEs | CodeVente",
    seoDescription:
      "Scalable web development for Pakistan's SMEs — React, Next.js, Node.js, APIs, e-commerce, and SaaS built for growth without rewrite debt.",
    keywords:
      "scalable web development Pakistan, web development Pakistan, web development company Karachi, React development, Next.js development, SMEs Pakistan, custom web applications",
    canonicalPath: "/services/web-development",
    relatedServices: ["react-development", "mobile-app-development", "shopify-development", "ui-ux"],
    relatedCaseStudies: ["zakaria-masjid", "khadija-tul-kubra", "fiabila-shopify-store"],
  },
  "mobile-app-development": {
    id: "mobile-app-development",
    title: "Mobile App Development",
    seoTitle: "Mobile App Development in Pakistan | iOS & Android | CodeVente",
    seoDescription:
      "Cross-platform mobile app development in Pakistan with React Native — iOS and Android apps for startups and businesses, from MVP to production.",
    keywords:
      "mobile app development Pakistan, mobile app development Karachi, React Native development, iOS app development, Android app development",
    canonicalPath: "/services/mobile-app-development",
    relatedServices: ["web-development", "react-development", "ui-ux", "ai-solutions"],
    relatedCaseStudies: ["quran-app", "healthcare-mobile-app"],
  },
  "react-development": {
    id: "react-development",
    title: "React Development",
    seoTitle: "React Development Services in Pakistan | CodeVente",
    seoDescription:
      "Expert React and Next.js development in Pakistan — SPAs, dashboards, SaaS products, and performant frontends with TypeScript and modern tooling.",
    keywords:
      "React development Pakistan, React developer Karachi, Next.js development, TypeScript React, frontend development services",
    canonicalPath: "/services/react-development",
    relatedServices: ["web-development", "mobile-app-development", "ai-solutions", "ui-ux"],
    relatedCaseStudies: ["zakaria-masjid", "khadija-tul-kubra", "quran-app"],
  },
  "shopify-development": {
    id: "shopify-development",
    title: "Shopify Development",
    seoTitle: "Shopify Development Company in Pakistan | Custom Stores | CodeVente",
    seoDescription:
      "Shopify development company in Pakistan — Online Store 2.0 themes, catalogs, PKR checkout, and integrations for e-commerce brands.",
    keywords:
      "shopify development company, Shopify development Pakistan, Shopify developer Karachi, Shopify store setup, e-commerce development Pakistan",
    canonicalPath: SHOPIFY_CANONICAL_PATH,
    relatedServices: ["web-development", "ui-ux", "digital-marketing", "seo"],
    relatedCaseStudies: ["fiabila-shopify-store"],
  },
  "ai-solutions": {
    id: "ai-solutions",
    title: "AI Solutions & Integration",
    seoTitle: "AI Development & LLM Integration Services | CodeVente",
    seoDescription:
      "Custom AI features, LLM integrations, RAG pipelines, and intelligent automation for products — built for production, not demos.",
    keywords:
      "AI development Pakistan, LLM integration, OpenAI integration, AI agents, RAG pipeline development",
    canonicalPath: "/services/ai-solutions",
    relatedServices: ["web-development", "mobile-app-development", "erp-implementation"],
    relatedCaseStudies: ["quran-app"],
  },
  "erp-implementation": {
    id: "erp-implementation",
    title: "ERP Implementation & Customization",
    seoTitle: "ERPNext Implementation Services in Pakistan & GCC | CodeVente",
    seoDescription:
      "ERPNext implementation in Pakistan and the GCC — UAE, Saudi Arabia, Qatar, and more. Consulting, customization, migration, VAT-ready finance, and remote delivery from Karachi.",
    keywords:
      "ERPNext service, erp solutions pakistan, erp accounting software in pakistan, ERPNext implementation Pakistan, ERPNext implementation UAE, ERPNext Dubai, ERPNext GCC, Frappe ERPNext partner",
    canonicalPath: "/erpnext-implementation",
    relatedServices: ["hr-software", "web-development", "ai-solutions"],
    relatedCaseStudies: [],
  },
  "hr-software": HR_SERVICE_META,
  "ui-ux": {
    id: "ui-ux",
    title: "UI/UX Design",
    seoTitle: "UI/UX Design Services for Web & Mobile | CodeVente",
    seoDescription:
      "User-centered UI/UX design — research, wireframes, prototypes, and design systems that improve engagement and conversion.",
    keywords: "UI UX design Pakistan, product design services, mobile app design, web interface design",
    canonicalPath: "/services/ui-ux",
    relatedServices: ["web-development", "mobile-app-development", "shopify-development"],
    relatedCaseStudies: ["healthcare-mobile-app", "edtech-learning-platform"],
  },
  "digital-marketing": {
    id: "digital-marketing",
    title: "Digital Marketing",
    seoTitle: "Digital Marketing Pakistan | Agency & Paid Media Experts | CodeVente",
    seoDescription:
      "Digital marketing experts in Pakistan — Meta & Google ads, content, email, and analytics for e-commerce and B2B. Karachi team · free growth audit.",
    keywords:
      "digital marketing pakistan, digital marketing agency pakistan, digital marketing expert pakistan, social media marketing pakistan, PPC advertising",
    canonicalPath: DIGITAL_MARKETING_CANONICAL_PATH,
    relatedServices: ["seo", "shopify-development", "web-development"],
    relatedCaseStudies: ["retail-brand-campaign"],
  },
  seo: {
    id: "seo",
    title: "SEO Optimization",
    seoTitle: "SEO Services Pakistan | Technical SEO & Local Experts | CodeVente",
    seoDescription:
      "SEO services in Pakistan — technical audits, on-page SEO, content strategy & local SEO for Karachi brands. Free visibility audit.",
    keywords:
      "seo services pakistan, seo company pakistan, seo expert pakistan, technical seo audit, local seo pakistan, seo agency karachi",
    canonicalPath: SEO_SERVICES_CANONICAL_PATH,
    relatedServices: ["digital-marketing", "web-development", "shopify-development"],
    relatedCaseStudies: ["retail-brand-campaign"],
  },
};

export const SPECIALIZED_SERVICE_IDS = [
  "mobile-app-development",
  "shopify-development",
  "react-development",
] as const;

export function getServiceMeta(slug: string): ServiceMeta | undefined {
  return SERVICE_META[slug];
}

export function getServicePath(slug: string): string {
  if (slug === "erp-implementation") return "/erpnext-implementation";
  if (slug === "hr-software") return "/hr-software";
  if (slug === "shopify-development") return SHOPIFY_CANONICAL_PATH;
  if (slug === "seo") return SEO_SERVICES_CANONICAL_PATH;
  if (slug === "digital-marketing") return DIGITAL_MARKETING_CANONICAL_PATH;
  return `/services/${slug}`;
}

/** Detail URLs kept indexable as supporting pages; pillars are canonical in meta. */
export function getServiceDetailPath(slug: string): string {
  return `/services/${slug}`;
}

export function serviceBreadcrumbJsonLd(slug: string, serviceName: string) {
  const path = getServicePath(slug);
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Services", item: absoluteUrl("/services") },
      { "@type": "ListItem", position: 3, name: serviceName, item: absoluteUrl(path) },
    ],
  };
}

export function servicePageJsonLd(slug: string, meta: ServiceMeta) {
  const details = SERVICE_DETAILS[slug];
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: meta.title,
    description: meta.seoDescription,
    url: absoluteUrl(meta.canonicalPath),
    provider: {
      "@type": "Organization",
      name: COMPANY_INFO.name,
      url: SITE_URL,
    },
    areaServed: [
      { "@type": "Country", name: "Pakistan" },
      { "@type": "City", name: "Karachi" },
    ],
    serviceType: meta.title,
    ...(details?.technologies?.length
      ? { termsOfService: absoluteUrl("/terms-of-service") }
      : {}),
  };
}

export function serviceFaqJsonLd(slug: string) {
  const details = SERVICE_DETAILS[slug];
  if (!details?.faqs?.length) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: details.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function buildServiceJsonLd(slug: string, meta: ServiceMeta): Record<string, unknown>[] {
  return [
    serviceBreadcrumbJsonLd(slug, meta.title),
    servicePageJsonLd(slug, meta),
    serviceFaqJsonLd(slug),
  ].filter((item): item is Record<string, unknown> => item !== null);
}

export function getAllServiceSlugs(): string[] {
  return Object.keys(SERVICE_META);
}
