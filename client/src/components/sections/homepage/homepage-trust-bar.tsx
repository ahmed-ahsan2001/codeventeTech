import { HOMEPAGE_TRUST_ITEMS } from "@/lib/homepage-content";
import { homepageInner } from "@/components/sections/homepage/homepage-section-styles";

export default function HomepageTrustBar() {
  return (
    <div className="relative z-20 -mt-6 md:-mt-8 px-4 pb-2 md:pb-4">
      <div className={homepageInner}>
        <div className="max-w-4xl mx-auto rounded-2xl border border-slate-200/80 bg-white shadow-[0_20px_50px_-24px_rgba(15,23,42,0.2)] px-4 py-4 md:px-8 md:py-5">
          <ul className="flex flex-wrap items-center justify-center gap-y-4 gap-x-2 md:gap-x-0 md:justify-between">
            {HOMEPAGE_TRUST_ITEMS.map((item, i) => (
              <li key={item.label} className="flex items-center">
                {i > 0 && (
                  <span className="hidden md:block w-px h-8 bg-slate-200 mx-3 lg:mx-5 shrink-0" aria-hidden />
                )}
                <div className="flex items-center gap-2.5 px-2 md:px-0 justify-center">
                  <img
                    src={item.icon}
                    alt=""
                    className="w-9 h-9 md:w-10 md:h-10 object-contain shrink-0"
                    width={40}
                    height={40}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="text-sm md:text-base font-semibold text-slate-800">{item.label}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}