import { MessageCircle } from "lucide-react";
import SEOHead from "@/components/seo-head";
import HomepageHero from "@/components/sections/homepage/homepage-hero";
import HomepageTrustBar from "@/components/sections/homepage/homepage-trust-bar";
import HomepageServices from "@/components/sections/homepage/homepage-services";
import HomepagePortfolio from "@/components/sections/homepage/homepage-portfolio";
import HomepageProcess from "@/components/sections/homepage/homepage-process";
import HomepageTrustedClients from "@/components/sections/homepage/homepage-trusted-clients";
import HomepageTestimonials from "@/components/sections/homepage/homepage-testimonials";
import HomepageFaqCta from "@/components/sections/homepage/homepage-faq-cta";
import { COMPANY_INFO } from "@/lib/constants";
import { organizationJsonLd, webSiteJsonLd, localBusinessJsonLd } from "@/lib/seo";

export default function Home() {
  const whatsappNumber = COMPANY_INFO?.whatsapp || "+923122739457";
  const whatsappMessage = encodeURIComponent("Hi! I'm interested in starting a project with CodeVente.");
  const whatsappLink = `https://wa.me/${whatsappNumber.replace("+", "")}?text=${whatsappMessage}`;

  return (
    <>
      <SEOHead
        title="Technology That Moves Your Business Forward | CodeVente Pakistan"
        description="ERP, AI, and web solutions from Karachi — ERPNext implementation, custom software, web & mobile apps. Book a free consultation."
        keywords="software development Pakistan, ERPNext implementation Pakistan, AI development Karachi, erp software in pakistan, web development company"
        canonicalPath="/"
        jsonLd={[organizationJsonLd(), webSiteJsonLd(), localBusinessJsonLd()]}
      />

      <div data-homepage className="bg-white">
        <HomepageHero />
        <HomepageTrustBar />
        <HomepageServices />
        <HomepagePortfolio />
        <HomepageProcess />
        <HomepageTrustedClients />
        <HomepageTestimonials />
        <HomepageFaqCta />
      </div>

      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full p-4 shadow-xl shadow-emerald-500/30 transition-transform hover:scale-110"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </>
  );
}