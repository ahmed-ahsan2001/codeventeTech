import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import FadeInSection from "@/components/animations/FadeInSection";
import { ERP_HUB_QUERY_SECTIONS } from "@/lib/erp-hub-content";
import { ERP_HUB_CONTACT_HREF } from "@/lib/erp-hub-landing-content";

/** Visible keyword-rich copy for crawlers and buyers (complements hero artwork). */
export default function ErpHubSeoIntro() {
  return (
    <section
      className="bg-gradient-to-b from-white to-[#f4f9fd] border-t border-slate-100 py-10 md:py-12 scroll-mt-24"
      aria-labelledby="erp-hub-overview"
    >
      <div className="section-container max-w-4xl">
        <FadeInSection>
          <p className="text-xs font-semibold uppercase tracking-widest text-electric mb-3">Overview</p>
          <h2 id="erp-hub-overview" className="text-2xl md:text-3xl font-bold text-slate-900 mb-4 leading-tight">
            ERP software &amp; ERP solutions in Pakistan
          </h2>
          <p className="text-slate-600 leading-relaxed mb-6">
            Compare ERPNext, Tally, and Odoo in one place — then book a free ERP audit with a Karachi-based
            implementation partner. We help distributors, manufacturers, and SMEs move from spreadsheets to
            one system for accounting, inventory, sales, and purchasing.
          </p>
          <div className="flex flex-wrap gap-3 mb-8">
            <Link
              href={ERP_HUB_CONTACT_HREF}
              className="inline-flex items-center gap-2 rounded-full bg-[#5eead4] px-5 py-2.5 text-sm font-semibold text-[#062018] hover:bg-[#6ef0d4] transition-colors"
            >
              Free ERP audit
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/blog/erp-implementation-checklist"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:border-electric/30 hover:text-electric transition-colors"
            >
              Implementation checklist
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </FadeInSection>

        <div className="grid sm:grid-cols-2 gap-5">
          {ERP_HUB_QUERY_SECTIONS.map((block, i) => (
            <FadeInSection key={block.title} delay={i * 0.04}>
              <article className="rounded-xl border border-slate-200/90 bg-slate-50/50 p-5 h-full">
                <h3 className="text-sm font-semibold text-slate-900 mb-2">{block.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{block.description}</p>
              </article>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}