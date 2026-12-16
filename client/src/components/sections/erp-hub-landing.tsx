import type { ReactNode } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Scale } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  ERP_HUB_ASSETS,
  ERP_HUB_COMPARE,
  ERP_HUB_INDUSTRY_ROWS,
  ERP_HUB_NAV,
} from "@/lib/erp-hub-landing-content";

/** Design assets: /public/erp-hub/*.png */
export default function ErpHubLanding() {
  return (
    <div className="erp-hub-landing">
      {/* Hero — full-width design banner */}
      <section className="relative bg-[#061426] text-white overflow-hidden">
        <div className="relative z-20 border-b border-white/10 bg-[#061426]/80 backdrop-blur-md">
          <div className="section-container flex items-center justify-between gap-4 py-3.5">
            <ul className="hidden lg:flex items-center gap-7 text-sm font-medium text-white/90">
              {ERP_HUB_NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex items-center gap-1 hover:text-[#5eead4] transition-colors"
                  >
                    {item.label}
                    <ChevronDown className="w-3.5 h-3.5 opacity-60" />
                  </a>
                </li>
              ))}
            </ul>
            <Link href="/contact" className="ml-auto">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#5eead4] px-5 py-2.5 text-sm font-semibold text-[#062018] shadow-lg shadow-teal-500/25 hover:bg-[#6ef0d4] transition-colors cursor-pointer">
                Book Free ERP Audit
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>

        <div className="relative">
          <picture>
            <img
              src={ERP_HUB_ASSETS.heroHeader}
              alt=""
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
            href="/contact"
            className="absolute left-[3%] sm:left-[5%] bottom-[14%] sm:bottom-[18%] w-[42%] max-w-[240px] h-11 sm:h-14 rounded-full opacity-0 focus:opacity-100 focus:outline focus:outline-2 focus:outline-[#5eead4] z-10"
            aria-label="Get a Free ERP Audit"
          />
          <a
            href="#erp-comparison"
            className="absolute left-[3%] sm:left-[5%] bottom-[6%] sm:bottom-[8%] w-[42%] max-w-[240px] h-11 sm:h-14 rounded-full opacity-0 focus:opacity-100 focus:outline focus:outline-2 focus:outline-white z-10"
            aria-label="Compare ERP Options"
          />
        </div>

        {/* Functional CTAs (keyboard / mobile; art has visual buttons on desktop) */}
        <div className="section-container py-5 flex flex-col sm:flex-row gap-3 justify-center border-t border-white/10 lg:sr-only">
          <Link href="/contact">
            <Button
              size="lg"
              className="rounded-full bg-[#5eead4] text-[#062018] hover:bg-[#6ef0d4] w-full sm:w-auto gap-2 font-semibold"
            >
              Get a Free ERP Audit
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <a href="#erp-comparison">
            <Button
              size="lg"
              variant="outline"
              className="rounded-full border-white/40 text-white hover:bg-white/10 w-full sm:w-auto gap-2"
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
          <div className="grid md:grid-cols-3 gap-4 lg:gap-5 items-stretch">
            {ERP_HUB_COMPARE.map((platform, index) => (
              <FadeInCard key={platform.id} index={index}>
                <Link href={platform.href} className="group block h-full focus:outline-none">
                  <article className="h-full rounded-2xl overflow-hidden shadow-[0_16px_48px_-20px_rgba(15,23,42,0.35)] ring-1 ring-slate-200/90 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl group-focus-visible:ring-2 group-focus-visible:ring-electric">
                    <img
                      src={ERP_HUB_ASSETS.compare[index]}
                      alt={`${platform.brand} — ${platform.tagline}. ${platform.description}`}
                      className="w-full h-full object-cover object-center min-h-[280px] md:min-h-[340px]"
                      loading={index === 0 ? "eager" : "lazy"}
                    />
                  </article>
                </Link>
              </FadeInCard>
            ))}
          </div>
          <p className="text-center mt-8">
            <Link href="/blog/best-erp-software-small-business-pakistan">
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-electric transition-colors cursor-pointer">
                Explore comparison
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
                <Link href={row.href} className="group block h-full focus:outline-none">
                  <article className="h-full rounded-xl overflow-hidden bg-white shadow-md ring-1 ring-sky-200/70 transition-all group-hover:-translate-y-0.5 group-hover:shadow-lg group-focus-visible:ring-2 group-focus-visible:ring-electric">
                    <img
                      src={ERP_HUB_ASSETS.industry[i]}
                      alt={`${row.title} — ${row.description}`}
                      className="w-full h-auto object-cover object-left min-h-[120px]"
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
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
    >
      {children}
    </motion.div>
  );
}