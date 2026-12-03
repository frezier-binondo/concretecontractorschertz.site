import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, PhoneCall, Wrench } from "lucide-react";
import { ALL_SERVICES, SERVICES_HUB_CONTENT } from "@/data/services";
import { SITE_CONFIG } from "@/lib/site-config";
import { MotionCard, MotionReveal, MotionStagger } from "@/components/MotionReveal";
import {
  CallPrepChecklist,
  PhoneCallBanner,
  RichParagraph,
  WhenToCallCard,
} from "@/components/CallToAction";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: SERVICES_HUB_CONTENT.metaTitle,
  description: SERVICES_HUB_CONTENT.metaDescription,
  alternates: {
    canonical: `${SITE_CONFIG.domain}/services`,
  },
};

export default function ServicesHubPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.domain },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: `${SITE_CONFIG.domain}/services`,
      },
    ],
  };

  return (
    <div className="overflow-x-hidden">
      <JsonLd data={breadcrumbSchema} />

      {/* Page Hero */}
      <section className="relative bg-slate-950 text-white py-16 sm:py-22 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/slab-pouring.jpg"
            alt="Concrete services in Schertz Texas"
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
            <span className="text-stone-200">Concrete Services</span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
              <Wrench className="h-3.5 w-3.5" />
              <span>9 Core Concrete Silos • Schertz, TX</span>
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
              {SERVICES_HUB_CONTENT.h1}
            </h1>
            <p className="text-base sm:text-lg text-stone-300 leading-relaxed">
              {SERVICES_HUB_CONTENT.heroSummary}
            </p>
            <div className="pt-2">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2.5 rounded-2xl bg-amber-500 px-7 py-4 text-base font-extrabold text-slate-950 shadow-lg hover:bg-amber-400 transition-colors"
              >
                <PhoneCall className="h-5 w-5" />
                <span>Call {SITE_CONFIG.phoneDisplay} — Free Local Estimate</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* All 9 Services Grid */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <MotionStagger className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {ALL_SERVICES.map((service, index) => (
            <MotionCard
              key={service.slug}
              className="group rounded-3xl border border-stone-200 bg-white overflow-hidden shadow-xs hover:shadow-xl transition-shadow flex flex-col"
            >
              <div className="relative h-52 w-full overflow-hidden">
                <Image
                  src={service.heroImage}
                  alt={service.heroImageAlt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <span className="absolute left-3 top-3 rounded-full bg-slate-950/85 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-400">
                  0{index + 1} • {service.category}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col space-y-3">
                <h2 className="font-display text-xl font-extrabold text-slate-900">
                  <Link href={`/services/${service.slug}`} className="body-link">
                    {service.name}
                  </Link>
                </h2>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {service.shortTag}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed flex-1">
                  {service.heroSummary}
                </p>
                <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                  <Link
                    href={`/services/${service.slug}`}
                    className="body-link text-sm inline-flex items-center gap-1"
                  >
                    <span>Read Full Silo Guide</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="font-mono text-xs font-bold text-slate-800 hover:text-amber-700"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </div>
              </div>
            </MotionCard>
          ))}
        </MotionStagger>
      </section>

      {/* Deep Editorial Content (~1,150+ Words) */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 space-y-12">
        {SERVICES_HUB_CONTENT.sections.map((section, idx) => (
          <MotionReveal key={section.heading}>
            <article className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center rounded-3xl border border-stone-200 bg-white p-6 sm:p-10 shadow-xs">
              {section.image && (
                <div
                  className={`lg:col-span-5 ${idx % 2 === 1 ? "lg:order-1" : "lg:order-2"}`}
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
              )}
              <div
                className={`${
                  section.image
                    ? `lg:col-span-7 ${idx % 2 === 1 ? "lg:order-2" : "lg:order-1"}`
                    : "lg:col-span-12"
                } space-y-4`}
              >
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, pIdx) => (
                  <RichParagraph key={pIdx} segments={p} />
                ))}
              </div>
            </article>
          </MotionReveal>
        ))}

        {/* Problem & Call Prep */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <WhenToCallCard signs={SERVICES_HUB_CONTENT.whenToCall} />
          <CallPrepChecklist items={SERVICES_HUB_CONTENT.callerChecklist} />
        </div>

        <PhoneCallBanner
          heading="Not Sure Which Concrete Service Fits Your Property?"
          subheading="Call (726) 268-9261 and describe what you are seeing in plain English. We will match you with the right independent local concrete specialist in Schertz for an honest on-site walkthrough."
        />
      </section>
    </div>
  );
}
