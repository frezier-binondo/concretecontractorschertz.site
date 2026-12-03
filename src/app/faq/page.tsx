import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HelpCircle, PhoneCall } from "lucide-react";
import { FAQ_ITEMS } from "@/data/faq";
import { SITE_CONFIG } from "@/lib/site-config";
import { FaqAccordion } from "@/components/FaqAccordion";
import {
  CallPrepChecklist,
  PhoneCallBanner,
  WhenToCallCard,
} from "@/components/CallToAction";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Schertz Concrete Contractor FAQ | 10 Common Questions Answered",
  description:
    "Read 10 essential answers about concrete driveways, patios, clay soil cracking, curing times, permits & phone-only local quotes in Schertz, TX.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/faq`,
  },
};

export default function FaqPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.plainAnswer,
      },
    })),
  };

  return (
    <div className="overflow-x-hidden">
      <JsonLd data={faqSchema} />

      {/* Hero */}
      <section className="relative bg-slate-950 text-white py-16 sm:py-22 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/patio.jpg"
            alt="Frequently asked concrete questions for Schertz TX homeowners"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/78 via-slate-950/52 to-slate-950/28" />
        </div>

        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-5">
          <nav aria-label="Breadcrumb" className="text-xs text-stone-400 flex items-center gap-2">
            <Link href="/" className="body-link-dark">
              Home
            </Link>
            <span>/</span>
            <span className="text-stone-200">FAQ</span>
          </nav>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
            <HelpCircle className="h-3.5 w-3.5" />
            <span>10 Essential Local Concrete Answers</span>
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            Schertz Concrete Contractor FAQ
          </h1>
          <p className="text-base sm:text-lg text-stone-300 leading-relaxed max-w-3xl">
            Straightforward answers on Central Texas clay soil cracking, curing
            wait times, permits in Schertz and nearby cities, repair vs.
            replacement, and how our phone-only contractor matching works.
          </p>
        </div>
      </section>

      {/* Main FAQ Body */}
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
        <FaqAccordion items={FAQ_ITEMS} />

        {/* Additional Quick-Scan Guidance */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <WhenToCallCard
            title="Don't Wait Until Minor Damage Becomes a Tear-Out"
            signs={[
              "Driveway or walkway cracks are letting stormwater pour into clay soil underneath.",
              "Raised sidewalk edges pose a liability trip hazard for family or delivery drivers.",
              "Water slopes toward your home foundation instead of draining cleanly into your yard.",
              "You want an honest local walkthrough before HOA deadlines or summer heat peaks.",
            ]}
          />
          <CallPrepChecklist
            title="Quick 2-Minute Phone Call Checklist"
            items={[
              "Your exact city & neighborhood (Schertz, Cibolo, Universal City, Selma, Live Oak, or New Braunfels).",
              "Service type: driveway, patio, stamped finish, slab, foundation, repair, resurfacing, sidewalk, or commercial.",
              "Approximate length and width in feet.",
              "Whether old broken concrete needs demolition and haul-off.",
              "Heaviest loads expected (trucks, RVs, hot tubs, pergolas, or workshops).",
              "Backyard gate width or any tight truck clearance notes.",
            ]}
          />
        </div>

        {/* Still Have a Question Callout */}
        <div className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="font-display text-xl font-extrabold text-slate-900">
              Still Have a Specific Project Question?
            </h2>
            <p className="text-sm text-slate-600">
              Read more detailed field guides on our{" "}
              <Link href="/blog" className="body-link">
                Schertz Concrete Blog
              </Link>{" "}
              or call us directly—no forms, no waiting.
            </p>
          </div>
          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-amber-600 px-6 py-3.5 text-sm font-extrabold text-white hover:bg-amber-700"
          >
            <PhoneCall className="h-4 w-4" />
            <span className="font-mono">{SITE_CONFIG.phoneDisplay}</span>
          </a>
        </div>

        <PhoneCallBanner />
      </section>
    </div>
  );
}
