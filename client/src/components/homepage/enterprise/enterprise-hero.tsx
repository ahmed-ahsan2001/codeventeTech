import { Link } from "wouter";
import { MapPin, ArrowRight } from "lucide-react";
import { contactHref, CORE_SPECIALTY_SHORT } from "@/lib/company-positioning";
import EnterpriseDashboardMockup from "./enterprise-dashboard-mockup";
import { EnterpriseContainer, EnterpriseEyebrow } from "./enterprise-ui";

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

      <EnterpriseContainer className="relative z-10 pt-28 pb-10 md:pt-32 md:pb-12 lg:pb-14">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-center">
          <div>
            <EnterpriseEyebrow className="text-cv-blue/90 mb-4">{CORE_SPECIALTY_SHORT}</EnterpriseEyebrow>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold leading-[1.12] tracking-tight text-white mb-5">
              Technology That Moves Your Business{" "}
              <span className="text-cv-blue">Forward.</span>
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-xl mb-6">
              From business management systems and custom software to AI automation and digital experiences,
              CodeVente helps you <strong className="font-semibold text-white">digitalize operations</strong> with the{" "}
              <strong className="font-semibold text-white">right ERP and business systems</strong>, or tailored software
              when off-the-shelf is not enough.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <Link href={contactHref("consultation")}>
                <span className="inline-flex items-center justify-center gap-2 rounded-lg bg-cv-blue px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#1d5ae8] transition-colors w-full sm:w-auto cursor-pointer">
                  Book a Free Consultation
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
              <Link href="/#solutions">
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