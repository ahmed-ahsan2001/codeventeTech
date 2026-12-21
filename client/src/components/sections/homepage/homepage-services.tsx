import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import FadeInSection from "@/components/animations/FadeInSection";
import { HOMEPAGE_SERVICES } from "@/lib/homepage-content";
import {
  HomepageSectionPill,
  homepageHeaderMb,
  homepageInner,
  homepageSection,
} from "@/components/sections/homepage/homepage-section-styles";

export default function HomepageServices() {
  return (
    <section className={`${homepageSection} pt-20 md:pt-24 lg:pt-28 bg-white`}>
      <div className={homepageInner}>
        <FadeInSection className={`text-center max-w-2xl mx-auto ${homepageHeaderMb}`}>
          <HomepageSectionPill>Our Services</HomepageSectionPill>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold text-[#0a2540] tracking-tight">
            Comprehensive Tech Solutions
          </h2>
        </FadeInSection>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {HOMEPAGE_SERVICES.map((service, i) => (
            <FadeInSection key={service.title} delay={i * 0.06}>
              <article className="rounded-2xl border border-slate-200/90 bg-white shadow-[0_16px_48px_-28px_rgba(15,23,42,0.18)] overflow-hidden h-full flex flex-col">
                <div className="p-5 pb-0 flex justify-center bg-gradient-to-b from-sky-50/80 to-white min-h-[10.5rem]">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    className="h-36 md:h-40 w-auto object-contain"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 pt-4 flex flex-col flex-1">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{service.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed flex-1 mb-4">{service.description}</p>
                  <Link href={service.href}>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0066ff] hover:gap-2.5 transition-all cursor-pointer">
                      Learn More
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>
                </div>
              </article>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}