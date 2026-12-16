import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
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
  ERP_HUB_CANONICAL_PATH,
  ERP_HUB_FAQS,
  ERP_HUB_GUIDES,
  ERP_HUB_KEYWORDS,
  ERP_HUB_OG_TITLE,
  ERP_HUB_PAGE_DESCRIPTION,
  ERP_HUB_PAGE_TITLE,
  erpHubAllJsonLd,
} from "@/lib/erp-hub-seo";
import { ERP_HUB_QUERY_SECTIONS } from "@/lib/erp-hub-content";

const COMPARISON = [
  {
    name: "ERPNext",
    bestFor: "Growing SMEs, multi-warehouse, manufacturing, full operations",
    licensing: "Open source — no per-user ERP license",
    pakistanFit: "Strong — customizable for PK accounting & branches",
    cta: { label: "ERPNext implementation", href: "/erpnext-implementation" },
    highlight: true,
  },
  {
    name: "Tally",
    bestFor: "Finance-led micro & small businesses",
    licensing: "Commercial desktop/cloud accounting",
    pakistanFit: "Ubiquitous for accounting; limited operations ERP",
    cta: { label: "Migrate from Tally", href: "/blog/migrate-excel-to-erp-software" },
    highlight: false,
  },
  {
    name: "Odoo",
    bestFor: "Teams with Odoo partner & Enterprise budget",
    licensing: "Per-user Enterprise fees for full features",
    pakistanFit: "Viable with local partner; watch license growth",
    cta: { label: "ERPNext vs Odoo", href: "/blog/erpnext-vs-odoo-small-business-pakistan" },
    highlight: false,
  },
  {
    name: "SAP / Dynamics",
    bestFor: "Mid-market with dedicated IT & compliance",
    licensing: "High license + implementation TCO",
    pakistanFit: "Select enterprises; overkill for most SMEs",
    cta: { label: "Compare all options", href: "/blog/best-erp-software-small-business-pakistan" },
    highlight: false,
  },
];

const CITIES = [
  { city: "Karachi", note: "Headquarters — on-site workshops & hybrid discovery" },
  { city: "Lahore", note: "Remote implementation with periodic on-site when needed" },
  { city: "Islamabad", note: "Nationwide rollout, multi-branch ERP go-lives" },
];

const NEEDS = [
  "Accounting, invoicing, and Pakistani chart of accounts",
  "Inventory across warehouses and branches",
  "Sales, purchase, and approval workflows",
  "HR, payroll, and attendance (optional phase)",
  "Manufacturing or job costing (when relevant)",
  "Reporting — P&L, stock valuation, ageing",
];

export default function ErpSoftwarePakistan() {
  return (
    <>
      <SEOHead
        title={ERP_HUB_PAGE_TITLE}
        description={ERP_HUB_PAGE_DESCRIPTION}
        keywords={ERP_HUB_KEYWORDS}
        ogTitle={ERP_HUB_OG_TITLE}
        ogDescription={ERP_HUB_PAGE_DESCRIPTION}
        canonicalPath={ERP_HUB_CANONICAL_PATH}
        jsonLd={erpHubAllJsonLd()}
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
                  { label: "ERP software in Pakistan" },
                ]}
              />
              <p className="eyebrow-light mb-5">Karachi · Lahore · Islamabad · Nationwide</p>
              <h1 className="heading-display text-slate-900 mb-6">
                <span className="gradient-text">ERP software in Pakistan</span> — compare options &amp; implement with confidence
              </h1>
              <p className="text-lead mb-6">
                If you searched for <strong>erp software in pakistan</strong>, <strong>erp solutions pakistan</strong>,{" "}
                <strong>erp accounting software in pakistan</strong>, or <strong>erp in pakistan</strong>, you are usually
                comparing accounting-only tools, modular SaaS, and full operations platforms. This hub explains what fits
                Pakistani SMEs — and where <strong>ERPNext implementation</strong> wins on scalability without per-seat
                ERP licensing.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed mb-8">
                CodeVente is a Karachi-based software company. We help businesses select ERP scope honestly, then
                implement ERPNext when it is the right match — migration, customization, training, and go-live support.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button size="lg" className="btn-primary-gradient rounded-xl px-8 py-6 gap-2 w-full sm:w-auto">
                    Free ERP audit
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/erpnext-implementation">
                  <Button size="lg" variant="outline" className="rounded-xl px-8 py-6 border-slate-200 w-full sm:w-auto">
                    ERPNext services
                  </Button>
                </Link>
                <Link href="/erp-system-small-business">
                  <Button size="lg" variant="ghost" className="rounded-xl px-8 py-6 w-full sm:w-auto text-electric">
                    ERP system for small business
                  </Button>
                </Link>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
            >
              <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-xl bg-white">
                <img
                  src={erpAccounts}
                  alt="ERP software dashboard — accounts, billing and ageing for Pakistan businesses"
                  className="w-full aspect-[4/3] object-cover object-top"
                  loading="eager"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding section-dark">
        <div className="section-container">
          <SectionHeader
            eyebrow="Compare"
            title="Popular ERP systems in Pakistan"
            description="No vendor pays us for placement — we implement ERPNext because it fits most SMEs we meet. Use this table to narrow your shortlist."
          />
          <div className="overflow-x-auto -mx-2 px-2">
            <table className="w-full min-w-[640px] text-sm border-collapse">
              <thead>
                <tr className="text-left text-slate-500 border-b border-slate-200">
                  <th className="py-3 pr-4 font-medium">Platform</th>
                  <th className="py-3 pr-4 font-medium">Best for</th>
                  <th className="py-3 pr-4 font-medium">Licensing</th>
                  <th className="py-3 pr-4 font-medium">Pakistan fit</th>
                  <th className="py-3 font-medium" />
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row) => (
                  <tr
                    key={row.name}
                    className={`border-b border-slate-100 ${row.highlight ? "bg-electric/5" : ""}`}
                  >
                    <td className="py-4 pr-4 font-semibold text-slate-900">{row.name}</td>
                    <td className="py-4 pr-4 text-slate-600">{row.bestFor}</td>
                    <td className="py-4 pr-4 text-slate-600">{row.licensing}</td>
                    <td className="py-4 pr-4 text-slate-600">{row.pakistanFit}</td>
                    <td className="py-4">
                      <Link
                        href={row.cta.href}
                        className="text-electric font-medium inline-flex items-center gap-1 hover:underline"
                      >
                        {row.cta.label}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section-padding section-light">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <FadeInSection direction="left">
              <SectionHeader
                eyebrow="Requirements"
                title="What an ERP system should cover"
                description="Whether you label it ERP software, an ERP system, or accounting plus inventory — these are the modules Pakistani SMEs usually need first."
                align="left"
              />
              <ul className="space-y-3">
                {NEEDS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-600">
                    <CheckCircle2 className="w-4 h-4 text-electric mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </FadeInSection>
            <FadeInSection direction="right">
              <div className="card-light p-8">
                <h3 className="text-lg font-semibold text-slate-900 mb-3">When we recommend ERPNext</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  You have outgrown Excel or Tally operations, need inventory tied to accounts, or plan multi-branch
                  growth. ERPNext is open source — implementation and hosting are the main costs, not per-seat ERP fees.
                </p>
                <Link href="/erpnext-implementation">
                  <Button className="gap-2 w-full sm:w-auto">
                    ERP implementation service
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      <section className="section-padding section-muted" aria-labelledby="erp-queries-heading">
        <div className="section-container max-w-4xl">
          <SectionHeader
            eyebrow="Search topics"
            title="How top ERP searches in Pakistan map to real needs"
            description="Align your shortlist with what you are trying to fix in finance and operations."
          />
          <div className="grid sm:grid-cols-2 gap-6 mt-4">
            {ERP_HUB_QUERY_SECTIONS.map((block, i) => (
              <FadeInSection key={block.title} delay={i * 0.06}>
                <article className="card-light p-6 h-full border border-slate-200">
                  <h2
                    id={i === 0 ? "erp-queries-heading" : undefined}
                    className="text-base font-semibold text-slate-900 mb-2"
                  >
                    {block.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{block.description}</p>
                </article>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding section-muted">
        <div className="section-container">
          <SectionHeader
            eyebrow="Coverage"
            title="ERP software implementation across Pakistan"
            description="Remote-first delivery from Karachi with the same phased go-live playbook nationwide."
          />
          <div className="grid md:grid-cols-3 gap-5">
            {CITIES.map((item, i) => (
              <FadeInSection key={item.city} delay={i * 0.08} direction="up">
                <div className="card-light p-6 h-full">
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin className="w-4 h-4 text-electric" />
                    <h3 className="font-semibold text-slate-900">{item.city}</h3>
                  </div>
                  <p className="text-sm text-slate-600">{item.note}</p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white border-y border-slate-100">
        <div className="section-container">
          <SectionHeader
            eyebrow="Guides"
            title="ERP software resources for Pakistan"
            description="Deeper guides aligned with how founders and finance teams research ERP."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ERP_HUB_GUIDES.map((guide, i) => (
              <FadeInSection key={guide.href} delay={i * 0.06} direction="up">
                <Link href={guide.href} className="block h-full group">
                  <motion.div className="card-light p-6 h-full" whileHover={{ y: -4 }}>
                    <h3 className="font-semibold text-slate-900 mb-2 group-hover:text-electric transition-colors">
                      {guide.title}
                    </h3>
                    <p className="text-sm text-slate-600">{guide.desc}</p>
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-electric mt-4">
                      Read guide
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </motion.div>
                </Link>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding section-dark">
        <div className="section-container max-w-3xl">
          <SectionHeader
            eyebrow="FAQ"
            title="ERP software in Pakistan — common questions"
            description="ERP solutions Pakistan, accounting software, providers, and best ERP picks — answered here."
          />
          <Accordion type="single" collapsible className="w-full">
            {ERP_HUB_FAQS.map((faq, i) => (
              <AccordionItem
                key={faq.question}
                value={`hub-faq-${i}`}
                className="card-light border border-slate-200 mb-3 px-5 rounded-xl overflow-hidden"
              >
                <AccordionTrigger className="text-left font-medium text-slate-900 hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-slate-600 pb-5 leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <CTABanner
        title="Not sure which ERP software fits?"
        description="We will map your processes and recommend ERPNext only when it is the right fit — free requirements audit."
        primaryLabel="Book a call"
        primaryHref="/contact"
        secondaryLabel="ERPNext implementation"
        secondaryHref="/erpnext-implementation"
      />
    </>
  );
}