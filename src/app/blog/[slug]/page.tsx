import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock, ExternalLink, PhoneCall } from "lucide-react";
import { BLOG_POSTS, getBlogBySlug } from "@/data/blogs";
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
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return {};

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: {
      canonical: `${SITE_CONFIG.domain}/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      title: post.metaTitle,
      description: post.metaDescription,
      url: `${SITE_CONFIG.domain}/blog/${post.slug}`,
      images: [{ url: post.heroImage, width: 1280, height: 960 }],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  const otherPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    image: `${SITE_CONFIG.domain}${post.heroImage}`,
    datePublished: post.publishedDate,
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.domain,
    },
  };

  return (
    <div className="overflow-x-hidden">
      <JsonLd data={articleSchema} />

      {/* Article Header */}
      <section className="relative bg-slate-950 text-white py-14 sm:py-20 arch-grid-dark overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={post.heroImage}
            alt={post.heroImageAlt}
            fill
            priority
            className="object-cover opacity-25"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/85 via-slate-950/90 to-slate-950" />
        </div>

        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-5">
          <Link
            href="/blog"
            className="body-link-dark inline-flex items-center gap-1.5 text-xs"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Schertz Concrete Guides</span>
          </Link>

          <div className="flex flex-wrap items-center gap-4 text-xs text-stone-300">
            <span className="rounded-full bg-amber-500/20 border border-amber-400/30 px-3 py-1 font-bold uppercase tracking-wider text-amber-300">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-amber-400" />
              {post.publishedDate}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-amber-400" />
              {post.readTime}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            {post.title}
          </h1>

          <p className="text-base sm:text-lg text-stone-300 leading-relaxed">
            {post.excerpt}
          </p>
        </div>
      </section>

      {/* Article Body */}
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl shadow-xl border border-stone-200">
          <Image
            src={post.heroImage}
            alt={post.heroImageAlt}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 900px"
          />
        </div>

        <div className="space-y-10">
          {post.sections.map((section) => (
            <MotionReveal
              key={section.heading}
              className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-10 shadow-xs space-y-5"
            >
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                {section.heading}
              </h2>
              {section.image && (
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl shadow-md">
                  <Image
                    src={section.image}
                    alt={section.imageAlt || section.heading}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 800px"
                  />
                </div>
              )}
              <div className="space-y-4">
                {section.paragraphs.map((p, idx) => (
                  <RichParagraph key={idx} segments={p} />
                ))}
              </div>
            </MotionReveal>
          ))}
        </div>

        {/* When to Call + Caller Prep */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <WhenToCallCard signs={post.whenToCall} />
          <CallPrepChecklist items={post.callerChecklist} />
        </div>

        {/* Authoritative Reference */}
        <div className="rounded-2xl border border-stone-200 bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-sm text-slate-700">
            <strong>Technical Source Reference:</strong>{" "}
            <a
              href={post.externalAuthority.href}
              target="_blank"
              rel="noopener noreferrer"
              className="body-link inline-flex items-center gap-1"
            >
              <span>{post.externalAuthority.label}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-amber-700 shrink-0"
          >
            <PhoneCall className="h-4 w-4" />
            <span>Call {SITE_CONFIG.phoneDisplay}</span>
          </a>
        </div>

        {/* More Articles */}
        <section className="space-y-5 pt-4">
          <h2 className="font-display text-2xl font-extrabold text-slate-900">
            More Schertz Concrete Guides
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {otherPosts.map((other) => (
              <div
                key={other.slug}
                className="rounded-2xl border border-stone-200 bg-white p-5 flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700">
                    {other.category}
                  </span>
                  <h3 className="font-display text-base font-bold text-slate-900">
                    <Link href={`/blog/${other.slug}`} className="body-link">
                      {other.title}
                    </Link>
                  </h3>
                </div>
                <Link
                  href={`/blog/${other.slug}`}
                  className="body-link text-xs inline-flex items-center gap-1"
                >
                  <span>Read Guide</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            ))}
          </div>
        </section>

        <PhoneCallBanner />
      </article>
    </div>
  );
}
