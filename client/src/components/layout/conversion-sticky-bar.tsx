import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon, whatsappButtonClassName } from "@/components/icons/whatsapp-icon";
import { contactHref } from "@/lib/company-positioning";
import { whatsappHref } from "@/lib/enterprise-design";

const HIDDEN_ON = ["/contact", "/courses/enroll", "/admin/enrollments"];

const defaultWhatsappMessage =
  "Hi CodeVente — I'd like help digitalizing our business processes.";

export default function ConversionStickyBar() {
  const [location] = useLocation();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (HIDDEN_ON.some((p) => location === p || location.startsWith(`${p}/`))) {
      setShow(false);
      return;
    }
    const onScroll = () => setShow(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [location]);

  if (!show) return null;

  if (location.startsWith("/shopify-development-company")) {
    return (
      <div
        className="fixed bottom-0 left-0 right-0 z-[90] bg-gradient-to-t from-black via-black/95 to-transparent px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-6"
        role="region"
        aria-label="Quick contact"
      >
        <Link href={contactHref("shopify-development")}>
          <span className="relative mx-auto flex min-h-[62px] w-full max-w-[560px] items-center justify-center gap-3 rounded-full bg-[#FFB000] px-5 text-sm font-black uppercase tracking-wide text-[#050505] shadow-[0_0_0_6px_rgba(255,176,0,0.15),0_18px_50px_rgba(255,176,0,0.35)] cursor-pointer">
            <span className="pointer-events-none absolute inset-[3px] rounded-full border border-white/50" />
            Yes! I want a high-converting store
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#050505] text-[#FFB000]">→</span>
          </span>
        </Link>
      </div>
    );
  }

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[90] border-t border-white/10 bg-cv-navy pb-[env(safe-area-inset-bottom)] shadow-[0_-16px_48px_-12px_rgba(0,0,0,0.55)]"
      role="region"
      aria-label="Quick contact"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_120%_at_100%_50%,rgba(0,102,255,0.22),transparent_55%),radial-gradient(ellipse_50%_80%_at_0%_100%,rgba(37,211,102,0.12),transparent_50%)]"
        aria-hidden
      />
      <div className="relative max-w-6xl mx-auto px-4 py-3.5 flex items-center gap-2.5 sm:gap-3">
        <div className="hidden sm:flex flex-1 min-w-0 items-center gap-2.5">
          <span className="flex h-2 w-2 shrink-0 rounded-full bg-electric-light shadow-[0_0_10px_rgba(51,133,255,0.8)]" aria-hidden />
          <p className="text-sm text-white/75 truncate">
            <span className="font-semibold text-white">Digitalize your business</span>
            {" · "}
            Free scoping call · Karachi team
          </p>
        </div>
        <p className="sm:hidden flex-1 text-xs font-medium text-white/80 leading-snug pr-1">
          Free scoping call · <span className="text-white">Karachi team</span>
        </p>
        <a
          href={whatsappHref(defaultWhatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className={`${whatsappButtonClassName} shrink-0 inline-flex items-center justify-center px-3.5 sm:px-4 py-2.5 text-sm font-semibold`}
        >
          <WhatsAppIcon className="w-[18px] h-[18px]" />
          WhatsApp
        </a>
        <Link href={contactHref("consultation")}>
          <span className="btn-primary-gradient shrink-0 inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 text-sm font-semibold cursor-pointer whitespace-nowrap">
            Book consultation
            <ArrowRight className="w-4 h-4" />
          </span>
        </Link>
      </div>
    </div>
  );
}