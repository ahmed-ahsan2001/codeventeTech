import { Link } from "wouter";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import FadeInSection from "@/components/animations/FadeInSection";
import { HOMEPAGE_ASSETS } from "@/lib/homepage-content";

export default function HomepageHero() {
  return (
    <section className="relative overflow-hidden bg-[#041628] text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 180, 216, 0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 180, 216, 0.08) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
        aria-hidden
      />
      <div className="pointer-events-none absolute -top-32 -left-32 w-[28rem] h-[28rem] rounded-full bg-cyan-500/20 blur-[100px]" aria-hidden />
      <div className="pointer-events-none absolute top-1/3 right-0 w-[24rem] h-[24rem] rounded-full bg-blue-600/25 blur-[120px]" aria-hidden />

      <div className="section-container relative z-10 pt-28 pb-12 md:pt-36 md:pb-16 lg:pb-20">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          <FadeInSection direction="up">
            <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold leading-[1.12] tracking-tight mb-6">
              Technology That Moves Your Business{" "}
              <span className="bg-gradient-to-r from-[#5eead4] via-[#22d3ee] to-[#38bdf8] bg-clip-text text-transparent">
                Forward
              </span>
            </h1>
            <p className="text-lg text-slate-300/95 leading-relaxed max-w-xl mb-8">
              ERP, AI, and web solutions to help you innovate, automate and grow — from Karachi and beyond.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <Button
                  size="lg"
                  className="rounded-full bg-gradient-to-r from-[#5eead4] to-[#2dd4bf] text-[#062018] hover:opacity-95 font-semibold px-8 py-6 gap-2 shadow-lg shadow-teal-500/25 w-full sm:w-auto"
                >
                  Book a Free Consultation
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/portfolio">
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full border-white/35 !bg-transparent !text-white hover:!bg-white/10 px-8 py-6 gap-2 w-full sm:w-auto [&_svg]:!text-white"
                >
                  <Play className="w-4 h-4 fill-white" />
                  Explore Our Work
                </Button>
              </Link>
            </div>
          </FadeInSection>

          <FadeInSection direction="up" delay={0.12} className="relative">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              <img
                src={HOMEPAGE_ASSETS.heroDevices}
                alt="ERP dashboard on laptop and mobile app — CodeVente technology solutions"
                className="w-full h-auto drop-shadow-2xl"
                loading="eager"
                fetchPriority="high"
                width={720}
                height={520}
              />
              <img
                src={HOMEPAGE_ASSETS.heroAiChip}
                alt=""
                className="absolute -left-2 top-[12%] w-16 sm:w-20 h-auto drop-shadow-lg animate-[float_6s_ease-in-out_infinite]"
                aria-hidden
                loading="eager"
              />
              <img
                src={HOMEPAGE_ASSETS.heroCode}
                alt=""
                className="absolute right-[4%] bottom-[18%] w-14 sm:w-[4.5rem] h-auto drop-shadow-lg animate-[float_7s_ease-in-out_infinite_0.5s]"
                aria-hidden
                loading="eager"
              />
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
}