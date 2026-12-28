import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { ENTERPRISE_SOLUTIONS } from "@/lib/homepage-enterprise-content";
import { cvSectionHeaderMb } from "@/lib/enterprise-design";
import { EnterpriseContainer, EnterpriseEyebrow, EnterpriseSection } from "./enterprise-ui";

export default function EnterpriseSolutions() {
  return (
    <EnterpriseSection className="bg-white">
      <EnterpriseContainer>
        <div id="solutions" className={`scroll-mt-28 text-center max-w-2xl mx-auto ${cvSectionHeaderMb}`}>
          <EnterpriseEyebrow>Our solutions</EnterpriseEyebrow>
          <h2 className="mt-2 text-2xl md:text-[1.75rem] lg:text-3xl font-bold text-cv-text tracking-tight">
            Everything Your Business Needs to Operate Better.
          </h2>
          <p className="mt-3 text-cv-muted text-sm md:text-base leading-relaxed">
            We combine business understanding and technology expertise to deliver solutions that drive growth —
            whether you are comparing ERP platforms or need a system built for how you already work.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {ENTERPRISE_SOLUTIONS.map((item, index) => (
            <article
              key={item.title}
              className={`flex flex-col rounded-xl border bg-white p-5 shadow-[0_8px_30px_-18px_rgba(16,28,48,0.15)] hover:shadow-[0_12px_40px_-16px_rgba(36,107,253,0.12)] hover:border-cv-blue/20 transition-all h-full ${
                index < 2 ? "border-cv-blue/25 ring-1 ring-cv-blue/10" : "border-slate-200/90"
              }`}
            >
              {index < 2 && (
                <span className="text-[10px] font-bold uppercase tracking-widest text-cv-blue mb-3">Core service</span>
              )}
              <div className="w-11 h-11 rounded-lg bg-cv-blue flex items-center justify-center mb-5">
                <item.Icon className="w-5 h-5 text-white" strokeWidth={2} />
              </div>
              <h3 className="text-lg font-bold text-cv-text mb-2">{item.title}</h3>
              <p className="text-sm text-cv-muted leading-relaxed mb-4 flex-1">{item.description}</p>
              <Link href={item.href}>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-cv-blue hover:gap-2 transition-all cursor-pointer">
                  {item.cta}
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </article>
          ))}
        </div>
      </EnterpriseContainer>
    </EnterpriseSection>
  );
}