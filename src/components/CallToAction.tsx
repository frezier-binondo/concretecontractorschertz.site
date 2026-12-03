import React from "react";
import Image from "next/image";
import { AlertTriangle, CheckCircle2, ClipboardCheck, PhoneCall } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { BodyLink, ExternalBodyLink } from "./BodyLinks";

export interface InlineSegment {
  type: "text" | "internal" | "external";
  text: string;
  href?: string;
}

export function RichParagraph({
  segments,
  className = "text-base sm:text-[17px] leading-relaxed text-slate-700",
  dark = false,
}: {
  segments: InlineSegment[];
  className?: string;
  dark?: boolean;
}) {
  return (
    <p className={className}>
      {segments.map((seg, idx) => {
        if (seg.type === "internal" && seg.href) {
          return (
            <BodyLink key={idx} href={seg.href} dark={dark}>
              {seg.text}
            </BodyLink>
          );
        }
        if (seg.type === "external" && seg.href) {
          return (
            <ExternalBodyLink key={idx} href={seg.href} dark={dark}>
              {seg.text}
            </ExternalBodyLink>
          );
        }
        return <React.Fragment key={idx}>{seg.text}</React.Fragment>;
      })}
    </p>
  );
}

export function PhoneCallBanner({
  heading = "Ready to Talk Through Your Schertz Concrete Project?",
  subheading = "Skip multi-day web forms. Call Crown Concrete Contractor Schertz directly to get matched with an independent local concrete pro for a fast, no-obligation estimate.",
  backgroundImage = "/images/slab-pouring.jpg",
}: {
  heading?: string;
  subheading?: string;
  backgroundImage?: string;
}) {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-slate-950 px-6 py-12 text-white shadow-2xl sm:px-12 border border-slate-800">
      <div className="absolute inset-0">
        <Image
          src={backgroundImage}
          alt="Concrete finishing crew in Schertz, TX"
          fill
          className="object-cover object-center"
          sizes="(max-width: 1280px) 100vw, 1200px"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/82 via-slate-950/62 to-slate-950/42" />
      </div>
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-amber-500/20 blur-3xl" />
      <div className="relative mx-auto flex max-w-4xl flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="space-y-3 max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/45 bg-slate-950/60 backdrop-blur-xs px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
            Phone-Only Direct Dispatch • Zero Forms
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white drop-shadow-sm">
            {heading}
          </h2>
          <p className="text-sm sm:text-base text-stone-100 leading-relaxed drop-shadow-xs">
            {subheading}
          </p>
        </div>

        <div className="flex flex-col items-stretch sm:items-center gap-2.5 shrink-0 w-full sm:w-auto">
          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex items-center justify-center gap-3 rounded-2xl bg-amber-500 px-8 py-4 text-lg font-extrabold text-slate-950 shadow-xl shadow-slate-950/40 transition-all hover:bg-amber-400 hover:-translate-y-0.5"
          >
            <PhoneCall className="h-5 w-5" />
            <span className="font-mono">{SITE_CONFIG.phoneDisplay}</span>
          </a>
          <span className="text-center text-xs font-medium text-stone-200 drop-shadow-xs">
            {SITE_CONFIG.serviceHours}
          </span>
        </div>
      </div>
    </section>
  );
}

export function WhenToCallCard({
  title = "When Professional Concrete Help Is Needed",
  signs,
}: {
  title?: string;
  signs: string[];
}) {
  return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-6 sm:p-7 space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-600 text-white">
          <AlertTriangle className="h-5 w-5" />
        </div>
        <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
          {title}
        </h3>
      </div>
      <ul className="space-y-2.5 text-sm sm:text-base text-slate-700">
        {signs.map((sign, i) => (
          <li key={i} className="flex items-start gap-2.5">
            <CheckCircle2 className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
            <span>{sign}</span>
          </li>
        ))}
      </ul>
      <div className="pt-2">
        <a
          href={SITE_CONFIG.phoneHref}
          className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-amber-700"
        >
          <PhoneCall className="h-4 w-4 text-amber-400" />
          <span>Call {SITE_CONFIG.phoneDisplay} for an On-Site Assessment</span>
        </a>
      </div>
    </div>
  );
}

export function CallPrepChecklist({
  title = "What to Have Ready Before You Call",
  items,
}: {
  title?: string;
  items: string[];
}) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-7 shadow-xs space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-amber-400">
          <ClipboardCheck className="h-5 w-5" />
        </div>
        <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
          {title}
        </h3>
      </div>
      <p className="text-sm text-slate-600">
        Because we operate phone-only with zero web forms, having these quick
        details handy helps us match you with the right independent local crew
        in under two minutes:
      </p>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700">
        {items.map((item, idx) => (
          <li
            key={idx}
            className="flex items-start gap-2.5 rounded-xl bg-stone-50 p-3 border border-stone-100"
          >
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-600 text-[11px] font-bold text-white mt-0.5">
              {idx + 1}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
