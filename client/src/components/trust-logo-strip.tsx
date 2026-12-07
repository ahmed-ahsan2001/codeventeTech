import { Link } from "wouter";
import { cn } from "@/lib/utils";
import { TRUST_LOGOS, type TrustLogo } from "@/lib/trust-logos";

function LogoMark({ name, logo, darkBg, appIcon, embedded }: TrustLogo) {
  if (appIcon) {
    return (
      <img
        src={logo}
        alt=""
        aria-hidden
        className="h-[4.5rem] w-[4.5rem] rounded-2xl object-cover shadow-sm ring-1 ring-slate-200/80 sm:h-20 sm:w-20"
        loading="lazy"
        width={80}
        height={80}
      />
    );
  }

  if (embedded) {
    return (
      <div className="h-[4.5rem] w-full rounded-xl overflow-hidden ring-1 ring-slate-200 sm:h-20">
        <img
          src={logo}
          alt=""
          aria-hidden
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex h-[4.5rem] w-full items-center justify-center rounded-xl px-4 sm:h-20",
        darkBg ? "bg-slate-900" : "bg-white",
      )}
    >
      <img
        src={logo}
        alt=""
        aria-hidden
        className="max-h-12 max-w-[150px] w-auto object-contain sm:max-h-14 sm:max-w-[180px]"
        loading="lazy"
      />
    </div>
  );
}

export function TrustLogoItem({ name, logo, darkBg, appIcon, embedded, href }: TrustLogo) {
  const card = (
    <div className="mx-4 flex min-w-[200px] max-w-[220px] flex-col items-center gap-3 py-2 sm:min-w-[220px] sm:max-w-[240px]">
      <div
        className={cn(
          "flex w-full items-center justify-center min-h-[4.5rem] sm:min-h-20",
          !appIcon && !embedded && "rounded-2xl border border-slate-200 bg-slate-50/80 p-3 shadow-sm",
          (appIcon || embedded) && "px-1",
        )}
      >
        <LogoMark
          name={name}
          logo={logo}
          darkBg={darkBg}
          appIcon={appIcon}
          embedded={embedded}
        />
      </div>
      <p className="text-center text-xs font-medium leading-snug text-slate-600 line-clamp-2 sm:text-sm">
        {name}
      </p>
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="group" aria-label={`${name} case study`}>
        <div className="transition-transform duration-300 group-hover:-translate-y-0.5">{card}</div>
      </Link>
    );
  }

  return card;
}

export function TrustLogoItems() {
  return (
    <>
      {TRUST_LOGOS.map((client) => (
        <TrustLogoItem key={client.name} {...client} />
      ))}
    </>
  );
}
