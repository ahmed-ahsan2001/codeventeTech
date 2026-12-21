import { Link } from "wouter";
import { HOMEPAGE_TRUST_LOGOS } from "@/lib/trust-logos";
import { cvContainer, cvSectionTrust } from "@/lib/enterprise-design";

/** Horizontal credibility bar — mockup layout: label | divider | logo row */
export default function EnterpriseTrust() {
  return (
    <section className={`${cvSectionTrust} border-y border-slate-200/70 bg-cv-surface`}>
      <div className={cvContainer}>
        <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6 lg:gap-8">
          <h2 className="text-sm leading-snug text-cv-muted shrink-0 md:max-w-[9.5rem]">
            <span className="block font-medium">Trusted by</span>
            <span className="block font-bold text-cv-text text-[15px] md:text-base">
              Businesses Across Pakistan
            </span>
          </h2>

          <span className="hidden md:block w-px h-9 bg-slate-300/90 shrink-0" aria-hidden />

          <ul className="flex flex-wrap md:flex-nowrap items-center justify-start md:justify-between gap-x-5 gap-y-4 sm:gap-x-6 lg:gap-x-4 flex-1 min-w-0">
            {HOMEPAGE_TRUST_LOGOS.map((client) => {
              const img = (
                <img
                  src={client.logo}
                  alt=""
                  className={`w-auto object-contain object-left opacity-85 hover:opacity-100 transition-opacity duration-200 ${
                    client.embedded
                      ? "h-8 sm:h-9 max-w-[8.5rem]"
                      : client.darkBg
                        ? "h-5 sm:h-6 max-w-[5.5rem] sm:max-w-[6.25rem]"
                        : "h-7 sm:h-8 max-w-[6.5rem] sm:max-w-[7.25rem]"
                  }`}
                  loading="lazy"
                />
              );
              const mark = client.darkBg ? (
                <span className="inline-flex items-center justify-center rounded-md bg-slate-900 px-2 py-1.5">
                  {img}
                </span>
              ) : (
                img
              );
              return (
                <li key={client.name} className="flex items-center shrink-0">
                  {client.href ? (
                    <Link href={client.href} aria-label={client.name} className="block">
                      {mark}
                    </Link>
                  ) : (
                    <span title={client.name} aria-label={client.name}>
                      {mark}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}