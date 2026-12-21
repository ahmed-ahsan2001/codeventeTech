import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { ENTERPRISE_SOLUTIONS } from "@/lib/homepage-enterprise-content";
import { EnterpriseContainer, EnterpriseEyebrow, EnterpriseSection } from "./enterprise-ui";

export default function EnterpriseSolutions() {
  return (
    <EnterpriseSection className="bg-white">
      <EnterpriseContainer>
        <div id="solutions" className="text-center max-w-2xl mx-auto mb-12 md:mb-14">
          <EnterpriseEyebrow>Our solutions</EnterpriseEyebrow>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-cv-text tracking-tight">
            Everything Your Business Needs to Operate Better.
          </h2>
          <p className="mt-4 text-cv-muted text-base leading-relaxed">
            We combine business understanding and technology expertise to deliver solutions that drive growth.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {ENTERPRISE_SOLUTIONS.map((item) => (
            <article
              key={item.title}
              className="flex flex-col rounded-xl border border-slate-200/90 bg-white p-6 shadow-[0_8px_30px_-18px_rgba(16,28,48,0.15)] hover:shadow-[0_12px_40px_-16px_rgba(36,107,253,0.12)] hover:border-cv-blue/20 transition-all h-full"
            >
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