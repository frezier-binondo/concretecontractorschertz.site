"use client";

import React from "react";
import { PhoneCall } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export function MobileCallBar() {
  return (
    <div className="fixed bottom-0 inset-x-0 z-50 border-t border-amber-500/40 bg-slate-950/95 p-3 backdrop-blur-md lg:hidden shadow-[0_-8px_24px_rgba(15,23,42,0.35)]">
      <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-wide text-amber-400 whitespace-nowrap">
            Free Phone Quote
          </p>
          <p className="truncate text-xs text-stone-300">
            Schertz Concrete Pros
          </p>
        </div>
        <a
          href={SITE_CONFIG.phoneHref}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-extrabold text-slate-950 shadow-lg active:scale-95 transition-transform"
        >
          <PhoneCall className="h-4 w-4 animate-bounce" />
          <span className="font-mono">{SITE_CONFIG.phoneDisplay}</span>
        </a>
      </div>
    </div>
  );
}
