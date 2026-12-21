import { Link } from "wouter";
import { MapPin, ArrowRight } from "lucide-react";
import EnterpriseDashboardMockup from "./enterprise-dashboard-mockup";
import { EnterpriseContainer } from "./enterprise-ui";

export default function EnterpriseHero() {
  return (
    <section className="relative bg-cv-navy text-white overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-cv-navy-deep via-cv-navy to-[#152a45]" aria-hidden />
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `radial-gradient(circle at 70% 30%, #246BFD 0%, transparent 45%)`,
        }}
        aria-hidden
      />

      <EnterpriseContainer className="relative z-10 pt-28 pb-16 md:pt-32 md:pb-20 lg:pb-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-14 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold leading-[1.12] tracking-tight text-white mb-6">
              Technology That Moves Your Business{" "}
              <span className="text-cv-blue">Forward.</span>
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-xl mb-8">
              From business management systems and custom software to AI automation and digital experiences,
              CodeVente helps businesses simplify operations, work smarter and grow with confidence.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <Link href="/contact">
                <span className="inline-flex items-center justify-center gap-2 rounded-lg bg-cv-blue px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#1d5ae8] transition-colors w-full sm:w-auto cursor-pointer">
                  Book a Free Consultation
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
              <Link href="/services">
                <span className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/35 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors w-full sm:w-auto cursor-pointer">
                  Explore Our Solutions
                </span>
              </Link>
            </div>
            <p className="inline-flex items-center gap-2 text-sm text-white/60">
              <MapPin className="w-4 h-4 text-cv-blue shrink-0" />
              Karachi, Pakistan · Business &amp; Technology Solutions
            </p>
          </div>
          <EnterpriseDashboardMockup />
        </div>
      </EnterpriseContainer>
    </section>
  );
}