import { ENTERPRISE_PROCESS } from "@/lib/homepage-enterprise-content";
import { cvSectionHeaderMb } from "@/lib/enterprise-design";
import { EnterpriseContainer, EnterpriseEyebrow, EnterpriseSection } from "./enterprise-ui";

export default function EnterpriseProcess() {
  return (
    <EnterpriseSection className="bg-cv-surface">
      <EnterpriseContainer>
        <div className={`text-center max-w-2xl mx-auto ${cvSectionHeaderMb}`}>
          <EnterpriseEyebrow>Our process</EnterpriseEyebrow>
          <h2 className="mt-2 text-2xl md:text-[1.75rem] lg:text-3xl font-bold text-cv-text tracking-tight">
            From Business Challenge to Working Solution.
          </h2>
        </div>

        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 max-w-5xl mx-auto relative">
          <div
            className="hidden lg:block absolute top-8 left-[12%] right-[12%] border-t border-dashed border-slate-300"
            aria-hidden
          />
          {ENTERPRISE_PROCESS.map((step) => (
            <li key={step.step} className="relative flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-white border-2 border-cv-blue flex items-center justify-center shadow-sm mb-4 relative z-10">
                <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-cv-blue text-white text-xs font-bold flex items-center justify-center">
                  {step.step}
                </span>
                <step.Icon className="w-6 h-6 text-cv-blue" strokeWidth={1.75} />
              </div>
              <h3 className="font-semibold text-cv-text mb-1">{step.title}</h3>
              <p className="text-sm text-cv-muted max-w-[12rem]">{step.description}</p>
            </li>
          ))}
        </ol>
      </EnterpriseContainer>
    </EnterpriseSection>
  );
}