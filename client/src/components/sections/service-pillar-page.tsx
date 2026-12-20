import type { ReactNode } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEOHead from "@/components/seo-head";
import PageBreadcrumbs from "@/components/layout/page-breadcrumbs";
import SectionHeader from "@/components/layout/section-header";
import CTABanner from "@/components/layout/cta-banner";
import FadeInSection from "@/components/animations/FadeInSection";
import ServiceVisual from "@/components/services/service-visual";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SERVICE_DETAILS } from "@/lib/content";

type ServiceId = keyof typeof SERVICE_DETAILS;
import { getCaseStudyPath, getProjectBySlug } from "@/lib/portfolio";

type Faq = { readonly question: string; readonly answer: string };

type ServicePillarPageProps = {
  canonicalPath: string;
  pageTitle: string;
  pageDescription: string;
  keywords: string;
  ogTitle: string;
  jsonLd: Record<string, unknown> | Record<string, unknown>[];
  breadcrumbLabel: string;
  eyebrow: string;
  headline: ReactNode;
  introExtra?: ReactNode;
  serviceId: ServiceId;
  faqs: readonly Faq[];
  caseStudySlug?: string;
  ctaTitle?: string;
  ctaDescription?: string;
};

export default function ServicePillarPage({
  canonicalPath,
  pageTitle,
  pageDescription,
  keywords,
  ogTitle,
  jsonLd,
  breadcrumbLabel,
  eyebrow,
  headline,
  introExtra,
  serviceId,
  faqs,
  caseStudySlug,
  ctaTitle = "Ready to grow with experts who ship?",
  ctaDescription = "Book a free audit. We will review your site, search visibility, or ad accounts and outline next steps.",
}: ServicePillarPageProps) {
  const service = SERVICE_DETAILS[serviceId];
  const project = caseStudySlug ? getProjectBySlug(caseStudySlug) : undefined;

  return (
    <>
      <SEOHead
        title={pageTitle}
        description={pageDescription}
        keywords={keywords}
        ogTitle={ogTitle}
        ogDescription={pageDescription}
        canonicalPath={canonicalPath}
        jsonLd={jsonLd}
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
                  { label: breadcrumbLabel },
                ]}
              />
              <p className="eyebrow-light mb-5">{eyebrow}</p>
              <h1 className="heading-display text-slate-900 mb-6">{headline}</h1>
              <p className="text-lead mb-4">{service.hero}</p>
              {introExtra}
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <Link href="/contact">
                  <Button size="lg" className="btn-primary-gradient rounded-xl px-8 py-6 gap-2">
                    Free strategy audit
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href={`/services/${serviceId}`}>
                  <Button size="lg" variant="outline" className="rounded-xl px-8 py-6 border-slate-200">
                    Full service scope
                  </Button>
                </Link>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
            >
              <ServiceVisual
                serviceId={serviceId}
                variant="featured"
                loading="eager"
                className="rounded-3xl shadow-xl border border-slate-200"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding section-dark">
        <div className="section-container relative z-10">
          <SectionHeader
            eyebrow="What you get"
            title={`${breadcrumbLabel} — deliverables`}
            description="Hands-on experts, not slide decks. We implement tracking, fixes, and campaigns your team can run after handover."
            dark
            align="center"
          />
          <motion.ul
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-10 max-w-5xl mx-auto"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {service.benefits.map((item) => (
              <li key={item} className="card-holographic p-5 text-sm text-slate-700">
                {item}
              </li>
            ))}
          </motion.ul>
        </div>
      </section>

      <section className="section-padding section-light">
        <div className="section-container max-w-3xl">
          <SectionHeader eyebrow="Process" title="How we work" align="center" />
          <ol className="grid sm:grid-cols-2 gap-5 mt-8">
            {service.workflow.map((step) => (
              <li key={step.step} className="card-light p-6 border border-slate-200">
                <span className="text-2xl font-bold text-electric/30">{step.step}</span>
                <h3 className="font-semibold text-slate-900 mt-2 mb-2">{step.title}</h3>
                <p className="text-sm text-slate-600">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {project && (
        <section className="section-padding section-muted">
          <div className="section-container grid lg:grid-cols-2 gap-10 items-center">
            <FadeInSection>
              <p className="eyebrow-light mb-3">Case study</p>
              <h2 className="heading-section text-slate-900 mb-4">{project.title}</h2>
              <p className="text-slate-600 mb-6">{project.description}</p>
              <Link href={getCaseStudyPath(project.slug)}>
                <Button variant="outline" className="rounded-xl gap-2">
                  View project
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </FadeInSection>
            <FadeInSection delay={0.1}>
              <img
                src={project.image}
                alt={`${project.title} — case study screenshot`}
                className="rounded-2xl border border-slate-200 shadow-lg w-full aspect-video object-cover"
                loading="lazy"
              />
            </FadeInSection>
          </div>
        </section>
      )}

      <section className="section-padding section-light border-t border-slate-100">
        <div className="section-container max-w-3xl">
          <SectionHeader eyebrow="FAQ" title="Common questions" align="center" />
          <Accordion type="single" collapsible className="mt-8">
            {faqs.map((faq, i) => (
              <AccordionItem key={faq.question} value={`faq-${i}`} className="border-b border-slate-200">
                <AccordionTrigger className="text-left font-medium text-slate-900 hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-slate-600 pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <CTABanner
        title={ctaTitle}
        description={ctaDescription}
        primaryLabel="Book free audit"
        primaryHref="/contact"
        secondaryLabel="All services"
        secondaryHref="/services"
      />
    </>
  );
}