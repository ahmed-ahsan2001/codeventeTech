import { Link } from "wouter";
import ServicePillarPage from "@/components/sections/service-pillar-page";
import {
  SEO_SERVICES_CANONICAL_PATH,
  SEO_SERVICES_FAQS,
  SEO_SERVICES_KEYWORDS,
  SEO_SERVICES_OG_TITLE,
  SEO_SERVICES_PAGE_DESCRIPTION,
  SEO_SERVICES_PAGE_TITLE,
  seoServicesAllJsonLd,
} from "@/lib/seo-services-seo";

export default function SeoServicesPakistan() {
  return (
    <ServicePillarPage
      canonicalPath={SEO_SERVICES_CANONICAL_PATH}
      pageTitle={SEO_SERVICES_PAGE_TITLE}
      pageDescription={SEO_SERVICES_PAGE_DESCRIPTION}
      keywords={SEO_SERVICES_KEYWORDS}
      ogTitle={SEO_SERVICES_OG_TITLE}
      jsonLd={seoServicesAllJsonLd()}
      breadcrumbLabel="SEO services Pakistan"
      eyebrow="Karachi · Lahore · Islamabad · Remote"
      headline={
        <>
          <span className="gradient-text">SEO services Pakistan</span> — technical experts & content that ranks
        </>
      }
      introExtra={
        <p className="text-sm text-slate-600 leading-relaxed">
          You are searching for an <strong className="font-medium text-slate-800">SEO company in Pakistan</strong>, not
          generic backlinks. We fix crawl issues, align titles with real queries, and pair SEO with{" "}
          <Link href="/shopify-development-company" className="text-electric font-medium hover:underline">
            Shopify
          </Link>{" "}
          and{" "}
          <Link href="/digital-marketing-pakistan" className="text-electric font-medium hover:underline">
            digital marketing
          </Link>{" "}
          when you need full-funnel growth.
        </p>
      }
      serviceId="seo"
      faqs={SEO_SERVICES_FAQS}
      caseStudySlug="retail-brand-campaign"
      ctaTitle="Want more impressions to turn into clicks?"
      ctaDescription="Share your domain — we run a technical SEO review and keyword opportunities report."
    />
  );
}