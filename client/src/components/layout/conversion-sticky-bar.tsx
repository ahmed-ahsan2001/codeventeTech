import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowRight, MessageCircle } from "lucide-react";
import { contactHref } from "@/lib/company-positioning";
import { whatsappHref } from "@/lib/enterprise-design";

const HIDDEN_ON = ["/contact", "/courses/enroll", "/admin/enrollments"];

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

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[90] border-t border-slate-200 bg-white/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_-12px_rgba(16,28,48,0.2)]"
      role="region"
      aria-label="Quick contact"
    >
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-2 sm:gap-3">
        <p className="hidden sm:block text-sm text-cv-muted flex-1 min-w-0 truncate">
          <span className="font-semibold text-cv-text">Digitalize your business</span>
          {" · "}
          Free scoping call · Karachi team
        </p>
        <a
          href={whatsappHref("Hi CodeVente — I'd like help digitalizing our business processes.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-semibold text-cv-text hover:bg-slate-50 shrink-0"
        >
          <MessageCircle className="w-4 h-4 text-emerald-600" aria-hidden />
          WhatsApp
        </a>
        <Link href={contactHref("consultation")}>
          <span className="inline-flex items-center justify-center gap-2 rounded-lg bg-cv-blue px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1d5ae8] cursor-pointer whitespace-nowrap">
            Book consultation
            <ArrowRight className="w-4 h-4" />
          </span>
        </Link>
      </div>
    </div>
  );
}