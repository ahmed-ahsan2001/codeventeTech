import { Link } from "wouter";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { contactHref, CORE_SPECIALTY, PRIMARY_OFFERS } from "@/lib/company-positioning";
import { EnterpriseContainer, EnterpriseEyebrow, EnterpriseSection } from "./enterprise-ui";

const erpPoints = [
  "Process review & the right platform fit",
  "Inventory, finance, HR & operations in one place",
  "Migration, go-live, training & support",
];

const customPoints = [
  "Internal tools & customer portals",
  "APIs & third-party integrations",
  "Ongoing engineering partner",
];

const bulletById = { erp: erpPoints, custom: customPoints } as const;

export default function EnterprisePrimaryOffers() {
  return (
    <EnterpriseSection className="bg-cv-surface border-y border-slate-200/80 !py-8 md:!py-10">
      <EnterpriseContainer>
        <div className="max-w-3xl mb-6 md:mb-7">
          <EnterpriseEyebrow>What we specialize in</EnterpriseEyebrow>
          <h2 className="mt-3 text-2xl md:text-3xl font-bold text-cv-text tracking-tight">
            Practical systems for companies ready to digitalize
          </h2>
          <p className="mt-3 text-cv-muted leading-relaxed">{CORE_SPECIALTY}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-5 lg:gap-6">
          {PRIMARY_OFFERS.map((offer) => (
            <article
              key={offer.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-[0_12px_40px_-24px_rgba(16,28,48,0.2)]"
            >
              <p className="text-xs font-bold uppercase tracking-widest text-cv-blue mb-2">{offer.title}</p>
              <h3 className="text-xl md:text-2xl font-bold text-cv-text mb-3">{offer.headline}</h3>
              <p className="text-sm text-cv-muted leading-relaxed mb-5">{offer.description}</p>
              <ul className="space-y-2 mb-6">
                {bulletById[offer.id].map((line) => (
                  <li key={line} className="flex items-start gap-2 text-sm text-cv-text">
                    <CheckCircle2 className="w-4 h-4 text-cv-blue shrink-0 mt-0.5" aria-hidden />
                    {line}
                  </li>
                ))}
              </ul>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href={contactHref(offer.contactService)}>
                  <span className="inline-flex items-center justify-center gap-2 rounded-lg bg-cv-blue px-5 py-3 text-sm font-semibold text-white hover:bg-[#1d5ae8] w-full sm:w-auto cursor-pointer">
                    {offer.cta}
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
                <Link href={offer.href}>
                  <span className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-5 py-3 text-sm font-semibold text-cv-text hover:border-cv-blue/30 w-full sm:w-auto cursor-pointer">
                    See capabilities
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </EnterpriseContainer>
    </EnterpriseSection>
  );
}