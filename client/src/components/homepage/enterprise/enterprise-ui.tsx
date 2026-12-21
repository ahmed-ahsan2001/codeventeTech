import type { ReactNode } from "react";
import { cvContainer, cvEyebrow, cvSection } from "@/lib/enterprise-design";

export function EnterpriseSection({
  id,
  className = "",
  children,
  dark,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
  dark?: boolean;
}) {
  return (
    <section
      id={id}
      className={`${cvSection} ${dark ? "bg-cv-navy text-white" : ""} ${className}`}
    >
      {children}
    </section>
  );
}

export function EnterpriseContainer({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`${cvContainer} ${className}`}>{children}</div>;
}

export function EnterpriseEyebrow({ children, className = "" }: { children: string; className?: string }) {
  return <p className={`${cvEyebrow} ${className}`}>{children}</p>;
}

export function CvButtonPrimary({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-lg bg-cv-blue px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#1d5ae8] transition-colors ${className}`}
    >
      {children}
    </a>
  );
}

export function CvButtonOutline({
  href,
  children,
  className = "",
  dark,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  dark?: boolean;
}) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-lg border px-6 py-3.5 text-sm font-semibold transition-colors ${
        dark
          ? "border-white/30 text-white hover:bg-white/10"
          : "border-slate-300 text-cv-text hover:border-cv-blue hover:text-cv-blue"
      } ${className}`}
    >
      {children}
    </a>
  );
}