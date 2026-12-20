import { COMPANY_INFO } from "./constants";
import { absoluteUrl, breadcrumbJsonLd, webPageJsonLd } from "./seo";

export const DIGITAL_MARKETING_CANONICAL_PATH = "/digital-marketing-pakistan";

export const DIGITAL_MARKETING_KEYWORDS = [
  "digital marketing pakistan",
  "digital marketing agency pakistan",
  "digital marketing expert pakistan",
  "digital marketing company karachi",
  "social media marketing pakistan",
  "ppc agency pakistan",
  "content marketing pakistan",
  "performance marketing karachi",
  "meta ads agency pakistan",
  "google ads pakistan",
].join(", ");

export const DIGITAL_MARKETING_PAGE_TITLE =
  "Digital Marketing Pakistan | Experts for Growth & Paid Media | CodeVente";

export const DIGITAL_MARKETING_PAGE_DESCRIPTION =
  "Digital marketing experts in Pakistan — strategy, Meta & Google ads, content, email, and analytics for e-commerce and B2B. Karachi team · free growth audit.";

export const DIGITAL_MARKETING_OG_TITLE = "Digital Marketing Pakistan | CodeVente";

export const DIGITAL_MARKETING_FAQS = [
  {
    question: "What does your digital marketing agency in Pakistan do?",
    answer:
      "We audit your funnel, define channels and KPIs, then run creative and paid campaigns on Meta and Google with tracking. Retainers include content, landing pages, and monthly optimization — common for Pakistani e-commerce and SaaS brands.",
  },
  {
    question: "Do you combine digital marketing with SEO?",
    answer:
      "Yes. SEO builds organic demand while paid and social capture intent now. We align messaging across your Shopify or website, blog, and ad accounts so spend and content reinforce each other.",
  },
  {
    question: "What is the minimum engagement?",
    answer:
      "Most retainers run at least three months so we can implement tracking, test creatives, and optimize toward cost per lead or ROAS.",
  },
  {
    question: "Can you market our Shopify store?",
    answer:
      "Yes. We work with Shopify brands on catalog ads, retargeting, and email flows — see our Shopify development and Fiabila case study for a full-funnel example.",
  },
] as const;

export function digitalMarketingFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: DIGITAL_MARKETING_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function digitalMarketingAllJsonLd() {
  return [
    webPageJsonLd({
      title: DIGITAL_MARKETING_PAGE_TITLE,
      description: DIGITAL_MARKETING_PAGE_DESCRIPTION,
      path: DIGITAL_MARKETING_CANONICAL_PATH,
    }),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Digital Marketing Pakistan", path: DIGITAL_MARKETING_CANONICAL_PATH },
    ]),
    digitalMarketingFaqJsonLd(),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Digital Marketing",
      description: DIGITAL_MARKETING_PAGE_DESCRIPTION,
      url: absoluteUrl(DIGITAL_MARKETING_CANONICAL_PATH),
      provider: { "@type": "Organization", name: COMPANY_INFO.name, url: absoluteUrl("/") },
      areaServed: { "@type": "Country", name: "Pakistan" },
    },
  ];
}