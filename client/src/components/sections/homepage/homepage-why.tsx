import { Check } from "lucide-react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import FadeInSection from "@/components/animations/FadeInSection";
import { HOMEPAGE_ASSETS, HOMEPAGE_WHY_POINTS } from "@/lib/homepage-content";

export default function HomepageWhy() {
  return (
    <section className="section-padding bg-[#f4f9fd] border-t border-sky-100/80 overflow-hidden">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <FadeInSection direction="left">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0a2540] mb-4 leading-tight">
              Your Trusted Technology Partner in Pakistan
            </h2>
            <p className="text-slate-600 leading-relaxed mb-8 max-w-lg">
              We combine deep technical expertise with clear business insight to deliver ERP, AI, and software solutions
              that work for Pakistani teams — on time, with local support, and room to grow.
            </p>
            <ul className="grid sm:grid-cols-2 gap-4 mb-8">
              {HOMEPAGE_WHY_POINTS.map((point) => (
                <li key={point} className="flex items-center gap-3 text-sm font-medium text-slate-800">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <Check className="w-4 h-4" strokeWidth={2.5} />
                  </span>
                  <span className="capitalize">{point}</span>
                </li>
              ))}
            </ul>
            <Link href="/about">
              <Button
                variant="outline"
                className="rounded-full border-slate-200 text-[#0066ff] hover:bg-sky-50 gap-2"
              >
                About CodeVente
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </FadeInSection>

          <FadeInSection direction="right" delay={0.08}>
            <img
              src={HOMEPAGE_ASSETS.whyIslamabad}
              alt="Faisal Mosque and Islamabad skyline — CodeVente technology partner in Pakistan"
              className="w-full h-auto rounded-2xl"
              loading="lazy"
            />
          </FadeInSection>
        </div>
      </div>
    </section>
  );
}