import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HOMEPAGE_ASSETS } from "@/lib/homepage-content";

export default function HomepageCta() {
  return (
    <section className="py-10 md:py-12 px-4">
      <div className="section-container">
        <div className="rounded-2xl md:rounded-3xl bg-gradient-to-r from-[#0d4a6e] via-[#0a6b7c] to-[#0d9488] px-6 py-8 md:px-10 md:py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6 shadow-xl shadow-teal-900/15">
          <div className="flex items-center gap-4">
            <img
              src={HOMEPAGE_ASSETS.ctaPaperPlane}
              alt=""
              className="w-12 h-12 md:w-14 md:h-14 object-contain shrink-0"
              aria-hidden
              loading="lazy"
            />
            <p className="text-xl md:text-2xl font-bold text-white">Ready to Transform Your Business?</p>
          </div>
          <Link href="/contact" className="shrink-0">
            <Button
              size="lg"
              className="rounded-full bg-white text-[#0a4a5c] hover:bg-slate-50 font-semibold px-8 py-6 gap-2 w-full md:w-auto shadow-md"
            >
              Book a Free Consultation
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}