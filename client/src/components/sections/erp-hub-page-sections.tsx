import type { ReactNode } from "react";
import { useState, useEffect, useCallback } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Boxes,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  Code2,
  Database,
  Headset,
  LineChart,
  MessageSquare,
  PencilLine,
  Puzzle,
  Settings2,
  Shield,
  Sparkles,
  Star,
  Users,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import FadeInSection from "@/components/animations/FadeInSection";
import { TESTIMONIALS } from "@/lib/constants";
import accountsDashboard from "@/assets/erp/accounts-dashboard.png";
import {
  ERP_HUB_CONTACT_HREF,
  ERP_HUB_FAQ_DISPLAY,
  ERP_HUB_PROCESS_STEPS,
  ERP_HUB_SERVICE_CARDS,
  ERP_HUB_WHY_FEATURES,
} from "@/lib/erp-hub-landing-content";

const WHY_ICONS = [Shield, Headset, LineChart, Settings2, Sparkles, CircleCheck] as const;
const PROCESS_ICONS = [MessageSquare, PencilLine, Settings2, Users, CircleCheck] as const;
const SERVICE_ICONS = [Boxes, Code2, Puzzle, Users, Database, Wrench] as const;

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
  children: React.ReactNode;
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

export default function ErpHubPageSections() {
  return (
    <>
      {/* Why Choose CodeVente */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#f4f9fd] to-white py-14 md:py-20 scroll-mt-24">
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-[55%] max-w-3xl opacity-[0.35] md:opacity-50 bg-cover bg-right bg-no-repeat"
          style={{ backgroundImage: "url(/erp-hub/hero-header.png)" }}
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
            {ERP_HUB_WHY_FEATURES.map((item, i) => {
              const Icon = WHY_ICONS[i] ?? Shield;
              return (
                <FadeInSection key={item.title} delay={i * 0.05}>
                  <article className="rounded-2xl border border-sky-100/90 bg-white/95 backdrop-blur-sm p-5 md:p-6 shadow-[0_12px_40px_-24px_rgba(15,23,42,0.2)] h-full">
                    <div className="w-11 h-11 rounded-xl bg-[#e8f4fc] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-[#0066ff]" strokeWidth={1.75} />
                    </div>
                    <h3 className="font-semibold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                  </article>
                </FadeInSection>
              );
            })}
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
            {ERP_HUB_PROCESS_STEPS.map((step, i) => {
              const Icon = PROCESS_ICONS[i] ?? MessageSquare;
              return (
                <li key={step.title} className="relative flex flex-col items-center text-center lg:px-2">
                  {i < ERP_HUB_PROCESS_STEPS.length - 1 && (
                    <span
                      className="hidden lg:block absolute top-9 left-[calc(50%+2.5rem)] w-[calc(100%-5rem)] h-px bg-gradient-to-r from-sky-200 to-sky-100"
                      aria-hidden
                    />
                  )}
                  <div className="w-[4.5rem] h-[4.5rem] rounded-full border-2 border-sky-200 bg-gradient-to-b from-white to-sky-50 flex items-center justify-center shadow-sm mb-4">
                    <Icon className="w-7 h-7 text-[#0066ff]" strokeWidth={1.5} />
                  </div>
                  <p className="text-sm font-semibold text-slate-900 mb-1">
                    {i + 1}. {step.title}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed max-w-[14rem]">{step.description}</p>
                </li>
              );
            })}
          </motion.ol>
        </div>
      </section>

      {/* Services */}
      <section id="solutions" className="py-14 md:py-20 bg-gradient-to-b from-[#eef6fc] to-[#f8fbfe] scroll-mt-24">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <FadeInSection>
              <div className="relative max-w-md mx-auto lg:mx-0">
                <div className="absolute -inset-4 bg-sky-200/30 rounded-3xl blur-2xl" aria-hidden />
                <img
                  src={accountsDashboard}
                  alt="ERP dashboard on laptop — accounting and operations overview"
                  className="relative w-full rounded-2xl shadow-xl ring-1 ring-sky-100"
                  loading="lazy"
                />
              </div>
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
                {ERP_HUB_SERVICE_CARDS.map((service, i) => {
                  const Icon = SERVICE_ICONS[i] ?? Boxes;
                  return (
                    <FadeInSection key={service.title} delay={i * 0.04}>
                      <Link
                        href={ERP_HUB_CONTACT_HREF}
                        className="group flex gap-3 rounded-xl border border-sky-100 bg-white p-4 shadow-sm hover:border-sky-200 hover:shadow-md transition-all h-full"
                      >
                        <div className="w-10 h-10 rounded-lg bg-[#e8f4fc] flex items-center justify-center flex-shrink-0">
                          <Icon className="w-5 h-5 text-[#0066ff]" strokeWidth={1.75} />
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
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ErpHubTestimonials />

      {/* FAQ */}
      <section id="resources" className="py-14 md:py-20 bg-white scroll-mt-24">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
            <FadeInSection>
              <motion.div
                className="relative rounded-3xl bg-gradient-to-br from-[#dceeff] to-[#eef6fc] p-10 md:p-12 text-center overflow-hidden min-h-[280px] flex flex-col items-center justify-center"
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
              >
                <span className="text-[7rem] md:text-[9rem] font-bold leading-none text-[#0066ff]/20 select-none" aria-hidden>
                  ?
                </span>
                <p className="text-sm font-medium text-slate-600 -mt-8 relative z-10">We are here to help</p>
              </motion.div>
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
        <div
          className="absolute inset-0 bg-[#003366] bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(105deg, rgba(0,51,102,0.92) 0%, rgba(0,51,102,0.78) 45%, rgba(0,80,130,0.65) 100%), url(/erp-hub/hero-header.png)",
          }}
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

      {/* SEO: modules anchor retained for in-page links from hub */}
      <div id="modules" className="sr-only">
        ERP accounting software and operations modules — accounting, inventory, sales, purchasing, manufacturing,
        and HR on ERPNext for businesses in Pakistan.
      </div>
    </>
  );
}

function ErpHubTestimonials() {
  const items = TESTIMONIALS;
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
          <motion.div className="hidden md:grid md:grid-cols-3 gap-5">
            {items.map((review) => (
              <TestimonialCard key={review.id} review={review} />
            ))}
          </motion.div>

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
              <Button type="button" variant="outline" size="icon" className="rounded-full" onClick={prev} aria-label="Previous testimonial">
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button type="button" variant="outline" size="icon" className="rounded-full" onClick={next} aria-label="Next testimonial">
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {items.length < 3 && (
            <p className="sr-only">Additional client stories available on request during your consultation.</p>
          )}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({
  review,
}: {
  review: (typeof TESTIMONIALS)[number];
}) {
  return (
    <article className="rounded-2xl border border-sky-100 bg-white p-6 shadow-[0_12px_40px_-24px_rgba(15,23,42,0.18)] h-full flex flex-col">
      <div className="flex gap-0.5 text-amber-400 mb-4">
        {[...Array(review.rating)].map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-current" />
        ))}
      </div>
      <p className="text-sm text-slate-700 leading-relaxed flex-1">&ldquo;{review.content}&rdquo;</p>
      <div className="flex items-center gap-3 mt-6 pt-4 border-t border-slate-100">
        {review.avatar ? (
          <img
            src={review.avatar}
            alt=""
            className="w-11 h-11 rounded-full object-cover ring-2 ring-sky-100"
            width={44}
            height={44}
            loading="lazy"
          />
        ) : (
          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#0066ff] to-cyan-400 flex items-center justify-center text-white font-semibold text-sm">
            {review.author.charAt(0)}
          </div>
        )}
        <div>
          <p className="font-semibold text-slate-900 text-sm">{review.author}</p>
          <p className="text-xs text-slate-500">{review.company}</p>
        </div>
      </div>
    </article>
  );
}