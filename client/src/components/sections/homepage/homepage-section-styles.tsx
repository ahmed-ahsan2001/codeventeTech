/** Spacing aligned with homepage mockup (~80–100px vertical rhythm, max ~1200px content). */
export const homepageSection = "py-16 md:py-20 lg:py-24";
export const homepageHeaderMb = "mb-10 md:mb-12 lg:mb-14";
export const homepageInner = "section-container max-w-6xl mx-auto";

export function HomepageSectionPill({ children }: { children: string }) {
  return (
    <span className="inline-flex rounded-full border border-sky-200 bg-sky-50 px-4 py-1.5 text-xs font-semibold text-sky-800">
      {children}
    </span>
  );
}