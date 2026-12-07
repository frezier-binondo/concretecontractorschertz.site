import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { ALL_LOCATIONS } from "@/data/locations";
import { MotionReveal } from "@/components/MotionReveal";
import { CallPrepChecklist, WhenToCallCard } from "@/components/CallToAction";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";

export const metadata: Metadata = {
  title: "Contact Crown Concrete Schertz | Call (726) 268-9261 & Map",
  description:
    "Request a free concrete quote online or call (726) 268-9261 directly for fast local concrete contractor matching in Schertz, TX and view our Google Map.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/contact`,
  },
};

export default function ContactPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.domain },
      {
        "@type": "ListItem",
        position: 2,
        name: "Contact Us",
        item: `${SITE_CONFIG.domain}/contact`,
      },
    ],
  };

  return (
    <div className="overflow-x-hidden">
      <JsonLd data={breadcrumbSchema} />

      {/* Hero with Direct Phone & Quote Intro */}
      <section className="relative bg-slate-950 text-white py-16 sm:py-22 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/driveway.jpg"
            alt="Contact Crown Concrete Contractor Schertz TX"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/78 via-slate-950/52 to-slate-950/28" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-stone-300 flex items-center gap-2 mb-6">
            <Link href="/" className="body-link-dark">
              Home
            </Link>
            <span>/</span>
            <span className="text-stone-100">Contact Us</span>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
                <PhoneCall className="h-3.5 w-3.5" />
                <span>Call Directly or Request a Quote Online</span>
              </span>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
                Contact Crown Concrete Contractor Schertz
              </h1>
              <p className="text-base sm:text-lg text-stone-200 leading-relaxed">
                Whether you prefer a quick 90-second phone call to{" "}
                <a href={SITE_CONFIG.phoneHref} className="body-link-dark font-mono">
                  {SITE_CONFIG.phoneDisplay}
                </a>{" "}
                or submitting your concrete project details online below, we
                connect you fast with vetted, independent local concrete
                contractors serving Schertz, TX and nearby Tri-County cities.
              </p>
            </div>

            {/* Direct Tap-to-Call Box */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-amber-400/40 bg-slate-900/95 p-7 sm:p-8 shadow-2xl space-y-5 text-center">
                <p className="text-xs font-bold uppercase tracking-widest text-amber-400">
                  Direct Local Matching Line
                </p>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="flex w-full items-center justify-center gap-3 rounded-2xl bg-amber-500 px-6 py-5 text-2xl sm:text-3xl font-extrabold font-mono text-slate-950 shadow-xl shadow-amber-500/25 transition-all hover:bg-amber-400 active:scale-95"
                >
                  <PhoneCall className="h-7 w-7" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
                <div className="space-y-2 text-sm text-stone-300 pt-1">
                  <p className="inline-flex items-center gap-2">
                    <Clock className="h-4 w-4 text-amber-400" />
                    <span>{SITE_CONFIG.serviceHours}</span>
                  </p>
                  <p className="inline-flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-amber-400" />
                    <span>Schertz, TX {SITE_CONFIG.zip} • Tri-County Area</span>
                  </p>
                </div>
                <p className="text-xs text-stone-400 border-t border-slate-800 pt-4">
                  Free, no-obligation on-site quotes performed by independent
                  local concrete contractors.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content: Quote Form + 3-Step Matching + Interactive Google Map */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
        {/* Quote Form + 3-Step Process */}
        <MotionReveal className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7">
            <QuoteForm
              defaultCity="Schertz, TX"
              sourcePage="Contact Us Page"
              heading="Send Your Free Concrete Quote Request"
              subheading="Share your city, service type, and rough dimensions — we route your request immediately for local matching."
            />
          </div>

          <div className="lg:col-span-5 rounded-3xl border border-stone-200 bg-white p-6 sm:p-8 shadow-xs flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-700">
                <ShieldCheck className="h-4 w-4" />
                <span>What Happens Next</span>
              </div>
              <h2 className="font-display text-2xl font-extrabold text-slate-900">
                Fast 3-Step Local Matching
              </h2>
              <ol className="space-y-4 text-sm text-slate-700">
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-amber-400">
                    1
                  </span>
                  <span>
                    <strong>Call or Submit Online:</strong> Tell us whether you
                    need{" "}
                    <Link href="/services/concrete-driveways" className="body-link">
                      concrete driveways
                    </Link>
                    ,{" "}
                    <Link href="/services/concrete-patios" className="body-link">
                      concrete patios
                    </Link>
                    ,{" "}
                    <Link href="/services/concrete-slabs" className="body-link">
                      concrete slabs
                    </Link>
                    ,{" "}
                    <Link href="/services/concrete-repair" className="body-link">
                      concrete repair
                    </Link>
                    , or{" "}
                    <Link href="/services/commercial-concrete" className="body-link">
                      commercial concrete
                    </Link>
                    .
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-amber-400">
                    2
                  </span>
                  <span>
                    <strong>Local Contractor Match:</strong> We match your job
                    with an independent local contractor actively serving
                    Schertz and nearby Tri-County cities.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-amber-400">
                    3
                  </span>
                  <span>
                    <strong>On-Site Measurement &amp; Quote:</strong> The
                    contractor inspects your subgrade, drainage, and access in
                    person and provides a clear written estimate—zero obligation.
                  </span>
                </li>
              </ol>
            </div>

            <div className="rounded-2xl bg-stone-50 border border-stone-200 p-4 space-y-2 text-xs text-slate-600">
              <p className="font-bold text-slate-900">
                Municipal Permit Check for Schertz Properties:
              </p>
              <p>
                Planning a street apron, public sidewalk, or permitted building
                slab? Confirm municipal right-of-way guidelines via the{" "}
                <a
                  href="https://www.schertz.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="body-link inline-flex items-center gap-1"
                >
                  <span>City of Schertz</span>
                  <ExternalLink className="h-3 w-3" />
                </a>{" "}
                or ask your matched contractor during the walkthrough.
              </p>
            </div>
          </div>
        </MotionReveal>

        {/* Official Embedded Google Map */}
        <MotionReveal className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-md">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 px-6 py-4 bg-stone-50">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-amber-700" />
              <h2 className="font-display text-lg font-extrabold text-slate-900">
                Crown Concrete Contractor Schertz — Official Google Map
              </h2>
            </div>
            <a
              href={SITE_CONFIG.mapShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="body-link text-xs inline-flex items-center gap-1"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
          <div className="w-full h-[400px]">
            <iframe
              title="Crown Concrete Contractor Schertz Interactive Map"
              src={SITE_CONFIG.mapEmbedUrl}
              width="100%"
              height="400"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="block w-full h-full border-0"
            />
          </div>
        </MotionReveal>

        {/* When to Call + Caller Prep */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <WhenToCallCard
            title="When You Should Contact a Concrete Pro Right Away"
            signs={[
              "Deep driveway or sidewalk cracks are letting stormwater erode clay soil underneath the slab.",
              "Uneven sidewalk panels or sinking garage transitions have created obvious safety trip hazards.",
              "You received an HOA architectural deadline or municipal sidewalk repair notice.",
              "Backyard rain puddles are sloping backward toward your home's brick ledge or foundation.",
              "Heavy trucks have crushed a commercial dumpster pad, loading dock apron, or curb gutter.",
            ]}
          />
          <CallPrepChecklist
            title="6 Quick Details to Include in Your Request or Call"
            items={[
              "Your city & neighborhood (Schertz, Cibolo, Universal City, Selma, Live Oak, or New Braunfels).",
              "Project type (new pour, tear-out replacement, extension, repair, resurfacing, or commercial).",
              "Approximate dimensions in feet (even rough paced estimates work great).",
              "Whether old cracked concrete, asphalt, or tree roots need removal first.",
              "Any heavy load needs: diesel trucks, RV/boat trailers, hot tubs, pergolas, or steel shops.",
              "Backyard gate width (36\" single vs. double drive gate) or overhead clearance notes.",
            ]}
          />
        </div>

        {/* Service Coverage Links */}
        <MotionReveal className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-10 space-y-5">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-amber-700" />
            <h2 className="font-display text-2xl font-extrabold text-slate-900">
              Cities Covered From Our Schertz Dispatch
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            We serve Schertz (78154) plus every surrounding community in
            Guadalupe, Bexar, and Comal counties. View local city guides below
            or call{" "}
            <a href={SITE_CONFIG.phoneHref} className="body-link font-mono">
              {SITE_CONFIG.phoneDisplay}
            </a>{" "}
            directly:
          </p>
          <div className="flex flex-wrap gap-3 text-sm">
            <Link href="/" className="body-link">
              Schertz, TX (Home Hub)
            </Link>
            {ALL_LOCATIONS.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="body-link"
              >
                {loc.city}, {loc.state} ({loc.zipCodes})
              </Link>
            ))}
            <Link href="/locations" className="body-link">
              All Service Areas
            </Link>
            <Link href="/faq" className="body-link">
              Read Concrete FAQ
            </Link>
          </div>
        </MotionReveal>
      </section>
    </div>
  );
}
