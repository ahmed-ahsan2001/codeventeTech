import { Link } from "wouter";
import { ArrowRight, MessageCircle } from "lucide-react";
import { contactHref } from "@/lib/company-positioning";
import { whatsappHref } from "@/lib/enterprise-design";
import { EnterpriseContainer, EnterpriseSection } from "./enterprise-ui";

export default function EnterpriseCta() {
  return (
    <EnterpriseSection className="bg-cv-navy relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(ellipse 80% 60% at 100% 50%, #246BFD 0%, transparent 55%)`,
        }}
        aria-hidden
      />
      <EnterpriseContainer className="relative z-10 text-center max-w-3xl">
        <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-4">
          Let&apos;s Build Something That Moves Your Business Forward.
        </h2>
        <p className="text-white/75 text-base leading-relaxed mb-8 md:mb-10">
          Tell us what you need to run better — ERP go-live, a custom system, or automation. We respond within one
          business day with next steps and a clear quote path.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href={contactHref("consultation")}>
            <span className="inline-flex items-center justify-center gap-2 rounded-lg bg-cv-blue px-8 py-3.5 text-sm font-semibold text-white hover:bg-[#1d5ae8] transition-colors w-full sm:w-auto cursor-pointer">
              Get a Free Consultation
              <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 px-8 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors w-full sm:w-auto"
          >
            <MessageCircle className="w-4 h-4" />
            Talk to Us on WhatsApp
          </a>
        </div>
      </EnterpriseContainer>
    </EnterpriseSection>
  );
}