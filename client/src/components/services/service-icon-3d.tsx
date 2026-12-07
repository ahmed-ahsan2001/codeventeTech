import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type ServiceColor = "blue" | "violet" | "amber" | "rose" | "emerald" | "cyan";

const PALETTES: Record<
  ServiceColor,
  { face: string; depth: string; gloss: string; ring: string }
> = {
  blue: {
    face: "bg-gradient-to-br from-sky-400 via-electric to-blue-700",
    depth: "bg-blue-900",
    gloss: "from-white/55 via-white/15 to-transparent",
    ring: "ring-sky-200/40",
  },
  violet: {
    face: "bg-gradient-to-br from-violet-400 via-neon-purple to-violet-800",
    depth: "bg-violet-950",
    gloss: "from-white/50 via-fuchsia-200/20 to-transparent",
    ring: "ring-violet-200/40",
  },
  amber: {
    face: "bg-gradient-to-br from-amber-300 via-amber-500 to-orange-700",
    depth: "bg-amber-950",
    gloss: "from-white/55 via-amber-100/25 to-transparent",
    ring: "ring-amber-200/50",
  },
  rose: {
    face: "bg-gradient-to-br from-rose-400 via-rose-500 to-rose-800",
    depth: "bg-rose-950",
    gloss: "from-white/50 via-rose-100/20 to-transparent",
    ring: "ring-rose-200/40",
  },
  emerald: {
    face: "bg-gradient-to-br from-emerald-400 via-emerald-500 to-emerald-800",
    depth: "bg-emerald-950",
    gloss: "from-white/50 via-emerald-100/20 to-transparent",
    ring: "ring-emerald-200/40",
  },
  cyan: {
    face: "bg-gradient-to-br from-cyan-400 via-cyan-500 to-teal-700",
    depth: "bg-teal-950",
    gloss: "from-white/50 via-cyan-100/25 to-transparent",
    ring: "ring-cyan-200/40",
  },
};

interface ServiceIcon3DProps {
  icon: LucideIcon;
  color: string;
  className?: string;
}

export default function ServiceIcon3D({ icon: Icon, color, className }: ServiceIcon3DProps) {
  const palette = PALETTES[color as ServiceColor] ?? PALETTES.blue;

  return (
    <div
      className={cn("relative h-[3.25rem] w-[3.25rem] shrink-0 sm:h-14 sm:w-14", className)}
      aria-hidden
    >
      {/* Extruded side / depth */}
      <div
        className={cn(
          "absolute bottom-0 left-[5px] right-0 top-[7px] rounded-[15px] sm:rounded-2xl",
          palette.depth,
        )}
      />
      {/* Top face */}
      <div
        className={cn(
          "absolute inset-0 flex items-center justify-center rounded-[15px] sm:rounded-2xl",
          "shadow-[0_12px_22px_-10px_rgba(15,23,42,0.45),inset_0_1px_0_rgba(255,255,255,0.45)]",
          "ring-1 ring-inset",
          palette.face,
          palette.ring,
          "transition-transform duration-300 ease-out",
          "group-hover:-translate-y-1 group-hover:translate-x-[3px]",
        )}
      >
        <div
          className={cn(
            "pointer-events-none absolute inset-0 rounded-[15px] bg-gradient-to-b sm:rounded-2xl",
            palette.gloss,
          )}
        />
        <div className="pointer-events-none absolute bottom-1.5 left-2 right-2 h-2 rounded-full bg-black/15 blur-sm" />
        <Icon className="relative z-[1] h-6 w-6 text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]" strokeWidth={2.25} />
      </div>
    </div>
  );
}