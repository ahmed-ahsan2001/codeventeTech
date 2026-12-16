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

/** Below-fold sections (mockup: Why, Process, Services, FAQ) */
export const ERP_HUB_WHY_FEATURES = [
  {
    title: "Trusted Expertise",
    description: "Production ERPNext implementations — finance, stock, and operations tuned for Pakistani workflows.",
  },
  {
    title: "Dedicated Support",
    description: "Go-live hypercare and retainers so your team is never stuck between spreadsheets and the ERP.",
  },
  {
    title: "Scalable Solutions",
    description: "Start with accounting and inventory; add manufacturing, HR, or CRM when the business is ready.",
  },
  {
    title: "Customization",
    description: "Frappe DocTypes, approvals, print formats, and integrations built upgrade-safe on ERPNext.",
  },
  {
    title: "Transparent scoping",
    description: "Fixed-price quotes after discovery — no surprise scope creep or published rate-card guesswork.",
  },
  {
    title: "Proven Results",
    description: "Phased rollouts with UAT, migration validation, and training before you cut over live stock.",
  },
] as const;

export const ERP_HUB_PROCESS_STEPS = [
  {
    title: "Consultation",
    description: "Understand your business needs, current tools, and goals.",
  },
  {
    title: "Planning",
    description: "Process map, module shortlist, and a clear timeline with milestones.",
  },
  {
    title: "Implementation",
    description: "Configuration, customization, integrations, and data migration.",
  },
  {
    title: "Training",
    description: "Role-based sessions so finance, warehouse, and sales adopt the system.",
  },
  {
    title: "Ongoing support",
    description: "Post go-live fixes, reports, and optional retainers as you grow.",
  },
] as const;

export const ERP_HUB_SERVICE_CARDS = [
  {
    title: "ERP selection & advisory",
    description: "Compare ERPNext, Tally, and Odoo honestly — then pick a path that fits your operations.",
  },
  {
    title: "Customization & development",
    description: "Workflows, DocTypes, dashboards, and Frappe apps aligned with how your team works.",
  },
  {
    title: "Implementation & integration",
    description: "Accounting, inventory, sales, purchasing, and HR configured for multi-branch Pakistan ops.",
  },
  {
    title: "Training & support",
    description: "Hands-on training plus hypercare when you flip the switch to live transactions.",
  },
  {
    title: "Data migration",
    description: "Imports from Excel, Tally, or legacy ERP with reconciliation before cutover.",
  },
  {
    title: "Maintenance & upgrades",
    description: "Hosting, backups, version upgrades, and steady improvements after go-live.",
  },
] as const;

/** Shown in on-page FAQ accordion (full list remains in erp-hub-seo for schema) */
export const ERP_HUB_FAQ_DISPLAY = [
  {
    question: "Which ERP solution is best for my business?",
    answer:
      "It depends on scope: Tally for finance-only micro businesses, ERPNext for SMEs that need inventory and operations without per-seat fees, Odoo or SAP when budget and IT justify enterprise tools. We map your processes first, then recommend — we implement ERPNext when it is the best fit.",
  },
  {
    question: "Is ERPNext suitable for small businesses in Pakistan?",
    answer:
      "Yes. ERPNext is open source with no per-user license, so growing Pakistani SMEs can run accounting, stock, sales, and HR in one system. We phase modules so you are not overwhelmed on day one.",
  },
  {
    question: "How long does implementation take?",
    answer:
      "A focused finance-plus-inventory rollout often takes 6–12 weeks after discovery; larger manufacturing or multi-branch projects run longer. We quote milestones after the audit so you know go-live dates before build starts.",
  },
  {
    question: "Do you provide local support in Pakistan?",
    answer:
      "Yes. CodeVente is Karachi-based and delivers nationwide — remote-first with on-site workshops when your rollout needs them (Karachi, Lahore, Islamabad, and branches).",
  },
] as const;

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