import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import FadeInSection from "@/components/animations/FadeInSection";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQ_ITEMS } from "@/lib/content";
import { HOMEPAGE_ASSETS } from "@/lib/homepage-content";
import {
  HomepageSectionPill,
  homepageHeaderMb,
  homepageInner,
  homepageSection,
} from "@/components/sections/homepage/homepage-section-styles";

const FAQ_PREVIEW = FAQ_ITEMS.slice(0, 4);
const FAQ_ILLUSTRATION = "/erp-hub/continuation/faq-question-illustration.png";

export default function HomepageFaqCta() {
  return (
    <section className={`${homepageSection} bg-white`}>
      <div className={homepageInner}>
        <FadeInSection className={`text-center max-w-2xl mx-auto ${homepageHeaderMb}`}>
          <HomepageSectionPill>FAQ</HomepageSectionPill>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold text-[#0a2540] tracking-tight">
            Frequently Asked Questions
          </h2>
        </FadeInSection>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start mb-12 md:mb-14 lg:mb-16">
          <FadeInSection>
            <img
              src={FAQ_ILLUSTRATION}
              alt=""
              className="w-full max-w-sm mx-auto lg:mx-0 h-auto"
              loading="lazy"
              aria-hidden
            />
          </FadeInSection>
          <FadeInSection delay={0.06}>
            <Accordion type="single" collapsible className="w-full">
              {FAQ_PREVIEW.map((item, i) => (
                <AccordionItem
                  key={item.question}
                  value={`home-faq-${i}`}
                  className="border-b border-slate-200 px-0"
                >
                  <AccordionTrigger className="text-left font-semibold text-slate-900 hover:no-underline py-5 text-sm md:text-base [&[data-state=open]]:text-[#0066ff]">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-slate-600 pb-5 leading-relaxed">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </FadeInSection>
        </div>

        <FadeInSection>
          <div className="rounded-2xl md:rounded-3xl overflow-hidden bg-gradient-to-r from-[#0d4a6e] via-[#0a6b7c] to-[#0d9488] shadow-xl shadow-teal-900/15">
            <div className="grid lg:grid-cols-2 items-stretch">
              <div className="p-8 md:p-10 lg:p-12 flex flex-col justify-center">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">Ready to Transform Your Business?</h3>
                <p className="text-white/85 text-sm md:text-base mb-8 max-w-md leading-relaxed">
                  Book a free consultation and discover the right ERP, AI, or software path for your team in Pakistan.
                </p>
                <Link href="/contact" className="w-fit">
                  <Button
                    size="lg"
                    className="rounded-full bg-white text-[#0a4a5c] hover:bg-slate-50 font-semibold px-8 py-6 gap-2 shadow-md"
                  >
                    Book a Free Consultation
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
              <div className="relative min-h-[200px] lg:min-h-full">
                <img
                  src={HOMEPAGE_ASSETS.whyIslamabad}
                  alt="Islamabad skyline and Faisal Mosque — CodeVente Pakistan technology partner"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0a6b7c]/80 to-transparent lg:from-[#0a6b7c]/60" aria-hidden />
              </div>
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}