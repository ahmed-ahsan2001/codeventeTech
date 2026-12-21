import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { SERVICES } from "@/lib/constants";
import { SPECIALIZED_SERVICE_IDS, getServicePath, SERVICE_META } from "@/lib/service-seo";
import logo from "@/assets/codevente-logo.png";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services", hasDropdown: true },
  { href: "/erp-software-pakistan", label: "ERP Pakistan" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/blog", label: "Blog" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

export default function Navigation() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [heroNav, setHeroNav] = useState(false);
  const isHome = location === "/";

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setServicesOpen(false);
  }, [location]);

  useEffect(() => {
    if (!isHome) {
      setHeroNav(false);
      return;
    }
    const update = () => setHeroNav(window.scrollY < 140);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [isHome, location]);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      setScrollProgress(max > 0 ? el.scrollTop / max : 0);
    };
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        update();
      });
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "unset";
    return () => { document.body.style.overflow = "unset"; };
  }, [isMobileMenuOpen]);

  const isActive = (href: string) => {
    if (href === "/") return location === "/";
    return location.startsWith(href);
  };

  const navSurface = heroNav
    ? "bg-[#041628]/75 backdrop-blur-md border-b border-white/10 shadow-none"
    : "bg-white border-b border-slate-200 shadow-[0_1px_0_rgba(15,23,42,0.06)]";

  const linkMuted = heroNav ? "text-slate-300 hover:text-white" : "text-slate-600 hover:text-slate-900";
  const linkActive = heroNav ? "text-white" : "text-electric";
  const logoText = heroNav ? "text-white" : "text-slate-900";
  const logoAccent = heroNav ? "text-[#5eead4]" : "text-electric";

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed top-0 left-0 right-0 z-[100] transition-colors duration-300 ${navSurface}`}
      >
        <div
          className={`absolute top-0 left-0 right-0 h-[2px] origin-left will-change-transform ${
            heroNav ? "bg-gradient-to-r from-[#5eead4] via-cyan-400 to-blue-500" : "bg-gradient-to-r from-electric via-cyan-400 to-neon-purple"
          }`}
          style={{ transform: `scaleX(${scrollProgress})` }}
          aria-hidden
        />

        <div className="section-container">
          <div className="flex justify-between items-center h-16 lg:h-[72px]">
            <Link href="/">
              <motion.div
                className="flex items-center cursor-pointer gap-3 group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="relative w-9 h-9 lg:w-10 lg:h-10">
                  <div className="absolute inset-0 rounded-xl bg-electric/20 blur-md group-hover:blur-lg transition-all opacity-0 group-hover:opacity-100" />
                  <div className="relative w-full h-full rounded-xl overflow-hidden ring-1 ring-slate-200 group-hover:ring-electric/40 transition-all">
                    <img src={logo} alt="CodeVente" className="w-full h-full object-cover" />
                  </div>
                </div>
                <span className={`text-lg lg:text-xl font-bold tracking-tight ${logoText}`}>
                  Code<span className={logoAccent}>Vente</span>
                </span>
              </motion.div>
            </Link>

            {/* Desktop nav */}
            <div className="hidden xl:flex items-center gap-1">
              {navItems.map((item, index) => (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => item.hasDropdown && setServicesOpen(true)}
                  onMouseLeave={() => item.hasDropdown && setServicesOpen(false)}
                >
                  <Link href={item.href}>
                    <motion.span
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.04 + 0.15 }}
                      className={`relative flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                        isActive(item.href) ? linkActive : linkMuted
                      }`}
                    >
                      {isActive(item.href) && (
                        <motion.div
                          layoutId="nav-indicator"
                          className="absolute inset-0 bg-electric/5 rounded-lg border border-electric/15"
                          transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                      {item.hasDropdown && (
                        <ChevronDown className={`relative z-10 w-3.5 h-3.5 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
                      )}
                    </motion.span>
                  </Link>

                  {item.hasDropdown && (
                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.96 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-0 mt-2 w-72 p-2 rounded-2xl bg-white backdrop-blur-xl border border-slate-200 shadow-xl"
                        >
                          <Link href="/erp-software-pakistan">
                            <div className="px-4 py-3 mb-1 rounded-xl bg-electric/5 border border-electric/15 hover:bg-electric/10 transition-colors cursor-pointer group">
                              <p className="text-sm font-semibold text-slate-900 group-hover:text-electric transition-colors">
                                ERP software in Pakistan
                              </p>
                              <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">
                                Compare ERP options &amp; ERPNext for Pakistani SMEs
                              </p>
                            </div>
                          </Link>
                          <Link href="/shopify-development-company">
                            <div className="px-4 py-3 mb-1 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer group">
                              <p className="text-sm font-semibold text-slate-900 group-hover:text-electric transition-colors">
                                Shopify development company
                              </p>
                              <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">
                                Custom stores, PKR checkout &amp; Online Store 2.0
                              </p>
                            </div>
                          </Link>
                          <Link href="/seo-services-pakistan">
                            <div className="px-4 py-3 mb-1 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer group">
                              <p className="text-sm font-semibold text-slate-900 group-hover:text-electric transition-colors">
                                SEO services Pakistan
                              </p>
                              <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">
                                Technical SEO, content &amp; local visibility
                              </p>
                            </div>
                          </Link>
                          <Link href="/digital-marketing-pakistan">
                            <div className="px-4 py-3 mb-1 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer group">
                              <p className="text-sm font-semibold text-slate-900 group-hover:text-electric transition-colors">
                                Digital marketing Pakistan
                              </p>
                              <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">
                                Paid media, social &amp; full-funnel growth
                              </p>
                            </div>
                          </Link>
                          {SERVICES.map((service) => (
                            <Link key={service.id} href={getServicePath(service.id)}>
                              <div className="px-4 py-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer group">
                                <p className="text-sm font-medium text-slate-900 group-hover:text-electric transition-colors">
                                  {service.title}
                                </p>
                                <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                                  {service.description}
                                </p>
                              </div>
                            </Link>
                          ))}
                          {SPECIALIZED_SERVICE_IDS.map((id) => (
                            <Link key={id} href={getServicePath(id)}>
                              <div className="px-4 py-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer group">
                                <p className="text-sm font-medium text-slate-900 group-hover:text-electric transition-colors">
                                  {SERVICE_META[id].title}
                                </p>
                                <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                                  {SERVICE_META[id].seoDescription.slice(0, 72)}…
                                </p>
                              </div>
                            </Link>
                          ))}
                          <div className="border-t border-slate-100 mt-1 pt-1">
                            <Link href="/services">
                              <div className="px-4 py-2.5 text-xs font-semibold text-electric hover:text-electric/80 transition-colors cursor-pointer">
                                View all services →
                              </div>
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-3">
              <Link href="/contact">
                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                  <Button
                    className={
                      heroNav
                        ? "rounded-full bg-gradient-to-r from-[#5eead4] to-[#2dd4bf] text-[#062018] hover:opacity-95 font-semibold px-5 py-2.5 gap-2 text-sm shadow-md shadow-teal-500/20"
                        : "btn-primary-gradient rounded-xl px-5 py-2.5 gap-2 text-sm"
                    }
                  >
                    Get a Free Consultation
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </motion.div>
              </Link>
            </div>

            <button
              className={`xl:hidden p-2 rounded-lg transition-colors ${
                heroNav ? "text-white hover:bg-white/10" : "text-slate-800 hover:bg-slate-100"
              }`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[90] xl:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 220 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-white border-l border-slate-200 shadow-2xl z-[95] xl:hidden overflow-y-auto"
            >
              <div className="p-6 pt-20 space-y-1">
                <Link href="/erp-software-pakistan">
                  <motion.div
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`mb-4 px-4 py-4 rounded-xl border transition-all cursor-pointer ${
                      isActive("/erp-software-pakistan")
                        ? "bg-electric/10 border-electric/30"
                        : "bg-electric/5 border-electric/15 hover:bg-electric/10"
                    }`}
                  >
                    <p className="text-base font-semibold text-slate-900">ERP software in Pakistan</p>
                    <p className="text-sm text-slate-500 mt-1 leading-snug">
                      Compare ERPNext, Tally &amp; Odoo — free ERP audit
                    </p>
                  </motion.div>
                </Link>

                <Link href="/erpnext-implementation">
                  <motion.div
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.03 }}
                    className={`mb-3 px-4 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                      isActive("/erpnext-implementation")
                        ? "bg-electric/5 text-electric border border-electric/15"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-transparent"
                    }`}
                  >
                    ERPNext implementation
                  </motion.div>
                </Link>

                {[
                  { href: "/shopify-development-company", label: "Shopify development company" },
                  { href: "/seo-services-pakistan", label: "SEO services Pakistan" },
                  { href: "/digital-marketing-pakistan", label: "Digital marketing Pakistan" },
                ].map((link, i) => (
                  <Link key={link.href} href={link.href}>
                    <motion.div
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + i * 0.03 }}
                      className={`mb-2 px-4 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                        isActive(link.href)
                          ? "bg-electric/5 text-electric border border-electric/15"
                          : "text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-transparent"
                      }`}
                    >
                      {link.label}
                    </motion.div>
                  </Link>
                ))}

                {navItems.map((item, index) => (
                  <Link key={item.href} href={item.href}>
                    <motion.div
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: (index + 2) * 0.04 }}
                      className={`block px-4 py-3.5 rounded-xl text-base font-medium transition-all cursor-pointer ${
                        isActive(item.href)
                          ? "bg-electric/5 text-electric border border-electric/15"
                          : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                      }`}
                    >
                      {item.label}
                    </motion.div>
                  </Link>
                ))}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="pt-6 mt-4 border-t border-slate-100"
                >
                  <Link href="/contact">
                    <Button className="btn-primary-gradient w-full rounded-xl py-6 gap-2">
                      Start Your Project
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
