import { COMPANY_INFO } from "./constants";
import { absoluteUrl, breadcrumbJsonLd, webPageJsonLd } from "./seo";

export const SEO_SERVICES_CANONICAL_PATH = "/seo-services-pakistan";

export const SEO_SERVICES_KEYWORDS = [
  "seo services pakistan",
  "seo company pakistan",
  "seo expert pakistan",
  "seo agency karachi",
  "technical seo audit",
  "local seo pakistan",
  "seo consultant karachi",
  "on-page seo services",
  "search engine optimization pakistan",
  "google search console consultant",
].join(", ");

export const SEO_SERVICES_PAGE_TITLE =
  "SEO Services Pakistan | SEO Experts & Technical Audits | CodeVente";

export const SEO_SERVICES_PAGE_DESCRIPTION =
  "SEO services in Pakistan — technical audits, on-page SEO, content strategy & local SEO for Karachi brands. Data-led SEO experts · free visibility audit.";

export const SEO_SERVICES_OG_TITLE = "SEO Services Pakistan | CodeVente";

export const SEO_SERVICES_FAQS = [
  {
    question: "What do your SEO services in Pakistan include?",
    answer:
      "We start with a technical and content audit, then fix indexation, Core Web Vitals, and on-page issues, build a keyword map, and ship SEO content and internal links. Reporting uses Google Search Console and analytics — ideal for Pakistani businesses targeting local and national search.",
  },
  {
    question: "How long until SEO improves rankings?",
    answer:
      "Technical fixes can move the needle in 2–6 weeks. Content and authority work for competitive keywords usually needs 3–6 months. We set realistic milestones based on your baseline impressions and positions.",
  },
  {
    question: "Do you offer local SEO for Karachi and other cities?",
    answer:
      "Yes. We optimize Google Business Profile, local landing pages, and location schema for Karachi, Lahore, Islamabad, and nationwide service brands.",
  },
  {
    question: "Can SEO work with our Shopify or ERP website?",
    answer:
      "Yes. We SEO Shopify stores, marketing sites, and content hubs — including internal linking between service pages and blogs so impressions convert to clicks.",
  },
] as const;

export function seoServicesFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: SEO_SERVICES_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function seoServicesAllJsonLd() {
  return [
    webPageJsonLd({
      title: SEO_SERVICES_PAGE_TITLE,
      description: SEO_SERVICES_PAGE_DESCRIPTION,
      path: SEO_SERVICES_CANONICAL_PATH,
    }),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "SEO Services Pakistan", path: SEO_SERVICES_CANONICAL_PATH },
    ]),
    seoServicesFaqJsonLd(),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "SEO Services",
      description: SEO_SERVICES_PAGE_DESCRIPTION,
      url: absoluteUrl(SEO_SERVICES_CANONICAL_PATH),
      provider: { "@type": "Organization", name: COMPANY_INFO.name, url: absoluteUrl("/") },
      areaServed: { "@type": "Country", name: "Pakistan" },
    },
  ];
}