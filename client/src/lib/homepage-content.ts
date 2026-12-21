/** Design assets: /public/homepage/ */
export const HOMEPAGE_ASSETS = {
  heroDevices: "/homepage/hero-erp-dashboard-laptop-phone.png",
  heroAiChip: "/homepage/hero-ai-chip-icon.png",
  heroCode: "/homepage/hero-code-icon.png",
  serviceErp: "/homepage/service-erp-business-automation.png",
  serviceAi: "/homepage/service-ai-custom-software.png",
  serviceWebMobile: "/homepage/service-web-mobile-development.png",
  portfolioErp: "/homepage/portfolio-erp-dashboard.png",
  portfolioMobile: "/homepage/portfolio-mobile-apps.png",
  portfolioEcommerce: "/homepage/portfolio-ecommerce-store.png",
  processDiscover: "/homepage/process-discover-icon.png",
  processPlan: "/homepage/process-plan-icon.png",
  processBuild: "/homepage/process-build-icon.png",
  processSupport: "/homepage/process-support-icon.png",
  whyIslamabad: "/homepage/why-codevente-islamabad-panorama.png",
  ctaPaperPlane: "/homepage/cta-paper-plane-icon.png",
  footerLogo: "/homepage/footer-codevente-logo-tagline.png",
} as const;

export const HOMEPAGE_TRUST_ITEMS = [
  {
    label: "ERPNext",
    icon: "/homepage/trust/erpnext.svg",
    iconAlt: "ERPNext logo",
  },
  {
    label: "Odoo",
    icon: "/homepage/trust/odoo.svg",
    iconAlt: "Odoo logo",
  },
  {
    label: "AI",
    icon: HOMEPAGE_ASSETS.heroAiChip,
    iconAlt: "AI technology icon",
  },
  {
    label: "Web",
    icon: "/homepage/trust/web.svg",
    iconAlt: "Web development icon",
  },
  {
    label: "Mobile",
    icon: "/homepage/trust/mobile.svg",
    iconAlt: "Mobile development icon",
  },
] as const;

export const HOMEPAGE_SERVICES = [
  {
    title: "ERP & Business Automation",
    description:
      "Streamline operations with ERP implementation, accounting, inventory, and automation tailored to your workflows.",
    image: HOMEPAGE_ASSETS.serviceErp,
    href: "/erp-software-pakistan",
    imageAlt: "ERP and business automation — laptop dashboard illustration",
  },
  {
    title: "AI & Custom Software",
    description:
      "Leverage AI and custom software to solve complex problems, automate processes, and gain a competitive edge.",
    image: HOMEPAGE_ASSETS.serviceAi,
    href: "/services/ai-solutions",
    imageAlt: "AI and custom software — 3D AI chip illustration",
  },
  {
    title: "Web & Mobile Development",
    description:
      "Build responsive web applications and intuitive mobile apps with modern technologies for engaging user experiences.",
    image: HOMEPAGE_ASSETS.serviceWebMobile,
    href: "/services/web-development",
    imageAlt: "Web and mobile development — devices illustration",
  },
] as const;

export const HOMEPAGE_PORTFOLIO = [
  {
    title: "ERP dashboards",
    image: HOMEPAGE_ASSETS.portfolioErp,
    href: "/erpnext-implementation",
    alt: "ERP dashboard on desktop with plant — portfolio preview",
  },
  {
    title: "Mobile applications",
    image: HOMEPAGE_ASSETS.portfolioMobile,
    href: "/portfolio",
    alt: "Collection of mobile app screens — portfolio preview",
  },
  {
    title: "E-commerce stores",
    image: HOMEPAGE_ASSETS.portfolioEcommerce,
    href: "/portfolio/fiabila-shopify-store",
    alt: "E-commerce storefront mockup — portfolio preview",
  },
] as const;

export const HOMEPAGE_PROCESS = [
  {
    title: "Discover",
    subtitle: "Understand your goals.",
    icon: HOMEPAGE_ASSETS.processDiscover,
  },
  {
    title: "Plan",
    subtitle: "Design the right solution.",
    icon: HOMEPAGE_ASSETS.processPlan,
  },
  {
    title: "Build",
    subtitle: "Develop with precision.",
    icon: HOMEPAGE_ASSETS.processBuild,
  },
  {
    title: "Support",
    subtitle: "Grow with ongoing support.",
    icon: HOMEPAGE_ASSETS.processSupport,
  },
] as const;

export const HOMEPAGE_WHY_POINTS = [
  "Expert team",
  "Local support",
  "Flexible solutions",
  "On-time delivery",
] as const;