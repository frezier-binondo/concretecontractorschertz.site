import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ExternalLink, MapPin, PhoneCall, ShieldCheck } from "lucide-react";
import { ALL_SERVICES, getServiceBySlug } from "@/data/services";
import { ALL_LOCATIONS } from "@/data/locations";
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
  return ALL_SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: {
      canonical: `${SITE_CONFIG.domain}/services/${service.slug}`,
    },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: `${SITE_CONFIG.domain}/services/${service.slug}`,
      images: [{ url: service.heroImage, width: 1280, height: 960 }],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedServices = ALL_SERVICES.filter((s) =>
    service.relatedServiceSlugs.includes(s.slug)
  );

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${service.name} in Schertz, TX`,
    serviceType: service.name,
    description: service.metaDescription,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: SITE_CONFIG.brandName,
      telephone: SITE_CONFIG.phoneRaw,
      url: SITE_CONFIG.domain,
    },
    areaServed: [
      "Schertz, TX",
      "Cibolo, TX",
      "Universal City, TX",
      "Selma, TX",
      "Live Oak, TX",
      "New Braunfels, TX",
    ],
  };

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
      {
        "@type": "ListItem",
        position: 3,
        name: service.name,
        item: `${SITE_CONFIG.domain}/services/${service.slug}`,
      },
    ],
  };

  return (
    <div className="overflow-x-hidden">
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* Hero Section */}
      <section className="relative bg-slate-950 text-white py-14 sm:py-20 arch-grid-dark overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={service.heroImage}
            alt={service.heroImageAlt}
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
            <Link href="/services" className="body-link-dark">
              Services
            </Link>
            <span>/</span>
            <span className="text-stone-200">{service.name}</span>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
                {service.category} Concrete Silo • {service.shortTag}
              </span>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                {service.h1}
              </h1>
              <p className="text-base sm:text-lg text-stone-300 leading-relaxed">
                {service.heroSummary}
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
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-700 bg-slate-900/80 px-6 py-4 text-sm font-bold text-white hover:border-amber-400/60"
                >
                  <span>Phone Prep &amp; Service Map</span>
                  <ArrowRight className="h-4 w-4 text-amber-400" />
                </Link>
              </div>
            </div>

            {/* Technical Specs Box */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-slate-700/80 bg-slate-900/90 p-6 shadow-2xl space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Schertz Technical Specifications</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="rounded-xl bg-slate-950/90 border border-slate-800 p-3.5"
                    >
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                        {spec.label}
                      </div>
                      <div className="font-display text-sm font-bold text-white mt-1">
                        {spec.value}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-stone-400 leading-relaxed">
                  Exact reinforcement, mix PSI, and thickness are verified on-site
                  by your matched independent local contractor.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
        {/* Problem Spotlight */}
        <MotionReveal className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-10 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Understanding the Problem
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              {service.problemHeadline}
            </h2>
            <p className="text-base leading-relaxed text-slate-700">
              {service.problemSummary}
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-md">
              <Image
                src={service.secondaryImage}
                alt={service.secondaryImageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </div>
        </MotionReveal>

        {/* When to Call + Caller Checklist */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <WhenToCallCard
            title={`When Professional ${service.name} Help Is Needed`}
            signs={service.whenToCall}
          />
          <CallPrepChecklist
            title={`What to Have Ready Before Calling for ${service.name}`}
            items={service.callerChecklist}
          />
        </div>

        {/* Detailed Local SEO Sections */}
        <div className="space-y-10">
          {service.sections.map((section, idx) => (
            <MotionReveal key={section.heading}>
              <article className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-10 shadow-xs space-y-5">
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

        {/* Related Services & Locations Silo Reinforcement */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-3xl border border-stone-200 bg-white p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-xl font-extrabold text-slate-900">
              Related Concrete Services in Schertz
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedServices.map((rel) => (
                <div
                  key={rel.slug}
                  className="rounded-2xl border border-stone-200 bg-stone-50 p-4 flex flex-col justify-between space-y-3"
                >
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-900">
                      {rel.name}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1">{rel.shortTag}</p>
                  </div>
                  <Link
                    href={`/services/${rel.slug}`}
                    className="body-link text-xs inline-flex items-center gap-1"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl border border-stone-200 bg-white p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-amber-700" />
              <h2 className="font-display text-xl font-extrabold text-slate-900">
                Areas Served for {service.name}
              </h2>
            </div>
            <div className="flex flex-wrap gap-2.5 text-sm">
              <Link href="/" className="body-link">
                Schertz, TX
              </Link>
              {ALL_LOCATIONS.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/locations/${loc.slug}`}
                  className="body-link"
                >
                  {loc.city}, TX
                </Link>
              ))}
            </div>
            <div className="pt-3 border-t border-stone-100 text-xs text-slate-600">
              Industry Reference:{" "}
              <a
                href={service.externalAuthority.href}
                target="_blank"
                rel="noopener noreferrer"
                className="body-link inline-flex items-center gap-1"
              >
                <span>{service.externalAuthority.label}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </section>

        <PhoneCallBanner
          heading={`Need a Local ${service.name} Pro in Schertz, TX?`}
          subheading={`Skip web quote forms. Call ${SITE_CONFIG.phoneDisplay} right now to share your project basics and connect directly with an independent local contractor for a free on-site estimate.`}
        />
      </div>
    </div>
  );
}
