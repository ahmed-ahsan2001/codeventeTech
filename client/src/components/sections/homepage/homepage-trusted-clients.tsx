import { Link } from "wouter";
import FadeInSection from "@/components/animations/FadeInSection";
import { TRUST_LOGOS } from "@/lib/trust-logos";
import {
  HomepageSectionPill,
  homepageHeaderMb,
  homepageInner,
  homepageSection,
} from "@/components/sections/homepage/homepage-section-styles";

export default function HomepageTrustedClients() {
  return (
    <section className={`${homepageSection} bg-white border-t border-slate-100`}>
      <div className={homepageInner}>
        <FadeInSection className={`text-center max-w-2xl mx-auto ${homepageHeaderMb}`}>
          <HomepageSectionPill>Trusted By</HomepageSectionPill>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold text-[#0a2540] tracking-tight">
            Trusted by Businesses Across Pakistan
          </h2>
        </FadeInSection>

        <FadeInSection delay={0.06}>
          <ul className="flex flex-wrap items-center justify-center gap-y-8 gap-x-4 md:gap-x-2 lg:gap-x-0 lg:justify-between">
            {TRUST_LOGOS.map((client, i) => {
              const logoImg = (
                <img
                  src={client.logo}
                  alt={`${client.name} logo`}
                  className="max-h-9 sm:max-h-10 md:max-h-11 w-auto max-w-[9rem] sm:max-w-[10rem] object-contain object-center grayscale-[0.15] hover:grayscale-0 transition-[filter] duration-300"
                  loading="lazy"
                />
              );

              return (
                <li key={client.name} className="flex items-center">
                  {i > 0 && (
                    <span
                      className="hidden lg:block w-px h-10 bg-slate-200 mx-4 xl:mx-6 shrink-0"
                      aria-hidden
                    />
                  )}
                  <div className="flex items-center justify-center px-3 md:px-4 min-w-[7.5rem]">
                    {client.href ? (
                      <Link href={client.href} className="block" aria-label={`${client.name} case study`}>
                        {logoImg}
                      </Link>
                    ) : (
                      logoImg
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </FadeInSection>
      </div>
    </section>
  );
}