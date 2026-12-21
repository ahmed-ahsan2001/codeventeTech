import { Link } from "wouter";
import { ArrowRight, PhoneCall, FileText, Rocket } from "lucide-react";
import { contactHref } from "@/lib/company-positioning";
import { EnterpriseContainer, EnterpriseSection } from "./enterprise-ui";

const steps = [
  {
    Icon: PhoneCall,
    title: "15-minute fit call",
    text: "Tell us what's broken or what you want to automate. We ask the right questions — no sales deck.",
  },
  {
    Icon: FileText,
    title: "Clear scope & quote",
    text: "You get modules, timeline, and a fixed-price range for ERP or software work before we build.",
  },
  {
    Icon: Rocket,
    title: "Implement with your team",
    text: "We configure, develop, train, and stay on for support after go-live.",
  },
];

export default function EnterpriseEngagementPath() {
  return (
    <EnterpriseSection className="bg-white !py-8 md:!py-10">
      <EnterpriseContainer>
        <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-cv-surface/80 p-6 md:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-xl">
              <h2 className="text-2xl md:text-3xl font-bold text-cv-text tracking-tight">
                A straightforward way to buy
              </h2>
              <p className="mt-3 text-cv-muted leading-relaxed">
                No jargon-first sales deck. Talk to engineers who help you pick and implement the right ERP or
                custom software for your business.
              </p>
            </div>
            <Link href={contactHref("consultation")}>
              <span className="inline-flex items-center justify-center gap-2 rounded-lg bg-cv-navy px-6 py-3.5 text-sm font-semibold text-white hover:bg-cv-navy-deep shrink-0 cursor-pointer">
                Start with a free consultation
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
          <div className="mt-8 grid md:grid-cols-3 gap-6 border-t border-slate-200/80 pt-8">
            {steps.map(({ Icon, title, text }) => (
              <div key={title}>
                <div
                  className="w-10 h-10 rounded-lg bg-cv-blue/10 flex items-center justify-center mb-3"
                  aria-hidden
                >
                  <Icon className="w-5 h-5 text-cv-blue" />
                </div>
                <h3 className="font-bold text-cv-text mb-1.5">{title}</h3>
                <p className="text-sm text-cv-muted leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </EnterpriseContainer>
    </EnterpriseSection>
  );
}