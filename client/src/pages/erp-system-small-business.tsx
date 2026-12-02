import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEOHead from "@/components/seo-head";
import PageBreadcrumbs from "@/components/layout/page-breadcrumbs";
import SectionHeader from "@/components/layout/section-header";
import CTABanner from "@/components/layout/cta-banner";
import FadeInSection from "@/components/animations/FadeInSection";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import erpAccounts from "@/assets/erp/accounts-dashboard.png";
import {
  ERP_SMALL_BUSINESS_DESCRIPTION,
  ERP_SMALL_BUSINESS_FAQS,
  ERP_SMALL_BUSINESS_KEYWORDS,
  ERP_SMALL_BUSINESS_PATH,
  ERP_SMALL_BUSINESS_TITLE,
  erpSmallBusinessAllJsonLd,
} from "@/lib/erp-small-business-seo";

const phases = [
  { phase: "Phase 1", modules: "Accounting, sales invoicing, core inventory" },
  { phase: "Phase 2", modules: "Purchasing, CRM, or light manufacturing" },
  { phase: "Phase 3", modules: "HR, payroll, projects, advanced reporting" },
];

const signals = [
  "Stock on spreadsheets does not match what finance reports",
  "You add products or branches and Excel templates break",
  "Month-end close takes days of manual reconciliation",
  "Sales promises inventory you cannot trace in one system",
];

export default function ErpSystemSmallBusiness() {
  return (
    <>
      <SEOHead
        title={ERP_SMALL_BUSINESS_TITLE}
        description={ERP_SMALL_BUSINESS_DESCRIPTION}
        keywords={ERP_SMALL_BUSINESS_KEYWORDS}
        canonicalPath={ERP_SMALL_BUSINESS_PATH}
        jsonLd={erpSmallBusinessAllJsonLd()}
      />

      <section className="relative overflow-hidden bg-white border-b border-slate-100 pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="aurora-bg opacity-60" />
        <div className="section-container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
              <PageBreadcrumbs
                items={[
                  { label: "Home", href: "/" },
                  { label: "ERP system for small business" },
                ]}
              />
              <p className="eyebrow-light mb-5">SMEs · Pakistan &amp; remote</p>
              <h1 className="heading-display text-slate-900 mb-6">
                <span className="gradient-text">ERP system for small business</span> — without enterprise baggage
              </h1>
              <p className="text-lead mb-6">
                A small business ERP should unify accounts and operations before you outgrow Tally and Excel — without
                SAP-level licensing. We implement <strong>ERPNext</strong> in phases so you only turn on the modules you
                need.
              </p>
              <motion.div className="flex flex-wrap gap-3">
                <Link href="/contact">
                  <Button size="lg" className="btn-primary-gradient rounded-xl px-8 py-6 gap-2">
                    Free ERP audit
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/erp-software-pakistan">
                  <Button size="lg" variant="outline" className="rounded-xl px-8 py-6 border-slate-200">
                    Compare ERP software in Pakistan
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <img
                src={erpAccounts}
                alt="ERP system dashboard for small business — accounts and inventory"
                className="rounded-3xl border border-slate-200 shadow-xl w-full object-cover object-top"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding section-dark">
        <div className="section-container">
          <SectionHeader
            eyebrow="When to adopt"
            title="Signs you need an ERP system"
            description="If these sound familiar, an ERP system for small business is usually the next step — not another workbook."
          />
          <ul className="grid sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {signals.map((item) => (
              <li key={item} className="card-light p-5 flex gap-3 text-sm text-slate-600">
                <CheckCircle2 className="w-4 h-4 text-electric shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-padding section-light">
        <div className="section-container">
          <SectionHeader
            eyebrow="Phased rollout"
            title="ERP modules for small business — in order"
            description="You do not need every module on day one. This is how we scope ERPNext for SMEs."
          />
          <div className="grid md:grid-cols-3 gap-5">
            {phases.map((row, i) => (
              <FadeInSection key={row.phase} delay={i * 0.08} direction="up">
                <div className="card-light p-6 h-full">
                  <p className="text-xs font-bold uppercase tracking-wider text-electric mb-2">{row.phase}</p>
                  <p className="text-sm text-slate-600">{row.modules}</p>
                </div>
              </FadeInSection>
            ))}
          </div>
          <p className="text-center mt-8 text-sm text-slate-600">
            Deep dive:{" "}
            <Link href="/blog/best-erp-software-small-business-pakistan" className="text-electric font-medium hover:underline">
              best ERP for small business in Pakistan
            </Link>{" "}
            ·{" "}
            <Link href="/erpnext-implementation" className="text-electric font-medium hover:underline">
              ERPNext implementation
            </Link>
          </p>
        </div>
      </section>

      <section className="section-padding section-muted">
        <div className="section-container max-w-3xl">
          <SectionHeader eyebrow="FAQ" title="ERP system for small business — FAQ" />
          <Accordion type="single" collapsible>
            {ERP_SMALL_BUSINESS_FAQS.map((faq, i) => (
              <AccordionItem key={faq.question} value={`sme-${i}`} className="card-light border mb-3 px-5 rounded-xl">
                <AccordionTrigger className="text-left font-medium text-slate-900 py-5 hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-slate-600 pb-5 leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <CTABanner
        title="Pick the right ERP system for your small business"
        description="We map scope honestly — ERPNext when it fits, phased go-live, free audit."
        primaryLabel="Talk to us"
        primaryHref="/contact"
        secondaryLabel="ERPNext implementation cost"
        secondaryHref="/blog/erpnext-implementation-cost-pakistan"
      />
    </>
  );
}