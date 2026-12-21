/** Site-wide positioning — software delivery first, SEO pages secondary. */

export const CORE_SPECIALTY =
  "ERPNext implementation and custom business software for companies in Pakistan.";

export const CORE_SPECIALTY_SHORT = "ERPNext · Business systems · Custom software";

export const PRIMARY_OFFERS = [
  {
    id: "erp",
    title: "ERP & operations software",
    headline: "Run inventory, finance, HR, and production on one system",
    description:
      "We implement ERPNext end to end — discovery, configuration, data migration, training, and support for Pakistani businesses.",
    href: "/erp-software-pakistan",
    contactService: "erp-implementation",
    cta: "Discuss ERP project",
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
  custom: "web-app-development",
  web: "web-app-development",
  ai: "ai-solutions",
  consultation: "consultation",
  audit: "consultation",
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