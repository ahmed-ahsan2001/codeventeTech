/** Site-wide positioning — software delivery first, SEO pages secondary. */

export const CORE_SPECIALTY =
  "We help Pakistani companies digitalize — moving off spreadsheets and siloed tools onto the right business platform, then implementing, training, and supporting your team.";

export const CORE_SPECIALTY_SHORT = "Digitalize your business · ERP & software";

export const PRIMARY_OFFERS = [
  {
    id: "erp",
    title: "Business digitalization & ERP",
    headline: "Run stock, money, people, and operations on one system",
    description:
      "You do not need to pick a product on day one. We map how you work today, recommend the right ERP or platform, and can blend packaged software with custom pieces — then handle configuration, data migration, go-live, and support.",
    href: "/erp-software-pakistan",
    contactService: "erp-implementation",
    cta: "Discuss digitalization",
    highlight: true,
  },
  {
    id: "custom",
    title: "Custom business applications",
    headline: "Software built around how your team actually works",
    description:
      "Portals, internal tools, integrations, and product builds — designed, shipped, and maintained by our engineering team in Karachi.",
    href: "/services/web-development",
    contactService: "web-app-development",
    cta: "Discuss custom build",
    highlight: true,
  },
] as const;

export const SECONDARY_OFFERS = [
  {
    title: "AI & automation",
    href: "/services/ai-solutions",
    contactService: "ai-solutions",
  },
  {
    title: "Web & mobile products",
    href: "/services/mobile-app-development",
    contactService: "web-app-development",
  },
] as const;

const SERVICE_QUERY_MAP: Record<string, string> = {
  erp: "erp-implementation",
  "erp-implementation": "erp-implementation",
  erpnext: "erp-implementation",
  odoo: "erp-implementation",
  custom: "web-app-development",
  web: "web-app-development",
  ai: "ai-solutions",
  consultation: "consultation",
  audit: "consultation",
  shopify: "shopify-development",
  "shopify-development": "shopify-development",
};

/** Deep-link to contact with service pre-selected (contact page reads `?service=`). */
export function contactHref(serviceKey?: string): string {
  if (!serviceKey) return "/contact";
  const value = SERVICE_QUERY_MAP[serviceKey] ?? serviceKey;
  return `/contact?service=${encodeURIComponent(value)}`;
}

export function parseContactServiceFromSearch(search: string): string | undefined {
  const params = new URLSearchParams(search.startsWith("?") ? search : `?${search}`);
  const raw = params.get("service")?.trim();
  if (!raw) return undefined;
  return SERVICE_QUERY_MAP[raw] ?? raw;
}