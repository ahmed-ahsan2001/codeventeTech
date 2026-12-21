/** Enterprise homepage design tokens (reference mockup). */
export const CV_COLORS = {
  navy: "#101C30",
  navyDeep: "#0B1628",
  blue: "#246BFD",
  surface: "#F1F4F8",
  text: "#17243A",
  muted: "#667085",
} as const;

/** Default section rhythm — tighter than earlier build to match mockup density */
export const cvSection = "py-10 md:py-12 lg:py-14";
export const cvSectionTrust = "py-5 md:py-6";
export const cvSectionHeaderMb = "mb-7 md:mb-8";
export const cvContainer = "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8";
export const cvEyebrow =
  "text-[11px] font-semibold uppercase tracking-[0.2em] text-cv-blue";

export function whatsappHref(message?: string) {
  const phone = "+923122739457".replace(/\D/g, "");
  const text = encodeURIComponent(message ?? "Hi! I'd like to talk to CodeVente about a project.");
  return `https://wa.me/${phone}?text=${text}`;
}