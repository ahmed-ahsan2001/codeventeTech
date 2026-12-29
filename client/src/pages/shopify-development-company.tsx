import { useEffect, useState, type ReactNode } from "react";
import { Link } from "wouter";
import {
  Check,
  CreditCard,
  LayoutGrid,
  Palette,
  Smartphone,
  Target,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import SEOHead from "@/components/seo-head";
import { contactHref } from "@/lib/company-positioning";
import { getCaseStudyPath, getProjectBySlug } from "@/lib/portfolio";
import { SERVICE_DETAILS } from "@/lib/content";
import {
  SHOPIFY_CANONICAL_PATH,
  SHOPIFY_FAQS,
  SHOPIFY_KEYWORDS,
  SHOPIFY_OG_TITLE,
  SHOPIFY_PAGE_DESCRIPTION,
  SHOPIFY_PAGE_TITLE,
  shopifyAllJsonLd,
} from "@/lib/shopify-seo";

const shopify = SERVICE_DETAILS["shopify-development"];
const fiabila = getProjectBySlug("fiabila-shopify-store");
const auditHref = contactHref("shopify-development");
const CTA = "Yes! I want a high-converting store";

const ticker = [
  "Free store audit",
  "Professional Shopify store",
  "Pakistani brands",
  "PKR checkout",
  "Catalog & collections",
  "Mobile-first layout",
  "Launch handover",
];

const deliverables: { title: string; text: string; Icon: LucideIcon }[] = [
  {
    title: "Professional store design",
    text: "A clean Shopify layout built around your niche, products, and offer — so the store does not look unfinished.",
    Icon: LayoutGrid,
  },
  {
    title: "Speed-friendly structure",
    text: "We keep the design clean and light so the store feels smooth and does not lose people to a messy layout.",
    Icon: Zap,
  },
  {
    title: "Conversion-focused layout",
    text: "Trust, product value, offer, and checkout sit in order so visitors know what to do next.",
    Icon: Target,
  },
  {
    title: "Mobile-first optimization",
    text: "Most buyers judge the store on a phone. The layout is designed for that first.",
    Icon: Smartphone,
  },
  {
    title: "Branding touch",
    text: "Colors, type, logo, and banners are set so the store feels like your brand, not a default theme.",
    Icon: Palette,
  },
  {
    title: "Payment & shipping setup",
    text: "PKR pricing, shipping zones, free-shipping rules, and COD where Shopify supports your setup.",
    Icon: CreditCard,
  },
];

const bonuses = [
  ["Included 01", "Catalog & collections", "Products, variants, and filters so the range is shoppable on day one."],
  ["Included 02", "Cart, search & wishlist", "The shopping tools people expect, wired into the theme."],
  ["Included 03", "Trust & promo blocks", "Shipping thresholds and banners that make a new store feel safe to buy from."],
  ["Included 04", "Team handover", "A walkthrough so your team can add products and edit sections after launch."],
];

const ours = [
  "Catalog, collections, and filters planned with you",
  "Branded Online Store 2.0 sections",
  "PKR checkout, shipping, and promo rules",
  "Mobile layout checked before handover",
  "Training so your team can run the store",
  "Same company if you later need ERP or custom software",
];

const theirs = [
  "A default theme with colors swapped",
  "Checkout and shipping left on defaults",
  "No merchandising plan for the catalog",
  "Looks fine on desktop, cramped on a phone",
  "Support ends when the files are sent",
  "You still have to figure out apps and pages",
];

export default function ShopifyDevelopmentCompany() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [popup, setPopup] = useState(false);

  useEffect(() => {
    const seen = sessionStorage.getItem("cv-shopify-popup");
    if (seen) return;
    const show = () => {
      setPopup(true);
      sessionStorage.setItem("cv-shopify-popup", "1");
    };
    const onLeave = (event: MouseEvent) => {
      if (event.clientY <= 8) show();
    };
    const timer = window.setTimeout(show, 28000);
    document.addEventListener("mouseout", onLeave);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("mouseout", onLeave);
    };
  }, []);

  return (
    <>
      <SEOHead
        title={SHOPIFY_PAGE_TITLE}
        description={SHOPIFY_PAGE_DESCRIPTION}
        keywords={SHOPIFY_KEYWORDS}
        ogTitle={SHOPIFY_OG_TITLE}
        ogDescription={SHOPIFY_PAGE_DESCRIPTION}
        canonicalPath={SHOPIFY_CANONICAL_PATH}
        jsonLd={shopifyAllJsonLd()}
      />
      <style>{`
        @keyframes cvTicker { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes cvShine { 0% { left: -80px; } 60%, 100% { left: 120%; } }
        @keyframes cvPulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: .45; transform: scale(.85); } }
      `}</style>

      <div className="bg-black pt-16 text-white font-sans pb-28 lg:pt-[4.25rem]">
        <div className="overflow-hidden border-b border-[#ffb000]/50 bg-black py-2">
          <div className="flex w-max animate-[cvTicker_24s_linear_infinite] hover:[animation-play-state:paused]">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex items-center">
                {ticker.map((item) => (
                  <span key={`${copy}-${item}`} className="inline-flex items-center px-3 text-[12px] sm:text-sm font-extrabold uppercase tracking-wide">
                    <span className="mr-3 rounded-md bg-[#ffb000] px-2 py-0.5 text-[11px] text-black">Live</span>
                    {item}
                    <span className="px-3 text-[#ffb000]">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section className="px-4 pb-16 pt-8 text-center">
          <div className="mx-auto flex w-max max-w-full flex-wrap items-center justify-center gap-3 rounded-full border border-[#ffb000]/45 bg-gradient-to-r from-[#050505] via-[#14100A] to-[#2A1D06] px-4 py-2.5 shadow-[0_12px_34px_rgba(255,176,0,0.18)]">
            <span className="inline-flex items-center gap-2 text-sm font-black uppercase">
              <span className="h-2.5 w-2.5 animate-[cvPulse_1.5s_infinite] rounded-full bg-[#ffb000]" />
              Free audit
            </span>
            <span className="rounded-lg bg-[#ffb000] px-2.5 py-1.5 text-xs font-black text-black">Shopify</span>
            <span className="text-sm font-black">Karachi · Pakistan</span>
            <span className="text-xs font-black uppercase text-[#FFCF5A]">Store scoped before you pay</span>
          </div>

          <h1 className="mx-auto mt-6 max-w-3xl text-[2rem] font-black leading-[1.12] tracking-tight sm:text-5xl">
            <span className="block">Get a professional Shopify store</span>
            <span className="block bg-gradient-to-r from-[#FFD76A] via-[#FFB000] to-[#F59E00] bg-clip-text text-transparent">
              built for your business
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base font-medium leading-relaxed text-[#D6D6D6]">
            {shopify.hero} Designed, catalogued, and ready for PKR checkout. No theme tinkering on your side.
          </p>

          <div className="mx-auto mt-7 max-w-[840px]">
            <div className="rounded-t-[22px] bg-gradient-to-br from-[#FFC21F] via-[#FFB000] to-[#F59E00] px-4 py-3 text-sm font-black text-black">
              See a live store — this is the kind of layout you get
            </div>
            {fiabila && (
              <Link href={getCaseStudyPath(fiabila.slug)} className="block overflow-hidden rounded-b-[22px] border border-t-0 border-[#ffb000]/25 shadow-[0_28px_80px_rgba(0,0,0,0.45),0_0_70px_rgba(255,176,0,0.16)]">
                <img src={fiabila.image} alt="Fiabila Shopify store homepage" className="w-full h-auto" />
              </Link>
            )}
          </div>

          <div className="mt-8">
            <GoldButton />
          </div>
        </section>

        <Section
          badge="Real results · real stores"
          title={<>Real store results you can see <span className="text-[#FFB000]">before you book</span></>}
          text="Your store is the first thing people judge before they buy. We build it to look clean, trustworthy, and ready for traffic."
        >
          <ul className="mx-auto mb-8 grid max-w-3xl gap-3 text-left sm:grid-cols-3">
            {["Live Shopify screenshots", "Trust and conversion layout", "Clean mobile-first pages"].map((item) => (
              <li key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-[#D6D6D6]">
                {item}
              </li>
            ))}
          </ul>
          {fiabila && (
            <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-3">
              {(fiabila.gallery ?? [fiabila.image]).map((src) => (
                <div key={src} className="overflow-hidden rounded-2xl border border-[#ffb000]/25 bg-[#101010]">
                  <img src={src} alt="Fiabila Shopify screenshot" className="h-64 w-full object-cover object-top" loading="lazy" />
                </div>
              ))}
            </div>
          )}
          <CtaBlock />
        </Section>

        <Section
          badge="What you get"
          title={<>Everything you need to launch <span className="text-[#FFB000]">your Shopify store</span></>}
          text="We do not stop at a basic theme. These are the pieces that make the store look professional, build trust, and be ready for traffic."
        >
          <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {deliverables.map(({ title, text, Icon }) => (
              <DeliverableCard key={title} title={title} text={text} Icon={Icon} />
            ))}
          </div>
          <CtaBlock />
        </Section>

        <Section
          badge="Included with the build"
          title={<>Claim the store setup and get the <span className="text-[#FFB000]">launch pieces with it</span></>}
          text="The store is not a pretty homepage and a blank admin. These stay in a normal CodeVente Shopify build."
        >
          <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2">
            {bonuses.map(([tag, title, text]) => (
              <article
                key={title}
                className="rounded-[21px] border border-white/10 bg-[radial-gradient(circle_at_top_right,rgba(255,176,0,0.18),transparent_42%),linear-gradient(180deg,rgba(255,255,255,0.07),rgba(255,255,255,0.03))] p-6 text-left"
              >
                <span className="mb-4 inline-flex rounded-full bg-[#FFB000] px-3 py-1.5 text-[10px] font-black uppercase tracking-wide text-black">
                  {tag}
                </span>
                <h3 className="mb-2 text-lg font-extrabold">{title}</h3>
                <p className="text-sm leading-relaxed text-[#D6D6D6]">{text}</p>
              </article>
            ))}
          </div>
          <CtaBlock />
        </Section>

        <Section
          badge="Real store designs"
          title={<>Our <span className="text-[#FFB000]">projects</span></>}
          text="A live Shopify store we designed with a clean layout, brand visuals, and a path to checkout."
        >
          {fiabila && (
            <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2">
              <a href={fiabila.link} target="_blank" rel="noopener noreferrer" className="overflow-hidden rounded-[22px] border border-white/10 bg-[#101010] text-left">
                <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3 text-xs text-white/70">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  <span className="ml-2">fiabila.com.pk</span>
                </div>
                <img src={fiabila.image} alt="Fiabila desktop store" className="h-72 w-full object-cover object-top" />
                <p className="px-4 py-3 text-sm font-bold text-[#FFB000]">View store ↗</p>
              </a>
              <Link href={getCaseStudyPath(fiabila.slug)} className="overflow-hidden rounded-[22px] border border-white/10 bg-[#101010] text-left">
                <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3 text-xs text-white/70">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  <span className="ml-2">Case study</span>
                </div>
                <img src={fiabila.secondaryImage ?? fiabila.image} alt="Fiabila shop page" className="h-72 w-full object-cover object-top" />
                <p className="px-4 py-3 text-sm font-bold text-[#FFB000]">View case study ↗</p>
              </Link>
            </div>
          )}
          <CtaBlock />
        </Section>

        <Section
          badge="Real client proof"
          title={<>Hear what the <span className="text-[#FFB000]">store looks like live</span></>}
          text="Fiabila is a Karachi skincare brand. We shipped collections, filters, wishlist, and PKR checkout — not a mockup."
        >
          {fiabila && (
            <div className="mx-auto grid max-w-3xl gap-4">
              <article className="rounded-[20px] border border-[#ffb000]/30 bg-white/5 p-5 text-left">
                <p className="mb-2 text-[#FFB000]">★★★★★</p>
                <h3 className="text-lg font-extrabold">{fiabila.client} · store walkthrough</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#D6D6D6]">{fiabila.overview}</p>
              </article>
            </div>
          )}
          <CtaBlock />
        </Section>

        <section className="bg-[radial-gradient(circle_at_top,rgba(255,176,0,0.11),transparent_34%),#000] px-4 py-16 text-center">
          <Badge>Smarter choice</Badge>
          <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-black leading-tight tracking-tight sm:text-4xl">
            A better store setup compared to <span className="text-[#FFB000]">basic designers</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm font-medium text-[#D6D6D6]">
            Most designers only make the store look good. We build the setup, checkout, and launch structure you actually need.
          </p>
          <div className="mx-auto mt-8 grid max-w-5xl gap-4 text-left md:grid-cols-2">
            <div className="relative overflow-hidden rounded-3xl border border-[#ffb000]/50 bg-[#0c0c0c] p-6 shadow-[0_30px_84px_rgba(0,0,0,0.5)]">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[#FFB000]">Recommended</p>
              <h3 className="mt-2 text-2xl font-black text-[#FFB000]">CodeVente</h3>
              <ul className="mt-4 space-y-2">
                {ours.map((line) => (
                  <li key={line} className="flex gap-2 rounded-xl border border-[#ffb000]/15 bg-[#ffb000]/5 px-3 py-2 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FFB000]" />
                    {line}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-white/50">Common option</p>
              <h3 className="mt-2 text-2xl font-black">Theme-only</h3>
              <ul className="mt-4 space-y-2">
                {theirs.map((line) => (
                  <li key={line} className="flex gap-2 rounded-xl border border-white/10 px-3 py-2 text-sm text-[#CFCFCF]">
                    <X className="mt-0.5 h-4 w-4 shrink-0" />
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <CtaBlock />
        </section>

        <Section
          badge="How the build runs"
          title={<>From a blank theme to a store <span className="text-[#FFB000]">your team can run</span></>}
          text="Instead of weeks stuck in theme settings, we plan the catalog, build the storefront, and hand it over."
        >
          <ol className="mx-auto grid max-w-3xl gap-4 text-left">
            {shopify.workflow.map((step) => (
              <li key={step.step} className="grid grid-cols-[72px_1fr] gap-4 rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/[0.03] p-5">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFB000] text-sm font-black text-black">
                  {step.step}
                </span>
                <div>
                  <h3 className="text-lg font-black">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#CFCFCF]">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
          <CtaBlock />
        </Section>

        <section className="bg-[radial-gradient(circle_at_20%_15%,rgba(255,176,0,0.1),transparent_30%),#000] px-4 py-16 text-center">
          <Badge>Before you decide</Badge>
          <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-black leading-tight sm:text-4xl">
            Common questions before the store is built
          </h2>
          <div className="mx-auto mt-8 max-w-3xl space-y-3 text-left">
            {SHOPIFY_FAQS.map((faq, i) => {
              const open = openFaq === i;
              return (
                <div key={faq.question} className={`overflow-hidden rounded-[20px] border ${open ? "border-[#ffb000]/40 bg-[#ffb000]/5" : "border-white/15 bg-white/5"}`}>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : i)}
                  >
                    {faq.question}
                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-lg ${open ? "bg-[#FFB000] text-black" : "bg-white/10"}`}>
                      {open ? "–" : "+"}
                    </span>
                  </button>
                  {open && <p className="px-5 pb-5 text-sm leading-relaxed text-[#D6D6D6]">{faq.answer}</p>}
                </div>
              );
            })}
          </div>
          <p className="mt-6 text-sm text-[#D6D6D6]">
            <Link href="/blog/shopify-development-cost-pakistan" className="font-bold text-[#FFB000] underline-offset-2 hover:underline">
              Shopify development cost in Pakistan
            </Link>
          </p>
          <CtaBlock />
        </section>

        <section className="bg-[radial-gradient(circle_at_50%_0%,rgba(255,176,0,0.14),transparent_34%),#000] px-4 py-16 text-center">
          <Badge>Final step</Badge>
          <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-black leading-tight sm:text-4xl">
            The real cost is sending traffic to a store that does not close
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#D6D6D6]">
            A professionally built store helps you launch with a catalog, a phone layout, and a checkout people can finish.
          </p>
          <div className="mx-auto mt-8 grid max-w-4xl gap-4 text-left md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 p-6">
              <h3 className="text-xl font-black">Weak store</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#CFCFCF]">
                Visitors leave early, trust stays low, and ad spend is wasted before the product gets a fair chance.
              </p>
            </div>
            <div className="rounded-3xl border border-[#ffb000]/40 bg-[#ffb000]/10 p-6">
              <h3 className="text-xl font-black text-[#FFB000]">Launch-ready store</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#D6D6D6]">
                Clean design, mobile-first layout, trust elements, a shoppable catalog, and a structure built for selling.
              </p>
            </div>
          </div>
          <CtaBlock />
        </section>
      </div>

      {popup && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/75 p-5" role="dialog" aria-modal="true">
          <div className="relative w-full max-w-md rounded-[20px] border border-[#ffb000]/50 bg-[#0A0A0A] px-7 py-8 text-center shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
            <button type="button" className="absolute right-4 top-3 text-2xl text-[#8a8a8a]" onClick={() => setPopup(false)} aria-label="Close">
              ×
            </button>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#ffb000]/50 bg-[#ffb000]/10 px-3 py-1.5 text-xs font-black tracking-[0.14em] text-[#FFB000]">
              <span className="h-2 w-2 rounded-full bg-[#FFB000]" />
              WAIT — BEFORE YOU GO
            </p>
            <h3 className="text-2xl font-black">Don’t leave the store half-built</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#D6D6D6]">
              Get a free audit of your catalog and what the Shopify store needs before you spend on a theme-only design.
            </p>
            <div className="mt-5">
              <GoldButton />
            </div>
            <button type="button" className="mt-4 text-xs font-semibold text-[#8a8a8a] underline" onClick={() => setPopup(false)}>
              No thanks, I’ll sort the theme later
            </button>
          </div>
        </div>
      )}
    </>
  );
}

function DeliverableCard({ title, text, Icon }: { title: string; text: string; Icon: LucideIcon }) {
  return (
    <article className="min-h-[205px] rounded-[21px] border border-white/[0.14] bg-[radial-gradient(circle_at_top_right,rgba(255,176,0,0.12),transparent_48%),linear-gradient(180deg,rgba(255,255,255,0.075),rgba(255,255,255,0.03))] p-6 text-left shadow-[0_18px_46px_rgba(0,0,0,0.36),inset_0_1px_0_rgba(255,255,255,0.08)] transition-transform hover:-translate-y-1 hover:border-[#ffb000]/35">
      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-[14px] bg-gradient-to-br from-[#FFC21F] via-[#FFB000] to-[#F59E00] text-[#050505] shadow-[0_8px_22px_rgba(255,176,0,0.28)]">
        <Icon className="h-5 w-5" strokeWidth={2.25} aria-hidden />
      </div>
      <h3 className="mb-2 text-lg font-extrabold tracking-tight text-white">{title}</h3>
      <p className="text-[13px] leading-[1.48] text-[#D6D6D6]">{text}</p>
    </article>
  );
}

function Badge({ children }: { children: string }) {
  return (
    <p className="inline-flex rounded-full border border-[#ffb000]/40 bg-[#ffb000]/10 px-3.5 py-2 text-[11px] font-black uppercase tracking-[0.16em] text-[#FFB000]">
      {children}
    </p>
  );
}

function Section({
  badge,
  title,
  text,
  children,
}: {
  badge: string;
  title: ReactNode;
  text: string;
  children: ReactNode;
}) {
  return (
    <section className="bg-black px-4 py-14 text-center">
      <Badge>{badge}</Badge>
      <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-black leading-tight tracking-tight sm:text-[42px] sm:leading-[1.12]">
        {title}
      </h2>
      <p className="mx-auto mt-3 max-w-2xl text-[15px] font-medium leading-relaxed text-[#D6D6D6]">{text}</p>
      <div className="mt-8">{children}</div>
    </section>
  );
}

function GoldButton() {
  return (
    <Link href={auditHref}>
      <span className="relative mx-auto flex min-h-[62px] w-full max-w-[540px] items-center justify-center gap-3 overflow-hidden rounded-full bg-gradient-to-br from-[#FFC21F] via-[#FFB000] to-[#F59E00] px-5 text-sm font-black uppercase tracking-wide text-[#050505] shadow-[0_0_0_6px_rgba(255,176,0,0.12),0_18px_44px_rgba(255,176,0,0.38)] sm:text-[15px]">
        <span className="pointer-events-none absolute inset-[3px] rounded-full border border-white/45" />
        <span className="pointer-events-none absolute top-0 h-full w-14 -skew-x-12 animate-[cvShine_3s_infinite] bg-gradient-to-r from-transparent via-white/50 to-transparent" />
        <span className="relative">{CTA}</span>
        <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#050505] text-lg text-[#FFB000]">→</span>
      </span>
    </Link>
  );
}

function CtaBlock() {
  return (
    <div className="mt-8">
      <GoldButton />
    </div>
  );
}
