import { ENTERPRISE_WHY } from "@/lib/homepage-enterprise-content";
import { EnterpriseContainer, EnterpriseEyebrow, EnterpriseSection } from "./enterprise-ui";

export default function EnterpriseWhy() {
  return (
    <EnterpriseSection dark className="bg-cv-navy">
      <EnterpriseContainer>
        <EnterpriseEyebrow>Why CodeVente</EnterpriseEyebrow>
        <h2 className="mt-3 text-3xl md:text-4xl font-bold text-white tracking-tight max-w-3xl mb-12 md:mb-14">
          More Than Technology. A Partner in Your Progress.
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {ENTERPRISE_WHY.map((item) => (
            <div key={item.title} className="text-center lg:text-left">
              <div className="w-12 h-12 rounded-full border-2 border-cv-blue flex items-center justify-center mx-auto lg:mx-0 mb-4">
                <item.Icon className="w-5 h-5 text-cv-blue" strokeWidth={1.75} />
              </div>
              <h3 className="font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-white/65 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </EnterpriseContainer>
    </EnterpriseSection>
  );
}