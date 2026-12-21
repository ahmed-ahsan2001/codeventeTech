import { Star } from "lucide-react";
import FadeInSection from "@/components/animations/FadeInSection";
import { TESTIMONIALS } from "@/lib/constants";
import { ERP_HUB_PAGE_TESTIMONIALS } from "@/lib/erp-hub-landing-content";
import {
  HomepageSectionPill,
  homepageHeaderMb,
  homepageInner,
  homepageSection,
} from "@/components/sections/homepage/homepage-section-styles";

const REVIEWS = [
  ...TESTIMONIALS.map((t) => ({
    author: t.author,
    company: t.company,
    content: t.content,
    rating: t.rating,
    avatar: t.avatar as string | undefined,
  })),
  {
    author: ERP_HUB_PAGE_TESTIMONIALS[0].author,
    company: ERP_HUB_PAGE_TESTIMONIALS[0].company,
    content: ERP_HUB_PAGE_TESTIMONIALS[0].content,
    rating: ERP_HUB_PAGE_TESTIMONIALS[0].rating,
    avatar: ERP_HUB_PAGE_TESTIMONIALS[0].avatar,
  },
].slice(0, 3);

function TestimonialCard({
  review,
}: {
  review: (typeof REVIEWS)[number];
}) {
  return (
    <article className="rounded-2xl border border-sky-100 bg-white p-6 md:p-7 shadow-[0_16px_40px_-28px_rgba(15,23,42,0.12)] h-full flex flex-col">
      <div className="flex gap-0.5 text-amber-400 mb-4">
        {[...Array(review.rating)].map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-current" />
        ))}
      </div>
      <p className="text-sm text-slate-600 leading-relaxed flex-1 mb-6">&ldquo;{review.content}&rdquo;</p>
      <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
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
          <div className="w-11 h-11 rounded-full bg-sky-100 flex items-center justify-center text-sky-700 font-semibold text-sm">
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

export default function HomepageTestimonials() {
  return (
    <section className={`${homepageSection} bg-[#f4f9fd] border-y border-sky-100/80`}>
      <div className={homepageInner}>
        <FadeInSection className={`text-center max-w-2xl mx-auto ${homepageHeaderMb}`}>
          <HomepageSectionPill>Testimonials</HomepageSectionPill>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold text-[#0a2540] tracking-tight">What Our Clients Say</h2>
        </FadeInSection>

        <div className="grid md:grid-cols-3 gap-5 lg:gap-6">
          {REVIEWS.map((review, i) => (
            <FadeInSection key={`${review.author}-${i}`} delay={i * 0.06}>
              <TestimonialCard review={review} />
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}