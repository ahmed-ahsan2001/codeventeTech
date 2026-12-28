import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { ENTERPRISE_INDUSTRIES } from "@/lib/homepage-enterprise-content";
import { cvSectionHeaderMb } from "@/lib/enterprise-design";
import { EnterpriseContainer, EnterpriseEyebrow, EnterpriseSection } from "./enterprise-ui";

export default function EnterpriseIndustries() {
  return (
    <EnterpriseSection id="industries" className="scroll-mt-28 bg-cv-surface">
      <EnterpriseContainer>
        <div className={`grid lg:grid-cols-2 gap-6 lg:gap-8 ${cvSectionHeaderMb} items-end`}>
          <div>
            <EnterpriseEyebrow>Industries we serve</EnterpriseEyebrow>
            <h2 className="mt-2 text-2xl md:text-[1.75rem] lg:text-3xl font-bold text-cv-text tracking-tight">
              Solutions Designed for Your Industry.
            </h2>
          </div>
          <p className="text-cv-muted text-base leading-relaxed lg:pb-1">
            We deliver tailored technology solutions for businesses across different sectors.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {ENTERPRISE_INDUSTRIES.map((industry) => (
            <Link key={industry.title} href={industry.href} className="group block">
              <article className="rounded-xl overflow-hidden bg-white border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow h-full flex flex-col">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={industry.image}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cv-navy/50 to-transparent opacity-60" />
                </div>
                <div className="p-4 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-cv-blue/10 flex items-center justify-center shrink-0">
                    <industry.Icon className="w-4 h-4 text-cv-blue" />
                  </div>
                  <h3 className="text-sm font-semibold text-cv-text group-hover:text-cv-blue transition-colors">
                    {industry.title}
                  </h3>
                </div>
              </article>
            </Link>
          ))}
        </div>
        <div className="mt-8">
          <Link href="/contact">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-cv-blue cursor-pointer">
              Discuss your industry requirements
              <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </EnterpriseContainer>
    </EnterpriseSection>
  );
}