import { Link } from "wouter";
import { ArrowRight, Instagram, Linkedin, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { COMPANY_INFO } from "@/lib/constants";
import { cvContainer } from "@/lib/enterprise-design";
import logo from "@/assets/codevente-logo.png";

const socials = [
  { key: "linkedin" as const, Icon: Linkedin, label: "LinkedIn" },
  { key: "github" as const, Icon: Github, label: "GitHub" },
  { key: "instagram" as const, Icon: Instagram, label: "Instagram" },
];

const solutionLinks = [
  { href: "/shopify-development-company", label: "Shopify stores" },
  { href: "/erp-software-pakistan", label: "ERP & Business Management" },
  { href: "/services/web-development", label: "Custom Software" },
  { href: "/services/ai-solutions", label: "AI Automation" },
  { href: "/services/mobile-app-development", label: "Web & Mobile Development" },
  { href: "/digital-marketing-pakistan", label: "Digital Marketing" },
];

const companyLinks = [
  { href: "/about", label: "About Us" },
  { href: "/portfolio", label: "Our Work" },
  { href: "/blog", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  const activeSocials = socials.filter(({ key }) => COMPANY_INFO.social[key]);
  const year = new Date().getFullYear();

  return (
    <footer className="bg-cv-navy text-white border-t border-white/10">
      <div className={`${cvContainer} py-14 md:py-16`}>
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-10 mb-12">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 flex-1">
            <div className="sm:col-span-2 lg:col-span-1">
              <Link href="/">
                <div className="flex items-center gap-2.5 mb-4">
                  <img src={logo} alt="CodeVente" className="w-9 h-9 rounded-lg object-cover" />
                  <span className="text-lg font-bold">
                    Code<span className="text-cv-blue">Vente</span>
                  </span>
                </div>
              </Link>
              <p className="text-sm text-white/65 leading-relaxed max-w-xs mb-5">
                Business digitalization, ERP, and custom software from Karachi — systems your team can run day to
                day.
              </p>
              {activeSocials.length > 0 && (
                <div className="flex gap-2">
                  {activeSocials.map(({ key, Icon, label }) => (
                    <a
                      key={key}
                      href={COMPANY_INFO.social[key]}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="w-9 h-9 rounded-lg border border-white/15 flex items-center justify-center text-white/70 hover:text-white hover:border-cv-blue transition-colors"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-white/90 mb-4">Solutions</h3>
              <ul className="space-y-2.5">
                {solutionLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>
                      <span className="text-sm text-white/65 hover:text-cv-blue transition-colors cursor-pointer">
                        {link.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-white/90 mb-4">Company</h3>
              <ul className="space-y-2.5">
                {companyLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>
                      <span className="text-sm text-white/65 hover:text-cv-blue transition-colors cursor-pointer">
                        {link.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-white/90 mb-4">Get in touch</h3>
              <ul className="space-y-2 text-sm text-white/65">
                <li>
                  {COMPANY_INFO.address.city}, {COMPANY_INFO.address.country}
                </li>
                <li>
                  <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-cv-blue transition-colors">
                    {COMPANY_INFO.email}
                  </a>
                </li>
                <li>
                  <a href={`tel:${COMPANY_INFO.phone.replace(/\s/g, "")}`} className="hover:text-cv-blue transition-colors">
                    {COMPANY_INFO.phone}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <Link href="/contact" className="shrink-0">
            <Button className="rounded-lg bg-cv-blue hover:bg-[#1d5ae8] gap-2 font-semibold w-full lg:w-auto">
              Book a Consultation
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between gap-4 text-xs text-white/50">
          <p>
            © {year} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/privacy-policy">
              <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
            </Link>
            <Link href="/terms-of-service">
              <span className="hover:text-white transition-colors cursor-pointer">Terms &amp; Conditions</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}