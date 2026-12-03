import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, Clock, PhoneCall } from "lucide-react";
import { BLOG_HUB_EDITORIAL, BLOG_POSTS } from "@/data/blogs";
import { SITE_CONFIG } from "@/lib/site-config";
import { MotionCard, MotionReveal, MotionStagger } from "@/components/MotionReveal";
import { PhoneCallBanner, RichParagraph } from "@/components/CallToAction";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: BLOG_HUB_EDITORIAL.metaTitle,
  description: BLOG_HUB_EDITORIAL.metaDescription,
  alternates: {
    canonical: `${SITE_CONFIG.domain}/blog`,
  },
};

export default function BlogHubPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.domain },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${SITE_CONFIG.domain}/blog`,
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
            src="/images/stamped.jpg"
            alt="Schertz TX concrete tips and homeowner guides"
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
            <span className="text-stone-200">Blog</span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
              <BookOpen className="h-3.5 w-3.5" />
              <span>Local Concrete Knowledge Base</span>
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
              {BLOG_HUB_EDITORIAL.h1}
            </h1>
            <p className="text-base sm:text-lg text-stone-300 leading-relaxed">
              {BLOG_HUB_EDITORIAL.heroSummary}
            </p>
          </div>
        </div>
      </section>

      {/* Featured Blog Articles Grid */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-14">
        <MotionStagger className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {BLOG_POSTS.map((post) => (
            <MotionCard
              key={post.slug}
              className="group rounded-3xl border border-stone-200 bg-white overflow-hidden shadow-xs hover:shadow-xl transition-shadow flex flex-col"
            >
              <div className="relative h-60 w-full overflow-hidden">
                <Image
                  src={post.heroImage}
                  alt={post.heroImageAlt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <span className="absolute left-4 top-4 rounded-full bg-slate-950/85 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-400">
                  {post.category}
                </span>
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col space-y-4">
                <div className="flex items-center gap-4 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-amber-700" />
                    {post.publishedDate}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-amber-700" />
                    {post.readTime}
                  </span>
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
                  <Link href={`/blog/${post.slug}`} className="body-link">
                    {post.title}
                  </Link>
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed flex-1">
                  {post.excerpt}
                </p>
                <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="body-link text-sm inline-flex items-center gap-1.5"
                  >
                    <span>Read Complete Guide</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="inline-flex items-center gap-1 text-xs font-mono font-bold text-slate-700 hover:text-amber-700"
                  >
                    <PhoneCall className="h-3.5 w-3.5 text-amber-600" />
                    <span>{SITE_CONFIG.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </MotionCard>
          ))}
        </MotionStagger>

        {/* Blog Editorial Guide (~1,000+ words combined on hub) */}
        <div className="space-y-10">
          {BLOG_HUB_EDITORIAL.sections.map((section) => (
            <MotionReveal key={section.heading}>
              <article className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-10 shadow-xs">
                {section.image ? (
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-7 space-y-4">
                      <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                        {section.heading}
                      </h2>
                      {section.paragraphs.map((p, idx) => (
                        <RichParagraph key={idx} segments={p} />
                      ))}
                    </div>
                    <div className="lg:col-span-5">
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
                    {section.paragraphs.map((p, idx) => (
                      <RichParagraph key={idx} segments={p} />
                    ))}
                  </div>
                )}
              </article>
            </MotionReveal>
          ))}
        </div>

        {/* Quick Topic Summary & Action Guide */}
        <MotionReveal className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-10 space-y-5">
          <h2 className="font-display text-2xl font-extrabold text-slate-900">
            Quick Diagnostics: Reading Concrete Warning Signs Around Your Home
          </h2>
          <p className="text-base leading-relaxed text-slate-700">
            Every concrete failure sends clear signals well before a slab collapses completely. Watch for hairline cracks widening past a quarter inch after Guadalupe County thunderstorms, puddles lingering near your garage threshold or back patio door, hollow-sounding thuds when tapping older porches, or uneven sidewalk seams lifted by oak roots. When these symptoms appear, DIY tube sealants only mask surface gaps while stormwater continues softening the clay below. Exploring our{" "}
            <Link href="/services/concrete-repair" className="body-link">
              concrete repair
            </Link>{" "}
            and{" "}
            <Link href="/services/concrete-resurfacing" className="body-link">
              concrete resurfacing
            </Link>{" "}
            guides—or checking quick answers on our{" "}
            <Link href="/faq" className="body-link">
              Schertz Concrete FAQ
            </Link>
            —helps you distinguish cosmetic wear from structural failure before calling a pro.
          </p>
          <p className="text-base leading-relaxed text-slate-700">
            If you are ready for a straightforward on-site walkthrough in Schertz,{" "}
            <Link href="/locations/universal-city-tx" className="body-link">
              Universal City, TX
            </Link>
            ,{" "}
            <Link href="/locations/selma-tx" className="body-link">
              Selma, TX
            </Link>
            , or{" "}
            <Link href="/locations/live-oak-tx" className="body-link">
              Live Oak, TX
            </Link>
            , skip online lead forms and call our phone-only dispatch line at{" "}
            <a href={SITE_CONFIG.phoneHref} className="body-link font-mono">
              {SITE_CONFIG.phoneDisplay}
            </a>
            . Have your rough dimensions, city/neighborhood, and site access notes ready for a fast two-minute match.
          </p>
        </MotionReveal>

        <PhoneCallBanner
          heading="Have a Specific Concrete Question About Your Schertz Property?"
          subheading="Skip hours of generic internet research. Call (726) 268-9261 directly to talk through your slab condition and connect with an independent local concrete contractor."
        />
      </section>
    </div>
  );
}
