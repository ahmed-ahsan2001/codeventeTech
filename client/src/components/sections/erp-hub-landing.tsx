import type { ReactNode } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Calculator,
  ChevronDown,
  Handshake,
  Package,
  Scale,
  Settings,
  ShoppingCart,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import erpAccounts from "@/assets/erp/accounts-dashboard.png";
import erpIntegrations from "@/assets/erp/integrations.png";
import erpMigration from "@/assets/erp/migration-cloud.png";
import {
  ERP_HUB_COMPARE,
  ERP_HUB_INDUSTRY_ROWS,
  ERP_HUB_MODULE_PILLS,
  ERP_HUB_NAV,
} from "@/lib/erp-hub-landing-content";

const MODULE_STRIP_ICONS = [Calculator, Package, Handshake, Users] as const;
const INDUSTRY_ICONS = [Package, Settings, ShoppingCart, Briefcase] as const;

const COMPARE_IMAGES = [erpAccounts, erpIntegrations, erpMigration] as const;

/** Mockup-style top of /erp-software-pakistan */
export default function ErpHubLanding() {
  return (
    <div className="erp-hub-landing">
      {/* Hero */}
      <section className="relative min-h-[640px] md:min-h-[720px] flex flex-col text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "linear-gradient(105deg, rgba(8,22,48,0.92) 0%, rgba(8,22,48,0.78) 45%, rgba(8,22,48,0.55) 100%), url('https://images.unsplash.com/photo-1573253789217-4c0cf9998a60?auto=format&fit=crop&w=1920&q=80')",
          }}
          aria-hidden
        />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 70% 40%, rgba(56,231,195,0.15), transparent 60%)",
          }}
          aria-hidden
        />

        {/* In-page nav (mockup) */}
        <div className="relative z-20 border-b border-white/10 bg-[#081630]/40 backdrop-blur-md">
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

        <div className="section-container relative z-10 flex-1 pt-10 pb-28 md:pt-14 md:pb-36">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
            >
              <span className="inline-block rounded-full border border-[#5eead4]/50 bg-[#5eead4]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#a7f3d0] mb-6">
                ERP software for Pakistan
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-[3.25rem] font-bold leading-[1.1] tracking-tight mb-6">
                Find the right ERP.
                <br />
                Run your business with{" "}
                <span className="text-[#5eead4]">clarity.</span>
              </h1>
              <p className="text-lg text-white/80 max-w-xl leading-relaxed mb-8">
                Compare ERPNext, Odoo, Tally and more — and discover the best{" "}
                <strong className="text-white font-medium">erp software in Pakistan</strong> for your team.
                CodeVente implements ERPNext when it is the right fit.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button
                    size="lg"
                    className="rounded-full bg-[#5eead4] text-[#062018] hover:bg-[#6ef0d4] px-8 py-6 text-base font-semibold shadow-lg shadow-teal-500/20 w-full sm:w-auto"
                  >
                    Get a Free ERP Audit
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
                <a href="#erp-comparison">
                  <Button
                    size="lg"
                    variant="outline"
                    className="rounded-full border-white/35 bg-white/5 text-white hover:bg-white/10 px-8 py-6 w-full sm:w-auto gap-2"
                  >
                    <Scale className="w-4 h-4" />
                    Compare ERP Options
                  </Button>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="relative mt-6 lg:mt-0"
            >
              <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-sm p-2 shadow-2xl">
                <img
                  src={erpAccounts}
                  alt="Business dashboard — ERP accounting software in Pakistan"
                  className="rounded-xl w-full aspect-[4/3] object-cover object-top"
                  loading="eager"
                />
              </div>
              <p className="text-center text-xs text-white/50 mt-3">Business dashboard preview</p>
            </motion.div>
          </div>
        </div>

        {/* Module strip (overlaps hero) */}
        <div className="absolute bottom-0 left-0 right-0 z-20 translate-y-1/2 px-4">
          <div className="section-container">
            <div className="rounded-2xl border border-slate-200/80 bg-white shadow-[0_20px_50px_-20px_rgba(15,23,42,0.35)] px-4 py-4 md:px-8 md:py-5">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {ERP_HUB_MODULE_PILLS.map((pill, i) => {
                  const Icon = MODULE_STRIP_ICONS[i] ?? Calculator;
                  return (
                    <a
                      key={pill.label}
                      href={pill.href}
                      className="flex items-center gap-3 rounded-xl px-2 py-2 md:px-3 hover:bg-slate-50 transition-colors group"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-700 group-hover:bg-sky-200/80 transition-colors">
                        <Icon className="w-5 h-5" strokeWidth={1.75} />
                      </span>
                      <span className="text-sm font-semibold text-slate-800">{pill.label}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compare */}
      <section id="erp-comparison" className="pt-24 md:pt-28 pb-16 md:pb-20 bg-[#f4f8fc] scroll-mt-24">
        <div className="section-container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
              Compare ERP platforms with confidence
            </h2>
            <p className="text-slate-600">
              Honest shortlist for Pakistani businesses — we specialize in ERPNext implementation.
            </p>
          </div>
          <div className="space-y-5">
            {ERP_HUB_COMPARE.map((platform, index) => (
              <FadeInCard key={platform.id} index={index}>
                <article
                  className={`grid md:grid-cols-[1fr_auto] gap-6 items-center rounded-2xl border p-6 md:p-8 ${platform.cardClass}`}
                >
                  <div>
                    <p className={`text-2xl font-bold mb-1 ${platform.brandClass}`}>{platform.brand}</p>
                    <p className="text-sm font-medium text-slate-600 mb-3">{platform.tagline}</p>
                    <p className="text-sm text-slate-700 leading-relaxed max-w-lg mb-5">{platform.description}</p>
                    <Link href={platform.href}>
                      <span
                        className={`inline-flex items-center gap-2 rounded-full border-2 px-5 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${platform.buttonClass}`}
                      >
                        {platform.cta}
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </Link>
                  </div>
                  <div className="hidden md:block w-48 lg:w-56 shrink-0">
                    <img
                      src={COMPARE_IMAGES[index]}
                      alt={`${platform.brand} ERP preview`}
                      className="rounded-lg border border-white/60 shadow-md w-full aspect-[4/3] object-cover object-top"
                      loading="lazy"
                    />
                  </div>
                </article>
              </FadeInCard>
            ))}
          </div>
          <p className="text-center mt-10">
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
        className="relative overflow-hidden py-16 md:py-20 bg-gradient-to-br from-sky-100/80 via-sky-50 to-cyan-50/50 scroll-mt-24"
      >
        <div
          className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-48 md:w-72 h-72 opacity-[0.07]"
          aria-hidden
        >
          <svg viewBox="0 0 120 200" className="w-full h-full fill-sky-900">
            <path d="M60 20 L75 50 H45 Z M50 50 H70 V180 H50 Z M35 180 H85 V195 H35 Z" />
          </svg>
        </div>
        <div className="section-container relative z-10">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-10">
            Built around how Pakistani businesses work
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {ERP_HUB_INDUSTRY_ROWS.map((row, i) => {
              const Icon = INDUSTRY_ICONS[i] ?? Package;
              return (
                <Link key={row.title} href={row.href} className="group block">
                  <article className="flex items-center gap-4 rounded-xl border border-sky-200/60 bg-white/90 p-5 shadow-sm hover:shadow-md hover:border-sky-300/80 transition-all">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-sky-600 text-white shadow-md shadow-sky-600/25">
                      <Icon className="w-5 h-5" />
                    </span>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-slate-900 text-sm md:text-base">{row.title}</h3>
                      <p className="text-xs md:text-sm text-slate-600 mt-0.5 leading-relaxed">{row.description}</p>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sky-100 text-sky-700 group-hover:bg-sky-600 group-hover:text-white transition-colors">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </article>
                </Link>
              );
            })}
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