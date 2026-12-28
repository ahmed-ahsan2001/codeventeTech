import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatePresence, motion } from "framer-motion";
import {
  NAV_INDUSTRIES,
  NAV_INSIGHTS,
  NAV_SOLUTIONS,
} from "@/lib/homepage-enterprise-content";
import { contactHref } from "@/lib/company-positioning";
import logo from "@/assets/codevente-logo.png";

type DropdownId = "solutions" | "industries" | "insights" | null;

const navLinks = [
  { label: "Our Work", href: "/portfolio" },
  { label: "About", href: "/about" },
] as const;

function NavDropdown({
  id,
  label,
  open,
  onOpen,
  onClose,
  links,
}: {
  id: DropdownId;
  label: string;
  open: DropdownId;
  onOpen: (id: DropdownId) => void;
  onClose: () => void;
  links: { href: string; label: string; description?: string }[];
}) {
  const isOpen = open === id;
  return (
    <div className="relative" onMouseEnter={() => onOpen(id)} onMouseLeave={onClose}>
      <button
        type="button"
        className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-white/85 hover:text-white transition-colors"
        aria-expanded={isOpen}
      >
        {label}
        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 mt-1 w-72 rounded-xl bg-white border border-slate-200 shadow-xl py-2 z-50"
          >
            {links.map((link) => (
              <Link key={link.href + link.label} href={link.href}>
                <div className="px-4 py-2.5 hover:bg-slate-50 cursor-pointer">
                  <p className="text-sm font-medium text-cv-text">{link.label}</p>
                  {link.description && (
                    <p className="text-xs text-cv-muted mt-0.5 line-clamp-2">{link.description}</p>
                  )}
                </div>
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Navigation() {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdown, setDropdown] = useState<DropdownId>(null);

  useEffect(() => {
    setMobileOpen(false);
    setDropdown(null);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return location === "/";
    return location.startsWith(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] border-b ${
          location.startsWith("/shopify-development-company")
            ? "border-[#ffb000]/30 bg-black"
            : "border-white/10 bg-cv-navy"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 lg:h-[4.25rem]">
            <Link href="/">
              <div className="flex items-center gap-2.5 cursor-pointer">
                <img src={logo} alt="CodeVente" className="w-9 h-9 rounded-lg object-cover" />
                <span className="text-lg font-bold text-white tracking-tight">
                  Code<span className="text-cv-blue">Vente</span>
                </span>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-1" aria-label="Main">
              <Link href="/erp-software-pakistan">
                <span
                  className={`px-3 py-2 text-sm font-semibold cursor-pointer transition-colors ${
                    location.startsWith("/erp") ? "text-cv-blue" : "text-white hover:text-cv-blue"
                  }`}
                >
                  ERP
                </span>
              </Link>
              <Link href="/shopify-development-company">
                <span
                  className={`px-3 py-2 text-sm font-semibold cursor-pointer transition-colors ${
                    isActive("/shopify-development-company") ? "text-[#FFB000]" : "text-white hover:text-[#FFB000]"
                  }`}
                >
                  Shopify
                </span>
              </Link>
              <NavDropdown
                id="solutions"
                label="Solutions"
                open={dropdown}
                onOpen={setDropdown}
                onClose={() => setDropdown(null)}
                links={NAV_SOLUTIONS}
              />
              <NavDropdown
                id="industries"
                label="Industries"
                open={dropdown}
                onOpen={setDropdown}
                onClose={() => setDropdown(null)}
                links={NAV_INDUSTRIES}
              />
              {navLinks.map((item) => (
                <Link key={item.href} href={item.href}>
                  <span
                    className={`px-3 py-2 text-sm font-medium cursor-pointer transition-colors ${
                      isActive(item.href) ? "text-cv-blue" : "text-white/85 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </span>
                </Link>
              ))}
              <NavDropdown
                id="insights"
                label="Insights"
                open={dropdown}
                onOpen={setDropdown}
                onClose={() => setDropdown(null)}
                links={NAV_INSIGHTS}
              />
              <Link href="/contact">
                <span
                  className={`px-3 py-2 text-sm font-medium cursor-pointer transition-colors ${
                    isActive("/contact") ? "text-cv-blue" : "text-white/85 hover:text-white"
                  }`}
                >
                  Contact
                </span>
              </Link>
            </nav>

            <Link href={contactHref("consultation")} className="hidden lg:block">
              <Button className="rounded-lg bg-cv-blue hover:bg-[#1d5ae8] text-white font-semibold gap-2 px-5 h-10">
                Book consultation
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>

            <div className="flex items-center gap-1 lg:hidden">
              <Link href="/erp-software-pakistan">
                <span
                  className={`px-2 py-2 text-sm font-semibold ${
                    location.startsWith("/erp") ? "text-cv-blue" : "text-white"
                  }`}
                >
                  ERP
                </span>
              </Link>
              <Link href="/shopify-development-company">
                <span
                  className={`px-2 py-2 text-sm font-semibold ${
                    isActive("/shopify-development-company") ? "text-[#FFB000]" : "text-white"
                  }`}
                >
                  Shopify
                </span>
              </Link>
              <button
                type="button"
                className="p-2 text-white rounded-lg hover:bg-white/10"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
              >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-[90] lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-cv-navy border-l border-white/10 z-[95] lg:hidden overflow-y-auto"
            >
              <div className="p-6 pt-20 space-y-6 text-white">
                <Link href="/erp-software-pakistan">
                  <span className="block py-2 text-base font-semibold text-white">ERP</span>
                </Link>
                <Link href="/shopify-development-company">
                  <span className="block py-2 text-base font-semibold text-[#FFB000]">Shopify</span>
                </Link>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-cv-blue mb-2">Solutions</p>
                  <ul className="space-y-1">
                    {NAV_SOLUTIONS.map((l) => (
                      <li key={l.href + l.label}>
                        <Link href={l.href}>
                          <span className="block py-2 text-sm text-white/90">{l.label}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-cv-blue mb-2">Industries</p>
                  <ul className="space-y-1">
                    {NAV_INDUSTRIES.map((l) => (
                      <li key={l.href + l.label}>
                        <Link href={l.href}>
                          <span className="block py-2 text-sm text-white/90">{l.label}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                {navLinks.map((item) => (
                  <Link key={item.href} href={item.href}>
                    <span className="block py-2 text-base font-medium">{item.label}</span>
                  </Link>
                ))}
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-cv-blue mb-2">Insights</p>
                  <ul className="space-y-1">
                    {NAV_INSIGHTS.map((l) => (
                      <li key={l.href + l.label}>
                        <Link href={l.href}>
                          <span className="block py-2 text-sm text-white/90">{l.label}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link href={contactHref("consultation")}>
                  <Button className="w-full rounded-lg bg-cv-blue hover:bg-[#1d5ae8] gap-2 py-6">
                    Book free consultation
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}