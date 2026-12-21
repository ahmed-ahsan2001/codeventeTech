import { ArrowRight } from "lucide-react";
import FadeInSection from "@/components/animations/FadeInSection";
import { HOMEPAGE_PROCESS } from "@/lib/homepage-content";
import {
  HomepageSectionPill,
  homepageHeaderMb,
  homepageInner,
  homepageSection,
} from "@/components/sections/homepage/homepage-section-styles";

export default function HomepageProcess() {
  return (
    <section className={`${homepageSection} bg-white`}>
      <div className={homepageInner}>
        <FadeInSection className={`text-center max-w-2xl mx-auto ${homepageHeaderMb}`}>
          <HomepageSectionPill>Our Process</HomepageSectionPill>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold text-[#0a2540] tracking-tight">
            A Simple &amp; Transparent Process
          </h2>
        </FadeInSection>

        <ol className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4 max-w-5xl mx-auto">
          {HOMEPAGE_PROCESS.map((step, i) => (
            <FadeInSection key={step.title} delay={i * 0.05} className="relative flex flex-col items-center text-center">
              {i < HOMEPAGE_PROCESS.length - 1 && (
                <ArrowRight
                  className="hidden lg:block absolute top-10 left-[calc(50%+2.5rem)] w-5 h-5 text-sky-300"
                  aria-hidden
                />
              )}
              <div className="w-20 h-20 rounded-full border-2 border-sky-100 bg-white flex items-center justify-center shadow-[0_8px_24px_-12px_rgba(0,102,255,0.2)] mb-4">
                <img src={step.icon} alt="" className="w-10 h-10 object-contain" loading="lazy" />
              </div>
              <p className="font-semibold text-slate-900 text-sm md:text-base">{step.title}</p>
              <p className="text-xs md:text-sm text-slate-500 mt-1 max-w-[11rem]">{step.subtitle}</p>
            </FadeInSection>
          ))}
        </ol>
      </div>
    </section>
  );
}