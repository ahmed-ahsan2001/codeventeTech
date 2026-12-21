import { HOMEPAGE_TRUST_ITEMS } from "@/lib/homepage-content";

export default function HomepageTrustBar() {
  return (
    <div className="relative z-20 -mt-6 md:-mt-8 px-4">
      <div className="section-container max-w-4xl">
        <div className="rounded-2xl border border-slate-200/80 bg-white shadow-[0_20px_50px_-24px_rgba(15,23,42,0.2)] px-6 py-5 md:px-10">
          <ul className="flex flex-wrap items-center justify-center gap-y-3">
            {HOMEPAGE_TRUST_ITEMS.map((item, i) => (
              <li key={item} className="flex items-center">
                {i > 0 && <span className="hidden sm:block w-px h-6 bg-slate-200 mx-5 md:mx-8" aria-hidden />}
                <span className="text-sm md:text-base font-semibold text-slate-700 px-3 sm:px-0">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}