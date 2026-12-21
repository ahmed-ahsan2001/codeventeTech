import { Link } from "wouter";
import { TRUST_LOGOS } from "@/lib/trust-logos";
import { EnterpriseContainer } from "./enterprise-ui";

/** Horizontal credibility bar — real client logos from project assets. */
export default function EnterpriseTrust() {
  const logos = TRUST_LOGOS.slice(0, 6);

  return (
    <section className="border-y border-slate-200/80 bg-white py-8 md:py-10">
      <EnterpriseContainer>
        <div className="flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-10">
          <h2 className="text-sm md:text-base font-semibold text-cv-text shrink-0 lg:max-w-[14rem] leading-snug">
            Trusted by Businesses Across Pakistan
          </h2>
          <span className="hidden lg:block w-px h-12 bg-slate-200 shrink-0" aria-hidden />
          <ul className="flex flex-wrap items-center justify-start lg:justify-between gap-x-6 gap-y-6 flex-1">
            {logos.map((client) => {
              const img = (
                <img
                  src={client.logo}
                  alt={`${client.name} logo`}
                  className="max-h-8 sm:max-h-9 w-auto max-w-[7.5rem] object-contain grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                  loading="lazy"
                />
              );
              return (
                <li key={client.name}>
                  {client.href ? (
                    <Link href={client.href} aria-label={`${client.name}`}>
                      {img}
                    </Link>
                  ) : (
                    img
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </EnterpriseContainer>
    </section>
  );
}