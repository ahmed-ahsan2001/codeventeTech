import { Link } from "wouter";
import FadeInSection from "@/components/animations/FadeInSection";
import { HOMEPAGE_PORTFOLIO } from "@/lib/homepage-content";
import {
  HomepageSectionPill,
  homepageHeaderMb,
  homepageInner,
  homepageSection,
} from "@/components/sections/homepage/homepage-section-styles";

export default function HomepagePortfolio() {
  return (
    <section className={`${homepageSection} bg-[#f4f9fd] border-y border-sky-100/80`}>
      <div className={homepageInner}>
        <FadeInSection className={`text-center max-w-2xl mx-auto ${homepageHeaderMb}`}>
          <HomepageSectionPill>Our Work</HomepageSectionPill>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold text-[#0a2540] tracking-tight">
            Explore Our Portfolio
          </h2>
        </FadeInSection>

        <div className="grid md:grid-cols-3 gap-5 lg:gap-6">
          {HOMEPAGE_PORTFOLIO.map((item, i) => (
            <FadeInSection key={item.title} delay={i * 0.06}>
              <Link href={item.href} className="block group">
                <article className="rounded-2xl overflow-hidden border border-slate-200/90 bg-white shadow-[0_16px_40px_-24px_rgba(15,23,42,0.15)] transition-transform duration-300 group-hover:-translate-y-1">
                  <img src={item.image} alt={item.alt} className="w-full h-auto block" loading="lazy" />
                </article>
              </Link>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}