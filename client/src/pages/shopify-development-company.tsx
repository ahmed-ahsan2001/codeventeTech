import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEOHead from "@/components/seo-head";
import PageBreadcrumbs from "@/components/layout/page-breadcrumbs";
import SectionHeader from "@/components/layout/section-header";
import CTABanner from "@/components/layout/cta-banner";
import FadeInSection from "@/components/animations/FadeInSection";
import ServiceVisual from "@/components/services/service-visual";
import { SERVICE_DETAILS } from "@/lib/content";
import { getCaseStudyPath, getProjectBySlug } from "@/lib/portfolio";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  SHOPIFY_CANONICAL_PATH,
  SHOPIFY_FAQS,
  SHOPIFY_KEYWORDS,
  SHOPIFY_OG_TITLE,
  SHOPIFY_PAGE_DESCRIPTION,
  SHOPIFY_PAGE_TITLE,
  shopifyAllJsonLd,
} from "@/lib/shopify-seo";

const shopify = SERVICE_DETAILS["shopify-development"];
const fiabila = getProjectBySlug("fiabila-shopify-store");

export default function ShopifyDevelopmentCompany() {
  return (
    <>
      <SEOHead
        title={SHOPIFY_PAGE_TITLE}
        description={SHOPIFY_PAGE_DESCRIPTION}
        keywords={SHOPIFY_KEYWORDS}
        ogTitle={SHOPIFY_OG_TITLE}
        ogDescription={SHOPIFY_PAGE_DESCRIPTION}
        canonicalPath={SHOPIFY_CANONICAL_PATH}
        jsonLd={shopifyAllJsonLd()}
      />

      <section className="relative overflow-hidden bg-white border-b border-slate-100 pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="aurora-bg opacity-60" />
        <div className="hero-mesh" />
        <div className="section-container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
              <PageBreadcrumbs
                items={[
                  { label: "Home", href: "/" },
                  { label: "Services", href: "/services" },
                  { label: "Shopify development company" },
                ]}
              />
              <p className="eyebrow-light mb-5">Karachi · Nationwide · Remote</p>
              <h1 className="heading-display text-slate-900 mb-6">
                <span className="gradient-text">Shopify development company</span> for Pakistani brands
              </h1>
              <p className="text-lead mb-6">{shopify.hero}</p>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                CodeVente is a Shopify development company — not just theme tweaks. We plan catalogs, build
                Online Store 2.0 experiences, configure PKR checkout and shipping, and launch stores your team can run
                day to day.
              </p>
              <p className="text-sm text-slate-600 mb-8">
                Researching{" "}
                <Link href="/blog/shopify-development-cost-pakistan" className="text-electric font-medium hover:underline">
                  Shopify store design price in Pakistan
                </Link>
                ? See our 2026 PKR breakdown for design scope vs full development.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button size="lg" className="btn-primary-gradient rounded-xl px-8 py-6 gap-2">
                    Free store audit
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/services/shopify-development">
                  <Button size="lg" variant="outline" className="rounded-xl px-8 py-6 border-slate-200">
                    Service details
                  </Button>
                </Link>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
            >
              <ServiceVisual serviceId="shopify-development" variant="featured" loading="eager" className="rounded-3xl shadow-xl border border-slate-200" />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding section-dark">
        <div className="section-container">
          <SectionHeader
            eyebrow="What we deliver"
            title="Shopify development services"
            description="End-to-end store builds from a company that also ships ERP and custom software — one partner for operations and e-commerce."
          />
          <div className="grid sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {shopify.benefits.map((item, i) => (
              <FadeInSection key={item} delay={i * 0.05} direction="up">
                <CardLine text={item} />
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {fiabila && (
        <section className="section-padding section-light">
          <div className="section-container">
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <FadeInSection direction="left">
                <SectionHeader
                  eyebrow="Case study"
                  title="Fiabila — Shopify store for a Pakistan skincare brand"
                  description={fiabila.description}
                  align="left"
                />
                <Link href={getCaseStudyPath(fiabila.slug)}>
                  <Button variant="outline" className="gap-2">
                    View case study
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </FadeInSection>
              <FadeInSection direction="right">
                <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-lg">
                  <img
                    src={fiabila.image}
                    alt="Fiabila Shopify store desktop homepage"
                    className="w-full h-auto"
                    loading="lazy"
                  />
                </div>
              </FadeInSection>
            </div>
          </div>
        </section>
      )}

      <section className="section-padding section-muted">
        <div className="section-container max-w-3xl">
          <SectionHeader eyebrow="FAQ" title="Shopify development company — FAQ" />
          <Accordion type="single" collapsible>
            {SHOPIFY_FAQS.map((faq, i) => (
              <AccordionItem key={faq.question} value={`shopify-${i}`} className="card-light border mb-3 px-5 rounded-xl">
                <AccordionTrigger className="text-left font-medium text-slate-900 py-5 hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-slate-600 pb-5 leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <p className="text-sm text-slate-600 mt-6 text-center">
            <Link href="/blog/shopify-development-cost-pakistan" className="text-electric font-medium hover:underline">
              Shopify development cost in Pakistan
            </Link>{" "}
            — detailed pricing factors.
          </p>
        </div>
      </section>

      <CTABanner
        title="Ready to hire a Shopify development company?"
        description="Share your catalog and brand — we will scope theme work, integrations, and launch."
        primaryLabel="Get a quote"
        primaryHref="/contact"
        secondaryLabel="Shopify service page"
        secondaryHref="/services/shopify-development"
      />
    </>
  );
}

function CardLine({ text }: { text: string }) {
  return (
    <div className="card-light p-5 flex items-start gap-3">
      <ShoppingBag className="w-4 h-4 text-electric mt-0.5 shrink-0" />
      <p className="text-sm text-slate-600">{text}</p>
    </div>
  );
}