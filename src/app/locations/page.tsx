import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, PhoneCall, ShieldCheck } from "lucide-react";
import { ALL_LOCATIONS, LOCATIONS_HUB_CONTENT } from "@/data/locations";
import { ALL_SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/lib/site-config";
import { MotionCard, MotionReveal, MotionStagger } from "@/components/MotionReveal";
import {
  CallPrepChecklist,
  PhoneCallBanner,
  RichParagraph,
  WhenToCallCard,
} from "@/components/CallToAction";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";

export const metadata: Metadata = {
  title: LOCATIONS_HUB_CONTENT.metaTitle,
  description: LOCATIONS_HUB_CONTENT.metaDescription,
  alternates: {
    canonical: `${SITE_CONFIG.domain}/locations`,
  },
};

export default function LocationsHubPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.domain },
      {
        "@type": "ListItem",
        position: 2,
        name: "Locations",
        item: `${SITE_CONFIG.domain}/locations`,
      },
    ],
  };

  return (
    <div className="overflow-x-hidden">
      <JsonLd data={breadcrumbSchema} />

      {/* Hero */}
      <section className="relative bg-slate-950 text-white py-16 sm:py-22 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/texas-home.jpg"
            alt="Concrete contractor service areas near Schertz TX"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/78 via-slate-950/52 to-slate-950/28" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <nav aria-label="Breadcrumb" className="text-xs text-stone-400 flex items-center gap-2">
            <Link href="/" className="body-link-dark">
              Home
            </Link>
            <span>/</span>
            <span className="text-stone-200">Locations</span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
              <MapPin className="h-3.5 w-3.5" />
              <span>Schertz + 5 Nearby Tri-County Markets</span>
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
              {LOCATIONS_HUB_CONTENT.h1}
            </h1>
            <p className="text-base sm:text-lg text-stone-300 leading-relaxed">
              {LOCATIONS_HUB_CONTENT.heroSummary}
            </p>
            <div className="pt-2">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2.5 rounded-2xl bg-amber-500 px-7 py-4 text-base font-extrabold text-slate-950 shadow-lg hover:bg-amber-400 transition-colors"
              >
                <PhoneCall className="h-5 w-5" />
                <span>Call {SITE_CONFIG.phoneDisplay} — Local Dispatch</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Schertz Anchor + 5 Nearby Market Cards */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-8">
        {/* Schertz Home Market Banner */}
        <MotionReveal className="rounded-3xl border border-amber-300/70 bg-amber-50/70 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-900">
              <ShieldCheck className="h-4 w-4 text-amber-700" />
              <span>Primary Home Market • ZIP 78154</span>
            </div>
            <h2 className="font-display text-2xl font-extrabold text-slate-900">
              Schertz, TX (Guadalupe, Bexar &amp; Comal Counties)
            </h2>
            <p className="text-sm sm:text-base text-slate-700">
              Serving Riata, Savannah Square, Woodland Oaks, Fairhaven, Northcliffe,
              Belmont Park, Homestead, and I-35 / Tri-County Parkway commercial
              sites directly from our{" "}
              <Link href="/" className="body-link">
                Schertz Concrete Contractors Home Hub
              </Link>
              .
            </p>
          </div>
          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 py-3.5 text-sm font-bold text-white hover:bg-amber-700 transition-colors"
          >
            <PhoneCall className="h-4 w-4 text-amber-400" />
            <span className="font-mono">{SITE_CONFIG.phoneDisplay}</span>
          </a>
        </MotionReveal>

        {/* 5 Nearby Markets Grid */}
        <MotionStagger className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {ALL_LOCATIONS.map((loc) => (
            <MotionCard
              key={loc.slug}
              className="group rounded-3xl border border-stone-200 bg-white overflow-hidden shadow-xs hover:shadow-xl transition-shadow flex flex-col"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={loc.heroImage}
                  alt={loc.heroImageAlt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <span className="absolute left-3 top-3 rounded-full bg-slate-950/85 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-400">
                  {loc.distanceFromSchertz}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col space-y-3">
                <div className="text-xs font-mono font-semibold text-slate-500">
                  {loc.county} • ZIP {loc.zipCodes}
                </div>
                <h2 className="font-display text-2xl font-extrabold text-slate-900">
                  <Link href={`/locations/${loc.slug}`} className="body-link">
                    {loc.city}, {loc.state}
                  </Link>
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed flex-1">
                  {loc.heroSummary}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {loc.neighborhoods.slice(0, 4).map((n) => (
                    <span
                      key={n}
                      className="rounded-md bg-stone-100 px-2 py-0.5 text-[11px] font-medium text-slate-700"
                    >
                      {n}
                    </span>
                  ))}
                </div>
                <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="body-link text-sm inline-flex items-center gap-1"
                  >
                    <span>Explore {loc.city} Guide</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="text-xs font-mono font-bold text-slate-700 hover:text-amber-700"
                  >
                    Call Now
                  </a>
                </div>
              </div>
            </MotionCard>
          ))}
        </MotionStagger>
      </section>

      {/* Deep Locally Optimized Tri-County Content (2000+ Words) */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 space-y-12">
        {LOCATIONS_HUB_CONTENT.sections.map((section, idx) => (
          <MotionReveal key={section.heading}>
            <article className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-10 shadow-xs">
              {section.image ? (
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                  <div
                    className={`lg:col-span-7 space-y-4 ${
                      idx % 2 === 0 ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                      {section.heading}
                    </h2>
                    {section.paragraphs.map((p, pIdx) => (
                      <RichParagraph key={pIdx} segments={p} />
                    ))}
                  </div>
                  <div
                    className={`lg:col-span-5 ${
                      idx % 2 === 0 ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-md">
                      <Image
                        src={section.image}
                        alt={section.imageAlt || section.heading}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 40vw"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 max-w-4xl">
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((p, pIdx) => (
                    <RichParagraph key={pIdx} segments={p} />
                  ))}
                </div>
              )}
            </article>
          </MotionReveal>
        ))}

        {/* Quick-Access Services Matrix */}
        <MotionReveal className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-10 space-y-5">
          <h2 className="font-display text-2xl font-extrabold text-slate-900">
            Concrete Services Available Across Every City We Cover
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ALL_SERVICES.map((s) => (
              <div
                key={s.slug}
                className="rounded-2xl border border-stone-200 bg-stone-50 p-4 flex items-center justify-between gap-3"
              >
                <div>
                  <Link href={`/services/${s.slug}`} className="body-link text-sm">
                    {s.name}
                  </Link>
                  <p className="text-xs text-slate-500 mt-0.5">{s.shortTag}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-amber-700 shrink-0" />
              </div>
            ))}
          </div>
        </MotionReveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <WhenToCallCard signs={LOCATIONS_HUB_CONTENT.whenToCall} />
          <CallPrepChecklist items={LOCATIONS_HUB_CONTENT.callerChecklist} />
        </div>

        {/* Service Area Quote Request Form */}
        <MotionReveal className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
              <MapPin className="h-3.5 w-3.5" />
              <span>Tri-County Free Estimate</span>
            </span>
            <h2 className="font-display text-3xl font-extrabold text-slate-900">
              Request a Local Concrete Quote in Your City
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Serving Schertz, Cibolo, Universal City, Selma, Live Oak, New
              Braunfels, and surrounding neighborhoods. Fill out the quick form
              or call{" "}
              <a href={SITE_CONFIG.phoneHref} className="body-link font-mono">
                {SITE_CONFIG.phoneDisplay}
              </a>{" "}
              directly to get matched with an independent local contractor.
            </p>
          </div>
          <div className="lg:col-span-7">
            <QuoteForm
              defaultCity="Schertz, TX"
              sourcePage="Locations Hub"
              heading="Get Matched With a Local Concrete Pro"
              subheading="Select your city and project type for a fast, no-obligation estimate."
            />
          </div>
        </MotionReveal>

        <PhoneCallBanner
          heading="Don't See Your Subdivision Listed? Give Us a Quick Call."
          subheading="We serve Schertz, Cibolo, Universal City, Selma, Live Oak, New Braunfels, and surrounding Guadalupe, Bexar, and Comal County communities. Call (726) 268-9261 directly."
        />
      </section>
    </div>
  );
}
