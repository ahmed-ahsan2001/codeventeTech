import { Link } from "wouter";
import ServicePillarPage from "@/components/sections/service-pillar-page";
import {
  DIGITAL_MARKETING_CANONICAL_PATH,
  DIGITAL_MARKETING_FAQS,
  DIGITAL_MARKETING_KEYWORDS,
  DIGITAL_MARKETING_OG_TITLE,
  DIGITAL_MARKETING_PAGE_DESCRIPTION,
  DIGITAL_MARKETING_PAGE_TITLE,
  digitalMarketingAllJsonLd,
} from "@/lib/digital-marketing-seo";

export default function DigitalMarketingPakistan() {
  return (
    <ServicePillarPage
      canonicalPath={DIGITAL_MARKETING_CANONICAL_PATH}
      pageTitle={DIGITAL_MARKETING_PAGE_TITLE}
      pageDescription={DIGITAL_MARKETING_PAGE_DESCRIPTION}
      keywords={DIGITAL_MARKETING_KEYWORDS}
      ogTitle={DIGITAL_MARKETING_OG_TITLE}
      jsonLd={digitalMarketingAllJsonLd()}
      breadcrumbLabel="Digital marketing Pakistan"
      eyebrow="Performance · Social · Content · Email"
      headline={
        <>
          <span className="gradient-text">Digital marketing experts</span> for Pakistani brands
        </>
      }
      introExtra={
        <p className="text-sm text-slate-600 leading-relaxed">
          CodeVente is a <strong className="font-medium text-slate-800">digital marketing agency in Pakistan</strong>{" "}
          that ships landing pages, creatives, and tracked campaigns — alongside{" "}
          <Link href="/seo-services-pakistan" className="text-electric font-medium hover:underline">
            SEO services
          </Link>{" "}
          and{" "}
          <Link href="/shopify-development-company" className="text-electric font-medium hover:underline">
            Shopify development
          </Link>{" "}
          so paid and organic reinforce each other.
        </p>
      }
      serviceId="digital-marketing"
      faqs={DIGITAL_MARKETING_FAQS}
      caseStudySlug="retail-brand-campaign"
      ctaTitle="Need a digital marketing partner that implements, not only strategizes?"
      ctaDescription="Tell us your goals and ad accounts — we will propose a 90-day test plan."
    />
  );
}