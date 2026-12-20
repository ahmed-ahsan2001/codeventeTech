import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  ArrowRight,
  GraduationCap,
  MessageCircle,
  Rocket,
  ShieldCheck,
  Building2,
  BarChart3,
  Target,
  Sparkles,
  Zap,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import SEOHead from "@/components/seo-head";
import HeroSection from "@/components/hero-section";
import ServicesOverview from "@/components/services-overview";
import TestimonialsCarousel from "@/components/testimonials-carousel";
import NewsletterSignup from "@/components/newsletter-signup";
import SectionHeader from "@/components/layout/section-header";
import CTABanner from "@/components/layout/cta-banner";
import CountUp from "@/components/animations/CountUp";
import FadeInSection from "@/components/animations/FadeInSection";
import { MarqueeLight } from "@/components/effects/Marquee";
import { TrustLogoItems } from "@/components/trust-logo-strip";
import AIExpertiseSection from "@/components/sections/ai-expertise";
import IndustriesSection from "@/components/sections/industries";
import TechnologiesSection from "@/components/sections/technologies";
import WhyCodeVenteSection from "@/components/sections/why-codevente";
import FAQSection from "@/components/sections/faq-section";
import BlogPreviewSection from "@/components/sections/blog-preview";
import { PORTFOLIO_PROJECTS, COMPANY_INFO } from "@/lib/constants";
import { getCaseStudyPath } from "@/lib/portfolio";
import { organizationJsonLd, webSiteJsonLd, localBusinessJsonLd } from "@/lib/seo";
import erpAccountsDashboard from "@/assets/erp/accounts-dashboard.png";
import erpIntegrations from "@/assets/erp/integrations.png";
import erpMigrationCloud from "@/assets/erp/migration-cloud.png";
import erpTrainingSupport from "@/assets/erp/training-support.png";

export default function Home() {
  const recentProjects = PORTFOLIO_PROJECTS.slice(0, 3);
  const featuredProject = recentProjects[0];
  const supportingProjects = recentProjects.slice(1);

  const processSteps = [
    {
      title: "Audit & Plan",
      description: "We assess your product — web, mobile, or AI — identify risks, and define a prioritized roadmap to production.",
      icon: Building2,
    },
    {
      title: "Build & Harden",
      description: "Refactor architecture, implement auth, security, CI/CD, and monitoring for core flows.",
      icon: Rocket,
    },
    {
      title: "Launch & Scale",
      description: "Final QA, performance checks, and a technical summary ready for investors and real users.",
      icon: BarChart3,
    },
  ];

  const whatsappNumber = COMPANY_INFO?.whatsapp || "+923122739457";
  const whatsappMessage = encodeURIComponent("Hi! I'm interested in starting a project with CodeVente.");
  const whatsappLink = `https://wa.me/${whatsappNumber.replace("+", "")}?text=${whatsappMessage}`;

  return (
    <>
      <SEOHead
        title="AI & Software Development Pakistan | ERPNext Partner | CodeVente"
        description="AI, web & mobile apps for startups — plus ERPNext implementation from Karachi. Compare ERP options on our ERP software in Pakistan guide. Free audit."
        keywords="software development Pakistan, AI development Karachi, ERPNext implementation Pakistan, erp software in pakistan, erp solutions pakistan"
        canonicalPath="/"
        jsonLd={[organizationJsonLd(), webSiteJsonLd(), localBusinessJsonLd()]}
      />

      <HeroSection />

      {/* Trust bar */}
      <section className="pt-6 pb-12 md:pt-8 md:pb-14 bg-white border-y border-slate-100">
        <div className="section-container">
          <SectionHeader
            eyebrow="Trusted By"
            title="Growing Brands Across Pakistan & Beyond"
            align="center"
            compact
          />
          <MarqueeLight speed="slow" className="py-2">
            <TrustLogoItems />
          </MarqueeLight>
        </div>
      </section>

      {/* Impact + work showcase */}
      <section className="relative section-padding section-dark overflow-hidden border-y border-slate-200">
        <div className="section-container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-14 xl:gap-16 items-start">
            <div>
              <FadeInSection direction="up">
                <SectionHeader
                  eyebrow="Impact"
                  title="Numbers That Speak"
                  description="Real results from startups and businesses who trusted us with their vision."
                  align="left"
                  compact
                />
              </FadeInSection>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Target, label: "Projects Delivered", value: 50, suffix: "+", color: "text-cyan-400" },
                  { icon: Sparkles, label: "Client Satisfaction", value: 95, suffix: "%", color: "text-neon-purple" },
                  { icon: TrendingUp, label: "Industries Served", value: 12, suffix: "+", color: "text-electric" },
                  { icon: Zap, label: "Avg. Speed Increase", value: 2.4, suffix: "x", color: "text-cyan-400", decimals: 1 },
                ].map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <FadeInSection key={stat.label} delay={index * 0.08} direction="up">
                      <motion.div
                        className="card-holographic p-5 sm:p-6 text-center group h-full"
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Icon className={`w-6 h-6 ${stat.color} mx-auto mb-3 group-hover:scale-110 transition-transform`} />
                        <div className="text-3xl sm:text-4xl font-bold text-slate-900 mb-1">
                          <CountUp end={stat.value} suffix={stat.suffix} decimals={stat.decimals ?? 0} duration={2.5} />
                        </div>
                        <div className="text-[10px] sm:text-xs text-slate-500 uppercase tracking-wider leading-snug">
                          {stat.label}
                        </div>
                      </motion.div>
                    </FadeInSection>
                  );
                })}
              </div>
            </div>

            <div>
              <FadeInSection direction="up">
                <SectionHeader
                  eyebrow="Our Work"
                  title="Real Products, Real Screenshots"
                  description="From ERPNext deployments to mobile apps and e-commerce — a glimpse of what we ship."
                  align="left"
                  compact
                />
              </FadeInSection>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { src: erpAccountsDashboard, alt: "ERPNext accounts dashboard", label: "ERPNext Finance" },
                  { src: erpIntegrations, alt: "ERPNext integrations", label: "Integrations" },
                  { src: erpMigrationCloud, alt: "Cloud migration", label: "Cloud & Migration" },
                  { src: erpTrainingSupport, alt: "ERP training and support", label: "Training & Support" },
                ].map((item, index) => (
                  <FadeInSection key={item.label} delay={index * 0.08} direction="up">
                    <motion.div
                      className="group relative rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm aspect-[4/3]"
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.3 }}
                    >
                      <img
                        src={item.src}
                        alt={item.alt}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/70 to-transparent p-3 pt-8">
                        <p className="text-xs font-semibold text-white">{item.label}</p>
                      </div>
                    </motion.div>
                  </FadeInSection>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ServicesOverview />

      <section className="section-padding-sm section-dark border-y border-slate-200">
        <div className="section-container relative z-10">
          <FadeInSection direction="up">
            <div className="card-holographic overflow-hidden">
              <div className="grid lg:grid-cols-2 gap-0 items-stretch">
                <div className="relative min-h-[240px] lg:min-h-full">
                  <img
                    src={erpAccountsDashboard}
                    alt="ERPNext accounts dashboard with financial reports"
                    className="absolute inset-0 w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/10 lg:to-white/0" />
                </div>
                <div className="p-8 md:p-10 flex flex-col justify-center">
                  <p className="eyebrow-light mb-2">ERPNext Services</p>
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
                    ERPNext implementation — Pakistan &amp; GCC
                  </h2>
                  <p className="text-slate-600 max-w-xl mb-6">
                    Consulting, customization, migration, and hosting for ERPNext — accounting,
                    inventory, HR, and manufacturing. Karachi HQ; remote delivery in UAE, Saudi
                    Arabia, and across the Gulf. Compare{" "}
                    <Link href="/erp-software-pakistan" className="text-electric font-medium hover:underline">
                      ERP software in Pakistan
                    </Link>{" "}
                    before you scope implementation.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Link href="/erpnext-implementation">
                      <Button className="btn-primary-gradient rounded-xl px-8 py-6 gap-2 w-fit">
                        ERPNext implementation services
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                    <Link href="/erp-software-pakistan">
                      <Button variant="outline" className="rounded-xl px-8 py-6 border-slate-200 w-fit">
                        ERP solutions Pakistan
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      <section className="section-padding-sm section-light border-b border-slate-100">
        <div className="section-container">
          <FadeInSection direction="up">
            <SectionHeader
              eyebrow="Growth & E-Commerce"
              title="Shopify, SEO & digital marketing experts"
              description="Full-funnel partners for Pakistani brands — build the store, earn organic visibility, then scale paid channels."
              align="center"
            />
            <div className="grid md:grid-cols-3 gap-5 mt-10">
              <div className="p-6 md:p-8 rounded-3xl border border-slate-200 bg-white shadow-sm flex flex-col">
                <p className="eyebrow-light mb-2">E-Commerce</p>
                <h2 className="text-lg font-bold text-slate-900 mb-2">Shopify development company</h2>
                <p className="text-slate-600 text-sm flex-1 mb-6">
                  Online Store 2.0, PKR checkout, catalogs. See{" "}
                  <Link href="/blog/shopify-development-cost-pakistan" className="text-electric font-medium hover:underline">
                    Shopify store design price in Pakistan
                  </Link>
                  .
                </p>
                <Link href="/shopify-development-company">
                  <Button className="btn-primary-gradient rounded-xl w-full gap-2">
                    Shopify pillar
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
              <div className="p-6 md:p-8 rounded-3xl border border-slate-200 bg-white shadow-sm flex flex-col">
                <p className="eyebrow-light mb-2">Organic</p>
                <h2 className="text-lg font-bold text-slate-900 mb-2">SEO services Pakistan</h2>
                <p className="text-slate-600 text-sm flex-1 mb-6">
                  Technical SEO, on-page fixes, and content aligned to real search queries — not generic backlinks.
                </p>
                <Link href="/seo-services-pakistan">
                  <Button variant="outline" className="rounded-xl w-full border-slate-200 gap-2">
                    SEO experts
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
              <div className="p-6 md:p-8 rounded-3xl border border-slate-200 bg-white shadow-sm flex flex-col">
                <p className="eyebrow-light mb-2">Paid & social</p>
                <h2 className="text-lg font-bold text-slate-900 mb-2">Digital marketing Pakistan</h2>
                <p className="text-slate-600 text-sm flex-1 mb-6">
                  Meta & Google ads, creatives, landing pages, and analytics — paired with SEO and Shopify builds.
                </p>
                <Link href="/digital-marketing-pakistan">
                  <Button variant="outline" className="rounded-xl w-full border-slate-200 gap-2">
                    Growth agency
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      <AIExpertiseSection />
      <IndustriesSection />

      {/* Process */}
      <section className="relative section-padding section-dark overflow-hidden">
        <div className="section-container relative z-10">
          <FadeInSection direction="up">
            <SectionHeader
              eyebrow="Process"
              title="A Process Built for Real Launches"
              description="Strategy without shipping is noise. We work in focused cycles — audit, harden, launch."
              dark
              align="center"
            />
          </FadeInSection>

          <div className="grid md:grid-cols-3 gap-5 mt-16 relative">
            <div className="hidden md:block absolute top-12 left-[16.67%] right-[16.67%] h-px glow-line" />

            {processSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <FadeInSection key={step.title} delay={index * 0.12} direction="up">
                  <motion.div
                    className="card-holographic p-8 h-full group relative"
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="absolute top-4 right-4 text-6xl font-bold text-slate-200 select-none">
                      0{index + 1}
                    </div>
                    <div className="relative z-10">
                      <div className="w-14 h-14 rounded-2xl bg-electric/10 border border-electric/20 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-electric/40 transition-all">
                        <Icon className="w-6 h-6 text-cyan-400" />
                      </div>
                      <p className="text-[10px] font-bold text-electric uppercase tracking-[0.2em] mb-3">
                        Step {index + 1}
                      </p>
                      <h3 className="text-xl font-semibold text-slate-900 mb-3 group-hover:text-electric transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
                    </div>
                  </motion.div>
                </FadeInSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured work */}
      <section className="section-padding section-light">
        <div className="section-container">
          <SectionHeader
            eyebrow="Portfolio"
            title="Featured Work"
            description="Recent projects where design, engineering, and growth worked together."
            align="center"
          />

          <div className="grid lg:grid-cols-12 gap-5 mt-14 items-stretch">
            <Link href={getCaseStudyPath(featuredProject.slug)} className="lg:col-span-7 block group">
              <motion.div
                className="card-light overflow-hidden h-full"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
              >
                <div className="grid md:grid-cols-2 h-full">
                  <div className="relative min-h-[220px] md:min-h-full overflow-hidden">
                    <img
                      src={featuredProject.image}
                      alt={featuredProject.title}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6 md:p-8 flex flex-col justify-between">
                    <div>
                      <span className="badge-glow mb-3">Featured Project</span>
                      <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-2 group-hover:text-electric transition-colors">
                        {featuredProject.title}
                      </h3>
                      <p className="text-slate-600 text-sm mb-3">{featuredProject.description}</p>
                      <p className="text-xs text-slate-400">{featuredProject.technologies}</p>
                    </div>
                    <p className="text-sm font-semibold text-electric mt-4 flex items-center gap-1 group-hover:gap-2 transition-all">
                      Read case study <ArrowRight className="w-4 h-4" />
                    </p>
                  </div>
                </div>
              </motion.div>
            </Link>

            <div className="lg:col-span-5 flex flex-col gap-4">
              {supportingProjects.map((project, index) => (
                <Link key={project.id} href={getCaseStudyPath(project.slug)} className="block group flex-1">
                  <motion.div
                    className="card-light overflow-hidden h-full"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -4 }}
                  >
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-5 md:p-6 flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <h3 className="font-semibold text-slate-900 mb-1 group-hover:text-electric transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-slate-600 text-sm line-clamp-2">{project.description}</p>
                      </div>
                      <div className="w-9 h-9 rounded-full bg-electric/5 group-hover:bg-electric flex items-center justify-center flex-shrink-0 transition-colors">
                        <ArrowRight className="w-4 h-4 text-electric group-hover:text-white transition-colors" />
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>

          <div className="text-center mt-12">
            <Link href="/portfolio">
              <Button className="btn-primary-gradient gap-2 px-8 py-6 text-base rounded-xl">
                View All Projects
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <TestimonialsCarousel />
      <TechnologiesSection />
      <WhyCodeVenteSection />

      {/* Assurance */}
      <section className="section-padding-sm section-dark border-y border-slate-200">
        <div className="section-container relative z-10">
          <motion.div
            className="card-glass p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-1">
                  Built for reliability, speed, and long-term scale
                </h3>
                <p className="text-slate-600 text-sm">
                  From architecture to QA — every delivery is production-focused and maintainable.
                </p>
              </div>
            </div>
            <Link href="/contact">
              <Button className="btn-primary-gradient whitespace-nowrap rounded-xl px-8 py-6">
                Discuss Your Project
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <FAQSection />
      <BlogPreviewSection />

      {/* Courses CTA */}
      <section className="section-padding section-muted">
        <div className="section-container">
          <motion.div
            className="relative overflow-hidden rounded-3xl bg-white border border-slate-200 shadow-sm p-8 md:p-12"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            viewport={{ once: true }}
          >
            <div className="aurora-bg" />
            <div className="relative z-10 grid lg:grid-cols-3 gap-8 items-center">
              <div className="lg:col-span-2">
                <p className="eyebrow-light mb-3">Learn With Us</p>
                <h2 className="heading-section text-slate-900 mb-3">
                  Upskill With Practical, Expert-Led Training
                </h2>
                <p className="text-slate-600">
                  Web, mobile, AI, and product design — with real project workflows.
                </p>
              </div>
              <div className="lg:text-right">
                <Link href="/courses">
                  <Button size="lg" className="btn-outline-light rounded-xl px-8 py-6 gap-2">
                    <GraduationCap className="w-5 h-5" />
                    View All Courses
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <NewsletterSignup />

      <CTABanner
        title="Ready to Build Something Extraordinary?"
        description="Book a free technical audit. We'll assess your product idea and outline a clear path to production."
        primaryLabel="Start Your Project"
        primaryHref="/contact"
        secondaryLabel="View Portfolio"
        secondaryHref="/portfolio"
      />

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
