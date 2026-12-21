import { ENTERPRISE_PROCESS } from "@/lib/homepage-enterprise-content";
import { EnterpriseContainer, EnterpriseEyebrow, EnterpriseSection } from "./enterprise-ui";

export default function EnterpriseProcess() {
  return (
    <EnterpriseSection className="bg-cv-surface">
      <EnterpriseContainer>
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <EnterpriseEyebrow>Our process</EnterpriseEyebrow>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-cv-text tracking-tight">
            From Business Challenge to Working Solution.
          </h2>
        </div>

        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4 max-w-5xl mx-auto relative">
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