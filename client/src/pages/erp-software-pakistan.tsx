import SEOHead from "@/components/seo-head";
import ErpHubLanding from "@/components/sections/erp-hub-landing";
import ErpHubPageSections from "@/components/sections/erp-hub-page-sections";
import ErpHubSeoIntro from "@/components/sections/erp-hub-seo-intro";
import {
  ERP_HUB_CANONICAL_PATH,
  ERP_HUB_KEYWORDS,
  ERP_HUB_OG_IMAGE,
  ERP_HUB_OG_TITLE,
  ERP_HUB_PAGE_DESCRIPTION,
  ERP_HUB_PAGE_TITLE,
  erpHubAllJsonLd,
} from "@/lib/erp-hub-seo";

export default function ErpSoftwarePakistan() {
  return (
    <>
      <SEOHead
        title={ERP_HUB_PAGE_TITLE}
        description={ERP_HUB_PAGE_DESCRIPTION}
        keywords={ERP_HUB_KEYWORDS}
        ogTitle={ERP_HUB_OG_TITLE}
        ogDescription={ERP_HUB_PAGE_DESCRIPTION}
        ogImage={ERP_HUB_OG_IMAGE}
        canonicalPath={ERP_HUB_CANONICAL_PATH}
        jsonLd={erpHubAllJsonLd()}
      />

      <div className="pt-[72px] md:pt-[80px]">
        <ErpHubLanding />
        <ErpHubSeoIntro />
        <ErpHubPageSections />
      </div>
    </>
  );
}