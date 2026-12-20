import type { ReactNode } from "react";
import { useState, useEffect, useCallback } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import FadeInSection from "@/components/animations/FadeInSection";
import ErpHubSeoIntro from "@/components/sections/erp-hub-seo-intro";
import {
  ERP_HUB_CONTACT_HREF,
  ERP_HUB_CONTINUATION_ASSETS,
  ERP_HUB_FAQ_DISPLAY,
  ERP_HUB_PAGE_TESTIMONIALS,
  ERP_HUB_PROCESS_STEPS,
  ERP_HUB_SERVICE_CARDS,
  ERP_HUB_WHY_FEATURES,
} from "@/lib/erp-hub-landing-content";
import { ERP_HUB_GUIDES } from "@/lib/erp-hub-seo";

function SectionPill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-sky-200/90 bg-white px-4 py-1.5 text-xs font-semibold text-slate-600 shadow-sm">
      {children}
    </span>
  );
}

function TealCta({
  children,
  href = ERP_HUB_CONTACT_HREF,
  className = "",
}: {
  children: ReactNode;
  href?: string;
  className?: string;
}) {
  return (
    <Link href={href}>
      <Button
        size="lg"
        className={`rounded-full bg-[#5eead4] text-[#062018] hover:bg-[#6ef0d4] font-semibold gap-2 shadow-lg shadow-teal-500/20 ${className}`}
      >
        {children}
      </Button>
    </Link>
  );
}

function AssetIcon({ src, alt }: { src: string; alt: string }) {
  return (
    <img
      src={src}
      alt={alt}
      className="w-9 h-9 object-contain"
      width={36}
      height={36}
      loading="lazy"
      decoding="async"
    />
  );
}

export default function ErpHubPageSections() {
  const assets = ERP_HUB_CONTINUATION_ASSETS;

  return (
    <>
      {/* Why Choose CodeVente */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#f4f9fd] to-white py-14 md:py-20 scroll-mt-24">
        <img
          src={assets.whyMosque}
          alt="Faisal Mosque and Islamabad skyline beside CodeVente ERP implementation partner messaging"
          className="pointer-events-none absolute right-0 top-0 h-full w-[min(52%,28rem)] object-cover object-right opacity-90 hidden md:block"
          loading="lazy"
          decoding="async"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#f4f9fd] via-[#f4f9fd]/95 to-transparent md:via-[#f4f9fd]/80"
          aria-hidden
        />

        <div className="section-container relative z-10">
          <div className="max-w-2xl mb-10 md:mb-12">
            <FadeInSection>
              <SectionPill>Why Choose CodeVente?</SectionPill>
              <h2 className="mt-4 text-3xl md:text-4xl font-bold text-[#0a2540] leading-tight">
                Your Trusted ERP Implementation Partner in Pakistan
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                We help businesses in Pakistan choose, customize, and implement the right ERP solution for
                long-term success.
              </p>
              <div className="mt-6">
                <TealCta>
                  Get Expert Consultation
                  <ArrowRight className="w-4 h-4" />
                </TealCta>
              </div>
            </FadeInSection>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {ERP_HUB_WHY_FEATURES.map((item, i) => (
              <FadeInSection key={item.title} delay={i * 0.05}>
                <article className="rounded-2xl border border-sky-100/90 bg-white/95 backdrop-blur-sm p-5 md:p-6 shadow-[0_12px_40px_-24px_rgba(15,23,42,0.2)] h-full">
                  <motion.div whileHover={{ y: -2 }} className="h-full">
                    <div className="w-12 h-12 flex items-center justify-center mb-4">
                      <AssetIcon src={assets.whyIcons[i]} alt={`${item.title} — icon`} />
                    </div>
                    <h3 className="font-semibold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                  </motion.div>
                </article>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-14 md:py-16 bg-white border-y border-slate-100">
        <div className="section-container">
          <FadeInSection>
            <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14">
              <SectionPill>Our Process</SectionPill>
              <h2 className="mt-4 text-3xl md:text-4xl font-bold text-[#0a2540]">
                Simple &amp; Transparent Implementation Process
              </h2>
            </div>
          </FadeInSection>

          <motion.ol
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {ERP_HUB_PROCESS_STEPS.map((step, i) => (
              <li key={step.title} className="relative flex flex-col items-center text-center lg:px-2">
                {i < ERP_HUB_PROCESS_STEPS.length - 1 && (
                  <span
                    className="hidden lg:block absolute top-10 left-[calc(50%+2.75rem)] w-[calc(100%-5.5rem)] h-px bg-gradient-to-r from-sky-200 to-sky-100"
                    aria-hidden
                  />
                )}
                <div className="w-20 h-20 rounded-full border-2 border-sky-100 bg-white flex items-center justify-center shadow-[0_8px_24px_-12px_rgba(0,102,255,0.25)] mb-4">
                  <AssetIcon src={assets.processIcons[i]} alt={`${step.title} step`} />
                </div>
                <p className="text-sm font-semibold text-slate-900 mb-1">
                  {i + 1}. {step.title}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed max-w-[14rem]">{step.description}</p>
              </li>
            ))}
          </motion.ol>
        </div>
      </section>

      {/* Services */}
      <section id="solutions" className="py-14 md:py-20 bg-gradient-to-b from-[#eef6fc] to-[#f8fbfe] scroll-mt-24">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            <FadeInSection>
              <img
                src={assets.servicesLaptop}
                alt="ERP services dashboard on laptop with plant illustration"
                className="w-full max-w-lg mx-auto lg:mx-0 h-auto"
                loading="lazy"
                decoding="async"
              />
            </FadeInSection>

            <div>
              <FadeInSection>
                <SectionPill>Our Services</SectionPill>
                <h2 className="mt-4 text-3xl md:text-4xl font-bold text-[#0a2540]">Comprehensive ERP Services</h2>
                <p className="mt-3 text-slate-600">
                  End-to-end ERP services to streamline your business operations.
                </p>
              </FadeInSection>

              <div className="grid sm:grid-cols-2 gap-3 mt-8">
                {ERP_HUB_SERVICE_CARDS.map((service, i) => (
                  <FadeInSection key={service.title} delay={i * 0.04}>
                    <Link
                      href={ERP_HUB_CONTACT_HREF}
                      className="group flex gap-3 rounded-xl border border-sky-100 bg-white p-4 shadow-sm hover:border-sky-200 hover:shadow-md transition-all h-full"
                    >
                      <div className="w-10 h-10 flex items-center justify-center flex-shrink-0">
                        <AssetIcon src={assets.serviceIcons[i]} alt={`${service.title} — icon`} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-slate-900 group-hover:text-[#0066ff] transition-colors pr-6 relative">
                          {service.title}
                          <ArrowRight className="absolute right-0 top-0.5 w-4 h-4 text-slate-400 group-hover:text-[#0066ff] group-hover:translate-x-0.5 transition-all" />
                        </p>
                        <p className="text-xs text-slate-500 mt-1 leading-relaxed">{service.description}</p>
                      </div>
                    </Link>
                  </FadeInSection>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ErpHubTestimonials />

      <ErpHubSeoIntro />

      {/* Guides — targets checklist / erp solutions long-tail */}
      <section id="resources" className="py-12 md:py-14 bg-[#f4f9fd] border-y border-sky-100 scroll-mt-24">
        <div className="section-container">
          <FadeInSection>
            <div className="text-center max-w-2xl mx-auto mb-8">
              <SectionPill>Resources</SectionPill>
              <h2 className="mt-4 text-2xl md:text-3xl font-bold text-[#0a2540]">ERP guides &amp; checklists</h2>
              <p className="mt-2 text-sm text-slate-600">
                Start with the implementation checklist if you are a distributor or SME planning ERP in Pakistan.
              </p>
            </div>
          </FadeInSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 max-w-5xl mx-auto">
            {ERP_HUB_GUIDES.slice(0, 6).map((guide) => (
              <Link
                key={guide.href}
                href={guide.href}
                className="rounded-xl border border-sky-100 bg-white p-4 hover:border-sky-200 hover:shadow-sm transition-all group"
              >
                <p className="text-sm font-semibold text-slate-900 group-hover:text-[#0066ff] transition-colors">
                  {guide.title}
                </p>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">{guide.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-14 md:py-20 bg-white">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <FadeInSection>
              <img
                src={assets.faqIllustration}
                alt="Illustration of a thinking character and question mark — ERP software FAQ for Pakistan businesses"
                className="w-full max-w-md mx-auto h-auto"
                loading="lazy"
                decoding="async"
              />
            </FadeInSection>

            <div>
              <FadeInSection>
                <SectionPill>Frequently Asked Questions</SectionPill>
                <h2 className="mt-4 text-3xl md:text-4xl font-bold text-[#0a2540] mb-6">
                  Got Questions? We&apos;ve Got Answers
                </h2>
              </FadeInSection>
              <Accordion type="single" collapsible className="w-full">
                {ERP_HUB_FAQ_DISPLAY.map((faq, i) => (
                  <AccordionItem
                    key={faq.question}
                    value={`erp-faq-${i}`}
                    className="border-b border-slate-200 px-0"
                  >
                    <AccordionTrigger className="text-left font-semibold text-slate-900 hover:no-underline py-5 text-sm md:text-base [&[data-state=open]]:text-[#0066ff]">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm text-slate-600 pb-5 leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-16 md:py-20">
        <img
          src={assets.ctaBanner}
          alt="Islamabad cityscape with Faisal Mosque — book a free ERP consultation with CodeVente"
          className="absolute inset-0 w-full h-full object-cover object-center"
          loading="lazy"
          decoding="async"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#003366]/92 via-[#003d7a]/85 to-[#004080]/75"
          aria-hidden
        />
        <div className="section-container relative z-10 text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Transform Your Business?</h2>
          <p className="text-white/85 mb-8 leading-relaxed">
            Book a free consultation and discover the right ERP solution for your business.
          </p>
          <TealCta className="px-10">
            Book Free Consultation
            <ArrowRight className="w-4 h-4" />
          </TealCta>
        </div>
      </section>

      <div id="modules" className="sr-only">
        ERP accounting software and operations modules — accounting, inventory, sales, purchasing, manufacturing,
        and HR on ERPNext for businesses in Pakistan.
      </div>
    </>
  );
}

function ErpHubTestimonials() {
  const items = ERP_HUB_PAGE_TESTIMONIALS;
  const [index, setIndex] = useState(0);

  const next = useCallback(() => setIndex((i) => (i + 1) % items.length), [items.length]);
  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);

  useEffect(() => {
    const t = setInterval(next, 8000);
    return () => clearInterval(t);
  }, [next]);

  return (
    <section className="py-14 md:py-20 bg-gradient-to-b from-white to-[#f4f9fd] border-t border-slate-100">
      <div className="section-container">
        <FadeInSection>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <SectionPill>What Our Clients Say</SectionPill>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold text-[#0a2540]">Real Businesses. Real Results.</h2>
          </div>
        </FadeInSection>

        <div className="relative max-w-5xl mx-auto">
          <div className="hidden md:grid md:grid-cols-3 gap-5">
            {items.map((review) => (
              <TestimonialCard key={review.id} review={review} />
            ))}
          </div>

          <div className="md:hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.35 }}
              >
                <TestimonialCard review={items[index]} />
              </motion.div>
            </AnimatePresence>
            <div className="flex justify-center gap-3 mt-6">
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="rounded-full"
                onClick={prev}
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="rounded-full"
                onClick={next}
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ review }: { review: (typeof ERP_HUB_PAGE_TESTIMONIALS)[number] }) {
  return (
    <article className="rounded-2xl border border-sky-100 bg-white p-6 shadow-[0_12px_40px_-24px_rgba(15,23,42,0.18)] h-full flex flex-col">
      <div className="flex gap-0.5 text-amber-400 mb-4">
        {[...Array(review.rating)].map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-current" />
        ))}
      </div>
      <p className="text-sm text-slate-700 leading-relaxed flex-1">&ldquo;{review.content}&rdquo;</p>
      <div className="flex items-center gap-3 mt-6 pt-4 border-t border-slate-100">
        <img
          src={review.avatar}
          alt={`${review.author}, ${review.company}`}
          className="w-11 h-11 rounded-full object-cover ring-2 ring-sky-100"
          width={44}
          height={44}
          loading="lazy"
        />
        <div>
          <p className="font-semibold text-slate-900 text-sm">{review.author}</p>
          <p className="text-xs text-slate-500">{review.company}</p>
        </div>
      </div>
    </article>
  );
}