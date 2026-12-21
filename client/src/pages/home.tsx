import SEOHead from "@/components/seo-head";
import EnterpriseHero from "@/components/homepage/enterprise/enterprise-hero";
import EnterprisePrimaryOffers from "@/components/homepage/enterprise/enterprise-primary-offers";
import EnterpriseTrust from "@/components/homepage/enterprise/enterprise-trust";
import EnterpriseSolutions from "@/components/homepage/enterprise/enterprise-solutions";
import EnterpriseIndustries from "@/components/homepage/enterprise/enterprise-industries";
import EnterpriseWhy from "@/components/homepage/enterprise/enterprise-why";
import EnterpriseWork from "@/components/homepage/enterprise/enterprise-work";
import EnterpriseProcess from "@/components/homepage/enterprise/enterprise-process";
import EnterpriseEngagementPath from "@/components/homepage/enterprise/enterprise-engagement-path";
import EnterpriseCta from "@/components/homepage/enterprise/enterprise-cta";
import { organizationJsonLd, webSiteJsonLd, localBusinessJsonLd } from "@/lib/seo";

export default function Home() {
  return (
    <>
      <SEOHead
        title="Technology That Moves Your Business Forward | CodeVente Pakistan"
        description="Digitalize your business in Pakistan — ERP, custom software, AI automation and web & mobile from Karachi. Free consultation to find the right platform and fit."
        keywords="software development Pakistan, ERPNext implementation Pakistan, ERP software in pakistan, custom software Karachi, business management systems"
        canonicalPath="/"
        jsonLd={[organizationJsonLd(), webSiteJsonLd(), localBusinessJsonLd()]}
      />

      <EnterpriseHero />
      <EnterpriseTrust />
      <EnterpriseSolutions />
      <EnterpriseIndustries />
      <EnterpriseWhy />
      <EnterpriseWork />
      <EnterpriseProcess />
      <EnterprisePrimaryOffers />
      <EnterpriseEngagementPath />
      <EnterpriseCta />
    </>
  );
}