import React from "react";

interface CrownLogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
}

export function CrownLogo({ variant = "light", compact = false }: CrownLogoProps) {
  const titleColor = variant === "dark" ? "text-white" : "text-slate-900";
  const subtitleColor =
    variant === "dark" ? "text-amber-400" : "text-amber-700";

  return (
    <div className="inline-flex items-center gap-3 group select-none">
      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-amber-400 shadow-md ring-1 ring-amber-500/30 transition-transform duration-300 group-hover:scale-105">
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-7 w-7"
          aria-hidden="true"
        >
          {/* Architectural slab base */}
          <rect
            x="5"
            y="29"
            width="30"
            height="4"
            rx="1.5"
            fill="currentColor"
          />
          {/* Geometric Crown */}
          <path
            d="M7 26L5.5 13.5L13.5 18.5L20 9.5L26.5 18.5L34.5 13.5L33 26H7Z"
            fill="currentColor"
            fillOpacity="0.92"
          />
          {/* Crown jewel accent */}
          <circle cx="20" cy="7" r="2" fill="#FDE68A" />
          <circle cx="6" cy="11.5" r="1.5" fill="#FDE68A" />
          <circle cx="34" cy="11.5" r="1.5" fill="#FDE68A" />
        </svg>
      </div>
      <div className="flex flex-col leading-tight">
        <span
          className={`font-display font-extrabold tracking-tight ${
            compact ? "text-sm sm:text-base" : "text-base sm:text-lg"
          } ${titleColor}`}
        >
          Crown Concrete
        </span>
        <span
          className={`text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] ${subtitleColor}`}
        >
          Contractor Schertz
        </span>
      </div>
    </div>
  );
}
