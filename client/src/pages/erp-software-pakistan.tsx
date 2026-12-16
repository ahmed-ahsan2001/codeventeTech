import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Cloud,
  Database,
  Factory,
  GraduationCap,
  Headset,
  Landmark,
  MapPin,
  Package,
  Settings,
  ShoppingCart,
  TrendingUp,
  Truck,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import SEOHead from "@/components/seo-head";
import ErpHubLanding from "@/components/sections/erp-hub-landing";
import SectionHeader from "@/components/layout/section-header";
import CTABanner from "@/components/layout/cta-banner";
import FadeInSection from "@/components/animations/FadeInSection";
import { MarqueeLight } from "@/components/effects/Marquee";
import { TrustLogoItems } from "@/components/trust-logo-strip";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { TESTIMONIALS } from "@/lib/constants";
import { SERVICE_DETAILS } from "@/lib/content";
import erpMigrationCloud from "@/assets/erp/migration-cloud.png";
import { ERP_MODULES } from "@/lib/erp-seo";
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
import {
  ERP_HUB_QUERY_SECTIONS,
  ERP_PROVIDER_SERVICES,
  ERP_PROVIDER_WHY,
} from "@/lib/erp-hub-content";

const workflow = SERVICE_DETAILS["erp-implementation"].workflow;
const technologies = SERVICE_DETAILS["erp-implementation"].technologies;

const SERVICE_ICONS = [ClipboardList, Settings, Database, Cloud, GraduationCap, Headset] as const;
/** Visual styling per ERP_MODULES row (erp-seo.ts) */
const ERP_MODULE_UI = [
  {
    Icon: Landmark,
    iconWrap: "bg-emerald-100 ring-emerald-500/25",
    iconColor: "text-emerald-700",
    accentBar: "bg-gradient-to-r from-emerald-500 to-teal-400",
    cardHover: "hover:border-emerald-300/60 hover:shadow-emerald-500/10",
  },
  {
    Icon: Package,
    iconWrap: "bg-sky-100 ring-sky-500/25",
    iconColor: "text-sky-700",
    accentBar: "bg-gradient-to-r from-sky-500 to-cyan-400",
    cardHover: "hover:border-sky-300/60 hover:shadow-sky-500/10",
  },
  {
    Icon: TrendingUp,
    iconWrap: "bg-violet-100 ring-violet-500/25",
    iconColor: "text-violet-700",
    accentBar: "bg-gradient-to-r from-violet-500 to-purple-400",
    cardHover: "hover:border-violet-300/60 hover:shadow-violet-500/10",
  },
  {
    Icon: ShoppingCart,
    iconWrap: "bg-amber-100 ring-amber-500/25",
    iconColor: "text-amber-800",
    accentBar: "bg-gradient-to-r from-amber-500 to-orange-400",
    cardHover: "hover:border-amber-300/60 hover:shadow-amber-500/10",
  },
  {
    Icon: Factory,
    iconWrap: "bg-rose-100 ring-rose-500/25",
    iconColor: "text-rose-700",
    accentBar: "bg-gradient-to-r from-rose-500 to-pink-400",
    cardHover: "hover:border-rose-300/60 hover:shadow-rose-500/10",
  },
  {
    Icon: Users,
    iconWrap: "bg-cyan-100 ring-cyan-500/25",
    iconColor: "text-cyan-800",
    accentBar: "bg-gradient-to-r from-cyan-500 to-electric",
    cardHover: "hover:border-cyan-300/60 hover:shadow-cyan-500/10",
  },
] as const;

const COMPARISON = [
  {
    name: "ERPNext",
    bestFor: "Full operations SMEs",
    highlight: true,
    cta: { label: "Our implementation", href: "/erpnext-implementation" },
  },
  {
    name: "Tally",
    bestFor: "Accounting-only",
    highlight: false,
    cta: { label: "Migration guide", href: "/blog/migrate-excel-to-erp-software" },
  },
  {
    name: "Odoo / SAP",
    bestFor: "Enterprise budgets",
    highlight: false,
    cta: { label: "Compare options", href: "/blog/best-erp-software-small-business-pakistan" },
  },
];

const CITIES = [
  { city: "Karachi", note: "HQ — on-site discovery & hybrid delivery" },
  { city: "Lahore", note: "Remote implementation, periodic on-site" },
  { city: "Islamabad", note: "Multi-branch rollouts nationwide" },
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

      <div className="pt-[72px] md:pt-[80px]">
        <ErpHubLanding />
      </div>

      {/* Trust strip */}
      <section className="border-b border-slate-100 bg-slate-50/80 py-6">
        <div className="section-container">
          <p className="text-center text-xs font-medium text-slate-500 mb-4 uppercase tracking-wider">
            Trusted on production launches
          </p>
          <MarqueeLight speed="slow" className="py-1">
            <TrustLogoItems />
          </MarqueeLight>
        </div>
      </section>

      {/* Services grid — provider core */}
      <section id="solutions" className="section-padding section-light scroll-mt-24">
        <div className="section-container">
          <FadeInSection direction="up">
            <SectionHeader
              eyebrow="Our ERP services"
              title="End-to-end ERP solutions for Pakistani businesses"
              description="Consulting through support — the same delivery model established ERP providers offer, built on open-source ERPNext."
              align="center"
            />
          </FadeInSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
            {ERP_PROVIDER_SERVICES.map((service, i) => {
              const Icon = SERVICE_ICONS[i] ?? ClipboardList;
              return (
                <FadeInSection key={service.title} delay={i * 0.05}>
                  <motion.article
                    className="card-light p-6 h-full border border-slate-200"
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="w-11 h-11 rounded-xl bg-electric/10 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-electric" />
                    </div>
                    <h3 className="font-semibold text-slate-900 mb-2">{service.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{service.description}</p>
                  </motion.article>
                </FadeInSection>
              );
            })}
          </div>
          <div className="text-center mt-10">
            <Link href="/erpnext-implementation">
              <Button variant="outline" className="rounded-xl gap-2 border-slate-200">
                View full implementation services
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Modules */}
      <section
        id="modules"
        className="section-padding relative overflow-hidden border-y border-slate-200/80 bg-gradient-to-br from-white via-cyan-50/40 to-emerald-50/30 scroll-mt-24"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          aria-hidden
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, rgba(0,102,255,0.08), transparent 45%), radial-gradient(circle at 80% 70%, rgba(16,185,129,0.1), transparent 40%)",
          }}
        />
        <div className="section-container relative z-10">
          <FadeInSection direction="up">
            <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
              <p className="text-xs font-semibold uppercase tracking-widest text-electric mb-3">ERP modules</p>
              <h2 className="heading-section text-slate-900 mb-4">
                ERP accounting software &amp; operations in one system
              </h2>
              <p className="text-lead-light">
                Configure the modules you need first — add manufacturing, HR, or CRM in later phases.
              </p>
            </div>
          </FadeInSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {ERP_MODULES.map((mod, i) => {
              const ui = ERP_MODULE_UI[i] ?? ERP_MODULE_UI[0];
              const { Icon } = ui;
              return (
                <FadeInSection key={mod.name} delay={i * 0.05}>
                  <motion.article
                    className={`relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/90 backdrop-blur-sm p-6 h-full shadow-[0_8px_30px_-12px_rgba(15,23,42,0.12)] transition-all duration-300 ${ui.cardHover} hover:shadow-lg hover:-translate-y-0.5`}
                    whileHover={{ y: -2 }}
                  >
                    <div className={`absolute inset-x-0 top-0 h-1 ${ui.accentBar}`} />
                    <div
                      className={`mt-1 mb-4 inline-flex w-12 h-12 items-center justify-center rounded-xl ring-2 ring-inset ${ui.iconWrap}`}
                    >
                      <Icon className={`w-6 h-6 ${ui.iconColor}`} strokeWidth={1.75} />
                    </div>
                    <h3 className="font-semibold text-slate-900 mb-2">{mod.name}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{mod.desc}</p>
                  </motion.article>
                </FadeInSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why us + image */}
      <section className="section-padding section-muted">
        <div className="section-container grid lg:grid-cols-2 gap-12 items-center">
          <FadeInSection>
            <p className="eyebrow-light mb-3">Why CodeVente</p>
            <h2 className="heading-section text-slate-900 mb-5">An ERP provider focused on outcomes, not shelfware</h2>
            <p className="text-slate-600 mb-6 leading-relaxed">
              Buyers comparing ERP solution providers in Pakistan should look for process ownership, migration
              discipline, and support after go-live — not a one-time install. We pair ERPNext expertise with in-house
              software engineering when integrations or custom apps are needed.
            </p>
            <ul className="space-y-3 mb-8">
              {ERP_PROVIDER_WHY.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-electric flex-shrink-0 mt-0.5" />
                  {point}
                </li>
              ))}
            </ul>
            <Link href="/contact">
              <Button className="btn-primary-gradient rounded-xl gap-2">
                Schedule discovery call
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </FadeInSection>
          <FadeInSection delay={0.1}>
            <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-xl">
              <img
                src={erpMigrationCloud}
                alt="ERP solution provider delivery — migration, cloud hosting, and on-premise ERPNext"
                className="w-full aspect-[4/3] object-cover"
                loading="lazy"
              />
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding section-light">
        <div className="section-container">
          <SectionHeader
            eyebrow="How we deliver"
            title="Our ERP implementation process"
            description="Phased go-live so finance and warehouse teams are not overwhelmed on day one."
            align="center"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
            {workflow.map((step, i) => (
              <FadeInSection key={step.step} delay={i * 0.08}>
                <div className="card-light p-6 h-full border border-slate-200">
                  <span className="text-3xl font-bold text-electric/25">{step.step}</span>
                  <h3 className="font-semibold text-slate-900 mt-2 mb-2">{step.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage */}
      <section className="section-padding section-muted">
        <div className="section-container">
          <SectionHeader
            eyebrow="Nationwide"
            title="ERP solution provider — Karachi to Islamabad"
            description="Remote-first delivery with on-site workshops when your rollout needs them."
            align="center"
          />
          <div className="grid md:grid-cols-3 gap-5 mt-8 max-w-4xl mx-auto">
            {CITIES.map((item, i) => (
              <FadeInSection key={item.city} delay={i * 0.08}>
                <div className="card-light p-6 h-full text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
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

      {/* Compact platform note + SEO compare */}
      <section className="section-padding-sm section-light border-y border-slate-100">
        <div className="section-container max-w-3xl mx-auto text-center">
          <h2 className="text-lg font-semibold text-slate-900 mb-3">We implement ERPNext as your core ERP platform</h2>
          <p className="text-sm text-slate-600 mb-6">
            Evaluating Tally, Odoo, or SAP alongside ERP? Here is a quick shortlist — we will recommend honestly if
            another tool fits better.
          </p>
          <motion.div
            className="inline-flex flex-wrap justify-center gap-3 text-sm"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            {COMPARISON.map((row) => (
              <Link
                key={row.name}
                href={row.cta.href}
                className={`rounded-full px-4 py-2 border transition-colors ${
                  row.highlight
                    ? "border-electric/30 bg-electric/5 text-electric font-semibold"
                    : "border-slate-200 text-slate-600 hover:border-electric/20"
                }`}
              >
                {row.name} · {row.cta.label}
              </Link>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding section-dark">
        <div className="section-container relative z-10">
          <SectionHeader
            eyebrow="Clients"
            title="What teams say after go-live"
            description="Real projects — published with permission."
            dark
            align="center"
          />
          <div className="grid md:grid-cols-2 gap-6 mt-10 max-w-4xl mx-auto">
            {TESTIMONIALS.slice(0, 2).map((review, i) => (
              <FadeInSection key={review.author} delay={i * 0.1}>
                <article className="card-holographic p-6">
                  <p className="text-slate-700 leading-relaxed mb-4 text-sm">&ldquo;{review.content}&rdquo;</p>
                  <p className="font-semibold text-slate-900">{review.author}</p>
                  <p className="text-xs text-slate-500">{review.company}</p>
                </article>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Tech stack */}
      <section className="section-padding-sm bg-white border-b border-slate-100">
        <div className="section-container text-center">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-4">Technology stack</p>
          <div className="flex flex-wrap justify-center gap-2">
            {technologies.map((tech) => (
              <span key={tech} className="tech-pill text-xs">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* SEO research topics — below fold */}
      <section className="section-padding section-muted" aria-labelledby="erp-queries-heading">
        <div className="section-container max-w-4xl">
          <SectionHeader
            eyebrow="Research"
            title="Common ERP searches in Pakistan"
            description="How erp software in pakistan, erp in pakistan, and provider searches map to your requirements."
            align="center"
          />
          <div className="grid sm:grid-cols-2 gap-5 mt-6">
            {ERP_HUB_QUERY_SECTIONS.map((block, i) => (
              <FadeInSection key={block.title} delay={i * 0.05}>
                <article className="card-light p-5 h-full border border-slate-200">
                  <h3
                    id={i === 0 ? "erp-queries-heading" : undefined}
                    className="text-sm font-semibold text-slate-900 mb-2"
                  >
                    {block.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{block.description}</p>
                </article>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Guides */}
      <section id="resources" className="section-padding section-light scroll-mt-24">
        <div className="section-container">
          <SectionHeader
            eyebrow="Resources"
            title="ERP guides for finance & operations leads"
            description="Deeper reading after you speak with our team."
            align="center"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
            {ERP_HUB_GUIDES.map((guide, i) => (
              <FadeInSection key={guide.href} delay={i * 0.05}>
                <Link href={guide.href} className="block h-full group">
                  <motion.div className="card-light p-6 h-full border border-slate-200" whileHover={{ y: -4 }}>
                    <h3 className="font-semibold text-slate-900 mb-2 group-hover:text-electric transition-colors text-sm">
                      {guide.title}
                    </h3>
                    <p className="text-xs text-slate-600">{guide.desc}</p>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-electric mt-3">
                      Read
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </motion.div>
                </Link>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding section-dark">
        <div className="section-container max-w-3xl">
          <SectionHeader
            eyebrow="FAQ"
            title="ERP provider — common questions"
            description="ERP solutions Pakistan, accounting software, and how we work."
            dark
          />
          <Accordion type="single" collapsible className="w-full mt-6">
            {ERP_HUB_FAQS.map((faq, i) => (
              <AccordionItem
                key={faq.question}
                value={`hub-faq-${i}`}
                className="card-light border border-slate-200 mb-3 px-5 rounded-xl overflow-hidden"
              >
                <AccordionTrigger className="text-left font-medium text-slate-900 hover:no-underline py-5 text-sm">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-slate-600 pb-5 leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <CTABanner
        title="Ready to work with an ERP solutions provider?"
        description="Free requirements audit — we map processes, recommend modules, and quote fixed scope for ERPNext."
        primaryLabel="Book a call"
        primaryHref="/contact"
        secondaryLabel="ERPNext implementation"
        secondaryHref="/erpnext-implementation"
      />
    </>
  );
}