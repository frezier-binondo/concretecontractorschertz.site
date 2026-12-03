import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { HOME_CONTENT } from "@/data/home";
import { ALL_SERVICES } from "@/data/services";
import { ALL_LOCATIONS } from "@/data/locations";
import { BLOG_POSTS } from "@/data/blogs";
import { FAQ_ITEMS } from "@/data/faq";
import { SITE_CONFIG } from "@/lib/site-config";
import { MotionCard, MotionReveal, MotionStagger } from "@/components/MotionReveal";
import {
  CallPrepChecklist,
  PhoneCallBanner,
  RichParagraph,
  WhenToCallCard,
} from "@/components/CallToAction";

export const metadata: Metadata = {
  title: HOME_CONTENT.metaTitle,
  description: HOME_CONTENT.metaDescription,
  alternates: {
    canonical: SITE_CONFIG.domain,
  },
  openGraph: {
    title: HOME_CONTENT.metaTitle,
    description: HOME_CONTENT.metaDescription,
    url: SITE_CONFIG.domain,
    images: [{ url: "/images/hero-concrete.jpg", width: 1280, height: 960 }],
  },
};

export default function HomePage() {
  return (
    <div className="overflow-x-hidden">
      {/* HERO SECTION */}
      <section className="relative bg-slate-950 text-white overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-concrete.jpg"
            alt="Local Schertz TX concrete contractors pouring steel-reinforced concrete"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/78 via-slate-950/52 to-slate-950/30" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8 lg:py-26">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <MotionReveal className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-500/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Schertz, TX (78154) • Phone-Only Local Concrete Matching</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-white">
                {HOME_CONTENT.h1}
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-stone-300 max-w-2xl">
                {HOME_CONTENT.heroSubheadline}
              </p>

              {/* Strong Phone-Only Primary CTA */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center justify-center gap-3 rounded-2xl bg-amber-500 px-8 py-4 text-lg font-extrabold text-slate-950 shadow-xl shadow-amber-500/25 transition-all hover:bg-amber-400 hover:-translate-y-0.5"
                >
                  <PhoneCall className="h-5 w-5" />
                  <span className="font-mono">{SITE_CONFIG.phoneDisplay}</span>
                </a>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-700 bg-slate-900/80 px-6 py-4 text-sm font-bold text-white transition-all hover:border-amber-400/60 hover:bg-slate-800"
                >
                  <span>Explore 9 Concrete Services</span>
                  <ArrowRight className="h-4 w-4 text-amber-400" />
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 text-xs sm:text-sm text-stone-300">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-amber-400 shrink-0" />
                  <span>Zero Forms — Direct Phone Match</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-amber-400 shrink-0" />
                  <span>Free, No-Obligation Quotes</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-amber-400 shrink-0" />
                  <span>Guadalupe, Bexar &amp; Comal</span>
                </div>
              </div>
            </MotionReveal>

            {/* Quick-Scan Phone Dispatch Card (NO FORMS) */}
            <MotionReveal delay={0.12} className="lg:col-span-5">
              <div className="rounded-3xl border border-slate-700/80 bg-slate-900/90 p-6 sm:p-8 shadow-2xl backdrop-blur-md space-y-5">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-amber-400">
                      Instant Local Dispatch
                    </p>
                    <h2 className="font-display text-xl font-bold text-white mt-0.5">
                      Talk to a Concrete Specialist
                    </h2>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-400 ring-1 ring-amber-400/30">
                    <PhoneCall className="h-6 w-6" />
                  </div>
                </div>

                <ul className="space-y-3 text-sm text-stone-300">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">No lead forms or inbox delays:</strong>{" "}
                      describe your driveway, patio, slab, or repair in 2 minutes.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">Clay-soil local pros:</strong> matched
                      with independent crews experienced in Schertz &amp; Tri-County clay.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">Residential &amp; Commercial:</strong>{" "}
                      patios and driveways up to I-35 warehouse floors and ADA ramps.
                    </span>
                  </li>
                </ul>

                <div className="rounded-2xl bg-slate-950/80 p-4 border border-slate-800 text-center space-y-2">
                  <p className="text-xs text-stone-400">Tap to call directly from mobile:</p>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="block font-mono text-2xl sm:text-3xl font-extrabold text-amber-400 underline decoration-amber-400/70 underline-offset-4 hover:text-amber-300"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                  <p className="text-[11px] text-stone-400">{SITE_CONFIG.serviceHours}</p>
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* QUICK-SCAN PROBLEM & CALL PREP SECTION */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <MotionReveal>
            <WhenToCallCard
              title="When Schertz Property Owners Need Professional Concrete Help"
              signs={HOME_CONTENT.whenToCall}
            />
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <CallPrepChecklist
              title="What to Have Ready When You Call (726) 268-9261"
              items={HOME_CONTENT.callerChecklist}
            />
          </MotionReveal>
        </div>
      </section>

      {/* 9-SERVICE SILO GRID */}
      <section className="bg-white border-y border-stone-200 py-16 sm:py-20 arch-grid">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
                <Wrench className="h-3.5 w-3.5" />
                <span>9 Specialized Concrete Silos</span>
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                Residential &amp; Commercial Concrete Services in Schertz, TX
              </h2>
              <p className="text-slate-600">
                Select any service below for local clay-soil specs, repair vs.
                replacement criteria, and direct phone matching.
              </p>
            </div>
            <Link
              href="/services"
              className="body-link text-sm sm:text-base inline-flex items-center gap-1.5 self-start md:self-auto"
            >
              <span>View All Concrete Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </MotionReveal>

          <MotionStagger className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ALL_SERVICES.map((service) => (
              <MotionCard
                key={service.slug}
                className="group overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs transition-shadow hover:shadow-xl flex flex-col"
              >
                <div className="relative h-52 w-full overflow-hidden bg-slate-100">
                  <Image
                    src={service.heroImage}
                    alt={service.heroImageAlt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-slate-950/85 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-400 backdrop-blur-xs">
                    {service.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6 space-y-3">
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    <Link
                      href={`/services/${service.slug}`}
                      className="body-link no-underline hover:underline"
                    >
                      {service.name}
                    </Link>
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {service.shortTag}
                  </p>
                  <p className="text-sm leading-relaxed text-slate-600 flex-1">
                    {service.heroSummary}
                  </p>
                  <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                    <Link
                      href={`/services/${service.slug}`}
                      className="body-link text-sm inline-flex items-center gap-1"
                    >
                      <span>Explore {service.name}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="text-xs font-mono font-bold text-slate-700 hover:text-amber-700"
                    >
                      Call Pro
                    </a>
                  </div>
                </div>
              </MotionCard>
            ))}
          </MotionStagger>
        </div>
      </section>

      {/* DEEP LOCALLY OPTIMIZED SCHERTZ EDITORIAL SECTIONS (2000+ WORD BODY) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-16">
        {HOME_CONTENT.sections.map((section, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <MotionReveal key={section.heading}>
              <article className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center rounded-3xl border border-stone-200/80 bg-white p-6 sm:p-10 shadow-xs">
                {section.image && (
                  <div
                    className={`lg:col-span-5 ${
                      isEven ? "lg:order-2" : "lg:order-1"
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
                )}
                <div
                  className={`${
                    section.image
                      ? `lg:col-span-7 ${isEven ? "lg:order-1" : "lg:order-2"}`
                      : "lg:col-span-12"
                  } space-y-4`}
                >
                  <span className="inline-block font-mono text-xs font-bold uppercase tracking-widest text-amber-700">
                    Schertz Local Guide • 0{idx + 1}
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                    {section.heading}
                  </h2>
                  <div className="space-y-4">
                    {section.paragraphs.map((para, pIdx) => (
                      <RichParagraph key={pIdx} segments={para} />
                    ))}
                  </div>
                </div>
              </article>
            </MotionReveal>
          );
        })}
      </section>

      {/* NEARBY LOCATIONS SHOWCASE */}
      <section className="relative bg-slate-900 text-white py-16 sm:py-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/texas-home.jpg"
            alt="Tri-County Texas homes served around Schertz TX"
            fill
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/78 via-slate-950/68 to-slate-950/80" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
                <MapPin className="h-3.5 w-3.5" />
                <span>Tri-County I-35 &amp; Loop 1604 Corridor</span>
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                Nearby Cities We Serve Around Schertz, TX
              </h2>
              <p className="text-stone-300">
                Anchored in Schertz (78154) with dedicated local contractor
                dispatch across five immediate neighboring markets.
              </p>
            </div>
            <Link
              href="/locations"
              className="body-link-dark text-sm sm:text-base inline-flex items-center gap-1.5 self-start md:self-auto"
            >
              <span>See All Service Areas</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </MotionReveal>

          <MotionStagger className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {ALL_LOCATIONS.map((loc) => (
              <MotionCard
                key={loc.slug}
                className="rounded-2xl border border-slate-700/80 bg-slate-950/80 p-5 flex flex-col justify-between space-y-4 hover:border-amber-400/60 transition-colors"
              >
                <div className="space-y-2">
                  <div className="text-xs font-mono text-amber-400">
                    ZIP {loc.zipCodes}
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {loc.city}, {loc.state}
                  </h3>
                  <p className="text-xs text-stone-400 leading-relaxed">
                    {loc.county} • {loc.distanceFromSchertz}
                  </p>
                </div>
                <Link
                  href={`/locations/${loc.slug}`}
                  className="body-link-dark text-sm inline-flex items-center gap-1"
                >
                  <span>Concrete in {loc.city}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </MotionCard>
            ))}
          </MotionStagger>
        </div>
      </section>

      {/* BLOG & FAQ PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-14">
        {/* Recent Field Guides */}
        <div>
          <MotionReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
                Schertz Concrete Blog
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                Field Notes for Texas Homeowners
              </h2>
            </div>
            <Link href="/blog" className="body-link text-sm inline-flex items-center gap-1">
              <span>Read All Articles</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </MotionReveal>

          <MotionStagger className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {BLOG_POSTS.map((post) => (
              <MotionCard
                key={post.slug}
                className="rounded-2xl border border-stone-200 bg-white overflow-hidden shadow-xs flex flex-col"
              >
                <div className="relative h-40 w-full">
                  <Image
                    src={post.heroImage}
                    alt={post.heroImageAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col space-y-2.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700">
                    {post.category}
                  </span>
                  <h3 className="font-display text-base font-bold text-slate-900 leading-snug">
                    <Link href={`/blog/${post.slug}`} className="body-link">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed flex-1">
                    {post.excerpt}
                  </p>
                </div>
              </MotionCard>
            ))}
          </MotionStagger>
        </div>

        {/* Quick FAQ Teaser */}
        <MotionReveal className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-10 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
                Common Questions Answered
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                Schertz Concrete FAQs
              </h2>
            </div>
            <Link href="/faq" className="body-link text-sm inline-flex items-center gap-1">
              <span>Read All 10 FAQs</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {FAQ_ITEMS.slice(0, 4).map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl bg-stone-50 p-5 border border-stone-200/70 space-y-2"
              >
                <h3 className="font-display text-base font-bold text-slate-900">
                  {faq.question}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {faq.plainAnswer}
                </p>
              </div>
            ))}
          </div>
        </MotionReveal>

        {/* Bottom Phone CTA Banner */}
        <PhoneCallBanner />
      </section>
    </div>
  );
}
