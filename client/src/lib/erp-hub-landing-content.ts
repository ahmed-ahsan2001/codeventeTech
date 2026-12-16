/** Mockup-aligned content for /erp-software-pakistan landing */

export const ERP_HUB_CONTACT_HREF = "/contact" as const;

/** High-res PNGs in /public/erp-hub — copy from codevente_website_assets (see erp-hub/README.md) */
export const ERP_HUB_ASSETS = {
  heroHeader: "/erp-hub/hero-header.png",
  compare: [
    "/erp-hub/erpnext-card.png",
    "/erp-hub/odoo-card.png",
    "/erp-hub/tally-card.png",
  ],
  industry: [
    "/erp-hub/trading-distribution-card.png",
    "/erp-hub/manufacturing-card.png",
    "/erp-hub/retail-ecommerce-card.png",
    "/erp-hub/services-card.png",
  ],
} as const;

export const ERP_HUB_MODULE_PILLS = [
  { label: "Accounting", href: "#modules" },
  { label: "Inventory", href: "#modules" },
  { label: "Sales & CRM", href: "#modules" },
  { label: "HR & Payroll", href: "#modules" },
] as const;

export const ERP_HUB_COMPARE = [
  {
    id: "erpnext",
    brand: "ERPNext",
    tagline: "Flexible. Powerful. Open Source.",
    description:
      "Full accounting, inventory, HR, and manufacturing in one system. We implement and support ERPNext for Pakistani SMEs.",
    href: ERP_HUB_CONTACT_HREF,
    cta: "Explore ERPNext",
    cardClass: "bg-sky-50/90 border-sky-200/80",
    buttonClass: "border-teal-400 text-teal-800 hover:bg-teal-50",
    brandClass: "text-emerald-700",
  },
  {
    id: "odoo",
    brand: "Odoo",
    tagline: "Simple. Scalable. Versatile.",
    description:
      "Modular ERP with a large app store. Strong when you have budget for Enterprise licensing and a trusted Odoo partner.",
    href: ERP_HUB_CONTACT_HREF,
    cta: "Explore Odoo",
    cardClass: "bg-violet-50/90 border-violet-200/80",
    buttonClass: "border-violet-400 text-violet-900 hover:bg-violet-50",
    brandClass: "text-violet-700",
  },
  {
    id: "tally",
    brand: "Tally",
    tagline: "Trusted. Established. Efficient.",
    description:
      "Finance-led teams across Pakistan rely on Tally for accounting. We help you migrate to full operations ERP when you outgrow it.",
    href: ERP_HUB_CONTACT_HREF,
    cta: "Explore Tally",
    cardClass: "bg-amber-50/90 border-amber-200/80",
    buttonClass: "border-amber-500 text-amber-950 hover:bg-amber-100",
    brandClass: "text-amber-900",
  },
] as const;

export const ERP_HUB_INDUSTRY_ROWS = [
  {
    title: "Trading & Distribution",
    description: "Multi-warehouse stock, purchasing, and finance for importers and distributors.",
    href: ERP_HUB_CONTACT_HREF,
  },
  {
    title: "Manufacturing",
    description: "BOMs, work orders, and shop-floor workflows tied to accounts.",
    href: ERP_HUB_CONTACT_HREF,
  },
  {
    title: "Retail & eCommerce",
    description: "Inventory, pricing, and sales reporting across stores and channels.",
    href: ERP_HUB_CONTACT_HREF,
  },
  {
    title: "Services",
    description: "Projects, CRM, HR, and billing without enterprise ERP overhead.",
    href: ERP_HUB_CONTACT_HREF,
  },
] as const;