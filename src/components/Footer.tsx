import React from "react";
import Link from "next/link";
import { Clock, ExternalLink, MapPin, PhoneCall, ShieldAlert } from "lucide-react";
import { CrownLogo } from "./CrownLogo";
import { MAIN_NAV, SITE_CONFIG } from "@/lib/site-config";

const FOOTER_SERVICES = [
  { label: "Concrete Driveways", href: "/services/concrete-driveways" },
  { label: "Concrete Patios", href: "/services/concrete-patios" },
  { label: "Stamped Concrete", href: "/services/stamped-concrete" },
  { label: "Concrete Slabs", href: "/services/concrete-slabs" },
  { label: "Concrete Foundations", href: "/services/concrete-foundations" },
  { label: "Concrete Repair", href: "/services/concrete-repair" },
  { label: "Concrete Resurfacing", href: "/services/concrete-resurfacing" },
  { label: "Concrete Sidewalks", href: "/services/concrete-sidewalks" },
  { label: "Commercial Concrete", href: "/services/commercial-concrete" },
];

const FOOTER_LOCATIONS = [
  { label: "Schertz, TX (Home Hub)", href: "/" },
  { label: "Cibolo, TX", href: "/locations/cibolo-tx" },
  { label: "Universal City, TX", href: "/locations/universal-city-tx" },
  { label: "Selma, TX", href: "/locations/selma-tx" },
  { label: "Live Oak, TX", href: "/locations/live-oak-tx" },
  { label: "New Braunfels, TX", href: "/locations/new-braunfels-tx" },
];

export function Footer() {
  return (
    <footer className="bg-slate-950 text-stone-300 border-t border-slate-800 pb-24 lg:pb-10">
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand & Direct Phone Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" aria-label={SITE_CONFIG.brandName}>
              <CrownLogo variant="dark" />
            </Link>
            <p className="text-sm leading-relaxed text-stone-400">
              Fast, phone-only local concrete contractor matching for homeowners,
              builders, and commercial properties across Schertz, TX and the
              Northeast San Antonio I-35 corridor. No forms, no waiting — just
              one quick call to speak directly with a local concrete specialist.
            </p>

            <div className="rounded-2xl border border-amber-500/30 bg-slate-900/90 p-5 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-400">
                Speak Directly to a Local Specialist
              </div>
              <a
                href={SITE_CONFIG.phoneHref}
                className="flex items-center justify-center gap-2.5 rounded-xl bg-amber-500 px-5 py-3.5 text-base font-extrabold text-slate-950 shadow-lg transition-all hover:bg-amber-400"
              >
                <PhoneCall className="h-5 w-5" />
                <span className="font-mono">{SITE_CONFIG.phoneDisplay}</span>
              </a>
              <div className="flex items-center gap-2 text-xs text-stone-400">
                <Clock className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                <span>{SITE_CONFIG.serviceHours}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-stone-400">
                <MapPin className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                <span>Schertz, TX {SITE_CONFIG.zip} &amp; Surrounding Tri-County Area</span>
              </div>
            </div>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Concrete Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_SERVICES.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-stone-300 underline decoration-amber-500/40 underline-offset-4 transition-colors hover:text-amber-400 hover:decoration-amber-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas & Quick Links Column */}
          <div className="lg:col-span-2 space-y-6">
            <div className="space-y-4">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                Service Areas
              </h3>
              <ul className="space-y-2.5 text-sm">
                {FOOTER_LOCATIONS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-stone-300 underline decoration-amber-500/40 underline-offset-4 transition-colors hover:text-amber-400 hover:decoration-amber-400"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 pt-2 border-t border-slate-800">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                Quick Pages
              </h3>
              <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
                {MAIN_NAV.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-stone-300 underline decoration-amber-500/40 underline-offset-4 hover:text-amber-400"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Visible Interactive Google Map Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                Our Schertz, TX Service Map
              </h3>
              <a
                href={SITE_CONFIG.mapShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-amber-400 underline underline-offset-4 hover:text-amber-300"
              >
                <span>Open Google Maps</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <div className="overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-xl">
              <iframe
                title="Crown Concrete Contractor Schertz Location Map"
                src={SITE_CONFIG.mapEmbedUrl}
                width="100%"
                height="260"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block w-full border-0"
              />
            </div>
            <p className="text-xs text-stone-400 leading-relaxed">
              Pinned at{" "}
              <a
                href={SITE_CONFIG.mapShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="body-link-dark"
              >
                Crown Concrete Contractor Schertz on Google Maps
              </a>{" "}
              (Schertz, TX 78154). Dispatching independent local crews across
              Guadalupe, Bexar, and Comal counties.
            </p>
          </div>
        </div>

        {/* Disclosure & Copyright */}
        <div className="mt-12 border-t border-slate-800 pt-7 space-y-4">
          <div className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-xs leading-relaxed text-stone-400">
            <ShieldAlert className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
            <p>
              <strong className="text-stone-200">Service Disclosure:</strong>{" "}
              {SITE_CONFIG.disclosure}
            </p>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 text-xs text-stone-500 sm:flex-row">
            <p>
              &copy; {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights
              reserved.
            </p>
            <div className="flex items-center gap-4">
              <Link href="/sitemap.xml" className="hover:text-amber-400 underline underline-offset-4">
                XML Sitemap
              </Link>
              <Link href="/faq" className="hover:text-amber-400 underline underline-offset-4">
                FAQ
              </Link>
              <Link href="/contact" className="hover:text-amber-400 underline underline-offset-4">
                Phone Directory &amp; Map
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
