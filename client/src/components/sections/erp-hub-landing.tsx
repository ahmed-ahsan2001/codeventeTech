import type { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Scale } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  ERP_HUB_ASSETS,
  ERP_HUB_COMPARE,
  ERP_HUB_CONTACT_HREF,
  ERP_HUB_INDUSTRY_ROWS,
} from "@/lib/erp-hub-landing-content";

/** Design assets: /public/erp-hub/*.png */
export default function ErpHubLanding() {
  return (
    <div className="erp-hub-landing">
      {/* Hero — full-width design banner */}
      <section className="relative bg-[#061426] text-white overflow-hidden">
        <div className="relative">
          <picture>
            <img
              src={ERP_HUB_ASSETS.heroHeader}
              alt="ERP software in Pakistan — compare ERPNext, Odoo, and Tally; CodeVente ERP dashboard over Islamabad skyline"
              className="w-full h-auto block"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </picture>

          {/* SEO + a11y (copy is baked into hero-header.png) */}
          <h1 className="sr-only">
            Find the right ERP. Run your business with clarity. ERP software and ERP solutions in Pakistan
            — compare ERPNext, Odoo, and Tally.
          </h1>
          <p className="sr-only">
            Compare ERPNext, Odoo, Tally and more, and discover the best ERP solution for your Pakistani
            business. CodeVente provides ERPNext implementation and erp accounting software in Pakistan.
          </p>

          {/* Tap targets over designed CTAs (approx. positions on hero-header art) */}
          <Link
            href={ERP_HUB_CONTACT_HREF}
            className="absolute z-20 left-[2%] sm:left-[4%] bottom-[10%] sm:bottom-[12%] w-[52%] sm:w-[42%] max-w-[300px] h-14 sm:h-16 rounded-full opacity-0 focus:opacity-100 focus:outline focus:outline-2 focus:outline-[#5eead4]"
            aria-label="Get a Free ERP Audit"
          />
          <a
            href="#erp-comparison"
            className="absolute left-[3%] sm:left-[5%] bottom-[6%] sm:bottom-[8%] w-[42%] max-w-[240px] h-11 sm:h-14 rounded-full opacity-0 focus:opacity-100 focus:outline focus:outline-2 focus:outline-white z-10"
            aria-label="Compare ERP Options"
          />
        </div>

        {/* Mobile / tablet CTAs (desktop uses enlarged tap targets on hero art) */}
        <div className="section-container py-5 flex flex-col sm:flex-row gap-3 justify-center border-t border-white/10 lg:hidden">
          <Link href={ERP_HUB_CONTACT_HREF} className="w-full sm:w-auto">
            <Button
              size="lg"
              className="rounded-full bg-[#5eead4] text-[#062018] hover:bg-[#6ef0d4] w-full sm:w-auto gap-2 font-semibold"
            >
              Get a Free ERP Audit
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <a href="#erp-comparison" className="w-full sm:w-auto">
            <Button
              size="lg"
              variant="outline"
              className="rounded-full border-white/50 !bg-transparent !text-white hover:!bg-white/10 hover:!text-white w-full sm:w-auto gap-2 [&_svg]:!text-white"
            >
              <Scale className="w-4 h-4" />
              Compare ERP Options
            </Button>
          </a>
        </div>
      </section>

      {/* Compare */}
      <section id="erp-comparison" className="py-10 md:py-14 px-4 md:px-6 bg-[#e8f1f9] scroll-mt-24">
        <div className="max-w-[1240px] mx-auto">
          <div className="grid md:grid-cols-3 gap-4 lg:gap-5 items-start">
            {ERP_HUB_COMPARE.map((platform, index) => (
              <FadeInCard key={platform.id} index={index}>
                <Link
                  href={platform.href}
                  className="group block focus:outline-none"
                  aria-label={`${platform.cta} — schedule a call`}
                >
                  <article className="rounded-2xl overflow-hidden shadow-[0_16px_48px_-20px_rgba(15,23,42,0.35)] ring-1 ring-slate-200/90 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl group-focus-visible:ring-2 group-focus-visible:ring-electric">
                    <img
                      src={ERP_HUB_ASSETS.compare[index]}
                      alt={`${platform.brand} — ${platform.tagline}. ${platform.description}`}
                      className="w-full h-auto block"
                      loading={index === 0 ? "eager" : "lazy"}
                      decoding="async"
                    />
                  </article>
                </Link>
              </FadeInCard>
            ))}
          </div>
          <p className="text-center mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
            <Link href={ERP_HUB_CONTACT_HREF}>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-electric transition-colors cursor-pointer">
                Book ERP consultation
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
            <Link href="/blog/erp-implementation-checklist">
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-electric transition-colors cursor-pointer">
                ERP implementation checklist
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </p>
        </div>
      </section>

      {/* Industries */}
      <section
        id="industries"
        className="relative overflow-hidden py-10 md:py-14 px-4 md:px-6 bg-gradient-to-b from-[#d4e6f7] to-[#e5f0fa] scroll-mt-24"
      >
        <div className="max-w-[1240px] mx-auto relative z-10">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8 md:mb-9">
            Built around how Pakistani businesses work
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ERP_HUB_INDUSTRY_ROWS.map((row, i) => (
              <FadeInCard key={row.title} index={i}>
                <Link
                  href={row.href}
                  className="group block h-full focus:outline-none"
                  aria-label={`${row.title} — schedule a call`}
                >
                  <article className="h-full rounded-xl overflow-hidden bg-white shadow-md ring-1 ring-sky-200/70 transition-all group-hover:-translate-y-0.5 group-hover:shadow-lg group-focus-visible:ring-2 group-focus-visible:ring-electric">
                    <img
                      src={ERP_HUB_ASSETS.industry[i]}
                      alt={`${row.title} — ${row.description}`}
                      className="w-full h-auto block"
                      loading="lazy"
                    />
                  </article>
                </Link>
              </FadeInCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function FadeInCard({ children, index }: { children: ReactNode; index: number }) {
  const [location] = useLocation();

  return (
    <motion.div
      key={`${location}-fade-${index}`}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px", amount: 0.05 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
    >
      {children}
    </motion.div>
  );
}