import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ExternalLink, MapPin, PhoneCall } from "lucide-react";
import { ALL_LOCATIONS, getLocationBySlug } from "@/data/locations";
import { ALL_SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/lib/site-config";
import { MotionReveal } from "@/components/MotionReveal";
import {
  CallPrepChecklist,
  PhoneCallBanner,
  RichParagraph,
  WhenToCallCard,
} from "@/components/CallToAction";
import { JsonLd } from "@/components/JsonLd";

export function generateStaticParams() {
  return ALL_LOCATIONS.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) return {};

  return {
    title: location.metaTitle,
    description: location.metaDescription,
    alternates: {
      canonical: `${SITE_CONFIG.domain}/locations/${location.slug}`,
    },
    openGraph: {
      title: location.metaTitle,
      description: location.metaDescription,
      url: `${SITE_CONFIG.domain}/locations/${location.slug}`,
      images: [{ url: location.heroImage, width: 1280, height: 960 }],
    },
  };
}

export default async function LocationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) notFound();

  const nearbyLocations = ALL_LOCATIONS.filter((l) =>
    location.nearbyLocationSlugs.includes(l.slug)
  );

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
      {
        "@type": "ListItem",
        position: 3,
        name: `${location.city}, ${location.state}`,
        item: `${SITE_CONFIG.domain}/locations/${location.slug}`,
      },
    ],
  };

  return (
    <div className="overflow-x-hidden">
      <JsonLd data={breadcrumbSchema} />

      {/* Hero */}
      <section className="relative bg-slate-950 text-white py-14 sm:py-20 arch-grid-dark overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={location.heroImage}
            alt={location.heroImageAlt}
            fill
            priority
            className="object-cover opacity-25"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/65" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-stone-400 flex flex-wrap items-center gap-2 mb-6">
            <Link href="/" className="body-link-dark">
              Home
            </Link>
            <span>/</span>
            <Link href="/locations" className="body-link-dark">
              Locations
            </Link>
            <span>/</span>
            <span className="text-stone-200">
              {location.city}, {location.state}
            </span>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
                <MapPin className="h-3.5 w-3.5" />
                <span>
                  {location.county} • {location.distanceFromSchertz}
                </span>
              </span>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
                {location.h1}
              </h1>
              <p className="text-base sm:text-lg text-stone-300 leading-relaxed">
                {location.heroSummary}
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-amber-500 px-7 py-4 text-base font-extrabold text-slate-950 shadow-xl hover:bg-amber-400 transition-colors"
                >
                  <PhoneCall className="h-5 w-5" />
                  <span className="font-mono">Call {SITE_CONFIG.phoneDisplay}</span>
                </a>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-700 bg-slate-900/80 px-6 py-4 text-sm font-bold text-white hover:border-amber-400/60"
                >
                  <span>Browse All 9 Concrete Services</span>
                  <ArrowRight className="h-4 w-4 text-amber-400" />
                </Link>
              </div>
            </div>

            {/* City Profile Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-slate-700/80 bg-slate-900/90 p-6 shadow-2xl space-y-4">
                <div className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  {location.city} Local Market Profile
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {location.localHighlights.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl bg-slate-950/90 border border-slate-800 p-3.5"
                    >
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                        {item.label}
                      </div>
                      <div className="font-display text-sm font-bold text-white mt-1">
                        {item.value}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="pt-2 border-t border-slate-800">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400 mb-2">
                    Neighborhoods &amp; Corridors Served
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {location.neighborhoods.map((n) => (
                      <span
                        key={n}
                        className="rounded-md bg-slate-800 px-2.5 py-1 text-xs text-stone-200"
                      >
                        {n}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
        {/* Problem & Call Prep */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <WhenToCallCard
            title={`When ${location.city} Property Owners Need a Concrete Pro`}
            signs={location.whenToCall}
          />
          <CallPrepChecklist
            title={`What to Have Ready Before Calling From ${location.city}`}
            items={location.callerChecklist}
          />
        </div>

        {/* Deep Local Editorial Sections */}
        <div className="space-y-10">
          {location.sections.map((section, idx) => (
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
        </div>

        {/* All 9 Concrete Services Available in This City */}
        <section className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-10 space-y-6">
          <h2 className="font-display text-2xl font-extrabold text-slate-900">
            Concrete Services Available in {location.city}, {location.state}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ALL_SERVICES.map((s) => (
              <div
                key={s.slug}
                className="rounded-2xl border border-stone-200 bg-stone-50 p-4 space-y-1.5"
              >
                <Link href={`/services/${s.slug}`} className="body-link text-base">
                  {s.name} in {location.city}
                </Link>
                <p className="text-xs text-slate-600">{s.shortTag}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Nearby Markets & Municipal Reference */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8 rounded-3xl border border-stone-200 bg-white p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-xl font-extrabold text-slate-900">
              Nearby Service Areas Around {location.city}
            </h2>
            <div className="flex flex-wrap gap-3 text-sm">
              <Link href="/" className="body-link">
                Concrete Contractors in Schertz, TX
              </Link>
              {nearbyLocations.map((n) => (
                <Link
                  key={n.slug}
                  href={`/locations/${n.slug}`}
                  className="body-link"
                >
                  Concrete Contractors in {n.city}, TX
                </Link>
              ))}
              <Link href="/locations" className="body-link">
                All Service Areas
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 rounded-3xl border border-stone-200 bg-white p-6 sm:p-8 space-y-3">
            <h2 className="font-display text-lg font-extrabold text-slate-900">
              Municipal Permit Resource
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Verify right-of-way apron or building permit guidelines directly
              with the municipality:
            </p>
            <a
              href={location.externalAuthority.href}
              target="_blank"
              rel="noopener noreferrer"
              className="body-link text-sm inline-flex items-center gap-1"
            >
              <span>{location.externalAuthority.label}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </section>

        <PhoneCallBanner
          heading={`Need a Concrete Contractor in ${location.city}, TX?`}
          subheading={`Call ${SITE_CONFIG.phoneDisplay} directly—zero lead forms. Get matched with a local independent concrete contractor serving ${location.city} and nearby Tri-County communities.`}
        />
      </div>
    </div>
  );
}
