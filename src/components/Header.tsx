"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ChevronDown,
  MapPin,
  Menu,
  PhoneCall,
  ShieldCheck,
  Wrench,
  X,
} from "lucide-react";
import { CrownLogo } from "./CrownLogo";
import { MAIN_NAV, SITE_CONFIG } from "@/lib/site-config";

const SERVICE_SUBMENU = [
  {
    label: "Concrete Driveways",
    tag: "New Pours, Replacements & Extensions",
    href: "/services/concrete-driveways",
  },
  {
    label: "Concrete Patios",
    tag: "Outdoor Living Slabs & Extensions",
    href: "/services/concrete-patios",
  },
  {
    label: "Stamped Concrete",
    tag: "Stone, Slate & Textured Finishes",
    href: "/services/stamped-concrete",
  },
  {
    label: "Concrete Slabs",
    tag: "Garages, Workshops & Equipment Pads",
    href: "/services/concrete-slabs",
  },
  {
    label: "Concrete Foundations",
    tag: "Post-Tension & Engineered Footings",
    href: "/services/concrete-foundations",
  },
  {
    label: "Concrete Repair",
    tag: "Crack Stabilization & Leveling",
    href: "/services/concrete-repair",
  },
  {
    label: "Concrete Resurfacing",
    tag: "Polymer Overlays & Cool Decks",
    href: "/services/concrete-resurfacing",
  },
  {
    label: "Concrete Sidewalks",
    tag: "Walkways & ADA-Compliant Paths",
    href: "/services/concrete-sidewalks",
  },
  {
    label: "Commercial Concrete",
    tag: "Parking Lots, Curbs & Industrial",
    href: "/services/commercial-concrete",
  },
] as const;

const LOCATION_SUBMENU = [
  {
    label: "Cibolo, TX",
    tag: "ZIP 78108 • Guadalupe County",
    href: "/locations/cibolo-tx",
  },
  {
    label: "Universal City, TX",
    tag: "ZIP 78148 • Bexar County",
    href: "/locations/universal-city-tx",
  },
  {
    label: "Selma, TX",
    tag: "ZIP 78154 • Tri-County I-35",
    href: "/locations/selma-tx",
  },
  {
    label: "Live Oak, TX",
    tag: "ZIP 78233 • Bexar County",
    href: "/locations/live-oak-tx",
  },
  {
    label: "New Braunfels, TX",
    tag: "ZIP 78130 & 78132 • Comal/Guadalupe",
    href: "/locations/new-braunfels-tx",
  },
] as const;

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopMenu, setDesktopMenu] = useState<"services" | "locations" | null>(
    null
  );
  const [mobileSubmenu, setMobileSubmenu] = useState<
    "services" | "locations" | null
  >(null);
  const navRef = useRef<HTMLElement>(null);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDesktopMenu(null);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setDesktopMenu(null);
      }
    };
    window.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const navLinkClass = (active: boolean) =>
    `rounded-lg px-3.5 py-2 text-sm font-semibold transition-all duration-200 ${
      active
        ? "bg-amber-100 text-amber-900 underline decoration-amber-600 decoration-2 underline-offset-4 shadow-xs"
        : "text-slate-700 hover:bg-amber-50 hover:text-amber-800 hover:underline hover:decoration-amber-500 hover:decoration-2 hover:underline-offset-4"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/90 bg-white/95 backdrop-blur-md">
      {/* Top urgency & service area strip */}
      <div className="bg-slate-950 text-stone-200 text-xs py-2 px-4">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-3.5 w-3.5 text-amber-400 shrink-0" />
            <span>
              Serving Schertz, Cibolo, Universal City, Selma, Live Oak &amp; New
              Braunfels, TX
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline text-stone-400">
              {SITE_CONFIG.serviceHours}
            </span>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-1.5 font-mono font-bold text-amber-400 underline decoration-amber-400/70 underline-offset-4 hover:text-amber-300"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              <span>Call Now: {SITE_CONFIG.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" aria-label={SITE_CONFIG.brandName} className="shrink-0">
          <CrownLogo variant="light" />
        </Link>

        {/* Desktop Links with Services & Locations Submenus */}
        <nav
          ref={navRef}
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-1"
        >
          {MAIN_NAV.map((item) => {
            const active = isActive(item.href);

            if (item.href === "/services") {
              const isOpen = desktopMenu === "services";
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setDesktopMenu("services")}
                  onMouseLeave={() => setDesktopMenu(null)}
                >
                  <div className="inline-flex items-center">
                    <Link
                      href="/services"
                      aria-current={active ? "page" : undefined}
                      onClick={() => setDesktopMenu(null)}
                      className={`${navLinkClass(active)} inline-flex items-center gap-1 pr-2`}
                    >
                      <span>{item.label}</span>
                    </Link>
                    <button
                      type="button"
                      aria-label="Toggle Services submenu"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setDesktopMenu(isOpen ? null : "services")
                      }
                      className={`-ml-1.5 rounded-r-lg p-1.5 text-slate-600 hover:text-amber-800 transition-colors cursor-pointer ${
                        active ? "text-amber-900" : ""
                      }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-amber-700" : ""
                        }`}
                      />
                    </button>
                  </div>

                  {isOpen && (
                    <div className="absolute left-1/2 top-full z-50 w-[560px] -translate-x-1/2 pt-2">
                      <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-2xl ring-1 ring-slate-900/5">
                        <div className="flex items-center justify-between border-b border-stone-100 pb-3 mb-3 px-2">
                          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                            <Wrench className="h-3.5 w-3.5 text-amber-700" />
                            <span>9 Specialized Concrete Services</span>
                          </div>
                          <Link
                            href="/services"
                            onClick={() => setDesktopMenu(null)}
                            className="body-link text-xs inline-flex items-center gap-1"
                          >
                            <span>All Services</span>
                            <ArrowRight className="h-3 w-3" />
                          </Link>
                        </div>
                        <div className="grid grid-cols-2 gap-1.5">
                          {SERVICE_SUBMENU.map((sub) => {
                            const subActive = pathname === sub.href;
                            return (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                onClick={() => setDesktopMenu(null)}
                                className={`rounded-xl px-3 py-2.5 transition-colors ${
                                  subActive
                                    ? "bg-amber-100 text-amber-950"
                                    : "hover:bg-amber-50/90 text-slate-800"
                                }`}
                              >
                                <div
                                  className={`text-sm font-bold ${
                                    subActive
                                      ? "text-amber-900 underline decoration-amber-600 underline-offset-4"
                                      : "text-slate-900"
                                  }`}
                                >
                                  {sub.label}
                                </div>
                                <div className="text-[11px] text-slate-500 mt-0.5">
                                  {sub.tag}
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            if (item.href === "/locations") {
              const isOpen = desktopMenu === "locations";
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setDesktopMenu("locations")}
                  onMouseLeave={() => setDesktopMenu(null)}
                >
                  <div className="inline-flex items-center">
                    <Link
                      href="/locations"
                      aria-current={active ? "page" : undefined}
                      onClick={() => setDesktopMenu(null)}
                      className={`${navLinkClass(active)} inline-flex items-center gap-1 pr-2`}
                    >
                      <span>{item.label}</span>
                    </Link>
                    <button
                      type="button"
                      aria-label="Toggle Locations submenu"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setDesktopMenu(isOpen ? null : "locations")
                      }
                      className={`-ml-1.5 rounded-r-lg p-1.5 text-slate-600 hover:text-amber-800 transition-colors cursor-pointer ${
                        active ? "text-amber-900" : ""
                      }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-amber-700" : ""
                        }`}
                      />
                    </button>
                  </div>

                  {isOpen && (
                    <div className="absolute left-1/2 top-full z-50 w-[340px] -translate-x-1/2 pt-2">
                      <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-2xl ring-1 ring-slate-900/5">
                        <div className="flex items-center justify-between border-b border-stone-100 pb-3 mb-2.5 px-2">
                          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                            <MapPin className="h-3.5 w-3.5 text-amber-700" />
                            <span>Nearby Markets</span>
                          </div>
                          <Link
                            href="/locations"
                            onClick={() => setDesktopMenu(null)}
                            className="body-link text-xs inline-flex items-center gap-1"
                          >
                            <span>All Areas</span>
                            <ArrowRight className="h-3 w-3" />
                          </Link>
                        </div>
                        <div className="flex flex-col gap-1">
                          {LOCATION_SUBMENU.map((sub) => {
                            const subActive = pathname === sub.href;
                            return (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                onClick={() => setDesktopMenu(null)}
                                className={`rounded-xl px-3 py-2.5 transition-colors ${
                                  subActive
                                    ? "bg-amber-100 text-amber-950"
                                    : "hover:bg-amber-50/90 text-slate-800"
                                }`}
                              >
                                <div
                                  className={`text-sm font-bold ${
                                    subActive
                                      ? "text-amber-900 underline decoration-amber-600 underline-offset-4"
                                      : "text-slate-900"
                                  }`}
                                >
                                  {sub.label}
                                </div>
                                <div className="text-[11px] text-slate-500 mt-0.5">
                                  {sub.tag}
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={navLinkClass(active)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Phone CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex items-center gap-2.5 rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-amber-900/15 transition-all duration-200 hover:bg-amber-700 hover:-translate-y-0.5 active:translate-y-0"
          >
            <PhoneCall className="h-4 w-4 animate-pulse" />
            <span className="font-mono tracking-tight">
              {SITE_CONFIG.phoneDisplay}
            </span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex md:hidden items-center gap-1.5 rounded-lg bg-amber-600 px-3 py-2 text-xs font-bold text-white shadow-xs"
            aria-label={`Call ${SITE_CONFIG.phoneDisplay}`}
          >
            <PhoneCall className="h-3.5 w-3.5" />
            <span>Call</span>
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-stone-200 p-2 text-slate-800 hover:bg-stone-100"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown with Expandable Services & Locations Submenus */}
      {mobileOpen && (
        <div className="border-t border-stone-200 bg-white px-4 pb-5 pt-3 lg:hidden shadow-lg max-h-[82vh] overflow-y-auto">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {MAIN_NAV.map((item) => {
              const active = isActive(item.href);

              if (item.href === "/services") {
                const expanded = mobileSubmenu === "services";
                return (
                  <div key={item.href} className="rounded-xl border border-stone-100">
                    <div className="flex items-center justify-between">
                      <Link
                        href="/services"
                        onClick={() => setMobileOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`flex-1 rounded-l-xl px-4 py-2.5 text-base font-semibold ${
                          active
                            ? "bg-amber-100 text-amber-950 underline decoration-amber-600 decoration-2 underline-offset-4"
                            : "text-slate-700 hover:bg-stone-100"
                        }`}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-label="Expand Services submenu"
                        aria-expanded={expanded}
                        onClick={() =>
                          setMobileSubmenu(expanded ? null : "services")
                        }
                        className="px-3.5 py-2.5 text-slate-600 hover:text-amber-800"
                      >
                        <ChevronDown
                          className={`h-5 w-5 transition-transform duration-200 ${
                            expanded ? "rotate-180 text-amber-700" : ""
                          }`}
                        />
                      </button>
                    </div>
                    {expanded && (
                      <div className="border-t border-stone-100 bg-stone-50/80 px-3 py-2 flex flex-col gap-1">
                        {SERVICE_SUBMENU.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={() => setMobileOpen(false)}
                            className={`rounded-lg px-3 py-2 text-sm font-medium ${
                              pathname === sub.href
                                ? "bg-amber-100 text-amber-950 font-bold underline decoration-amber-600 underline-offset-4"
                                : "text-slate-700 hover:bg-amber-50"
                            }`}
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              if (item.href === "/locations") {
                const expanded = mobileSubmenu === "locations";
                return (
                  <div key={item.href} className="rounded-xl border border-stone-100">
                    <div className="flex items-center justify-between">
                      <Link
                        href="/locations"
                        onClick={() => setMobileOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`flex-1 rounded-l-xl px-4 py-2.5 text-base font-semibold ${
                          active
                            ? "bg-amber-100 text-amber-950 underline decoration-amber-600 decoration-2 underline-offset-4"
                            : "text-slate-700 hover:bg-stone-100"
                        }`}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-label="Expand Locations submenu"
                        aria-expanded={expanded}
                        onClick={() =>
                          setMobileSubmenu(expanded ? null : "locations")
                        }
                        className="px-3.5 py-2.5 text-slate-600 hover:text-amber-800"
                      >
                        <ChevronDown
                          className={`h-5 w-5 transition-transform duration-200 ${
                            expanded ? "rotate-180 text-amber-700" : ""
                          }`}
                        />
                      </button>
                    </div>
                    {expanded && (
                      <div className="border-t border-stone-100 bg-stone-50/80 px-3 py-2 flex flex-col gap-1">
                        {LOCATION_SUBMENU.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={() => setMobileOpen(false)}
                            className={`rounded-lg px-3 py-2 text-sm font-medium ${
                              pathname === sub.href
                                ? "bg-amber-100 text-amber-950 font-bold underline decoration-amber-600 underline-offset-4"
                                : "text-slate-700 hover:bg-amber-50"
                            }`}
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-lg px-4 py-2.5 text-base font-semibold transition-colors ${
                    active
                      ? "bg-amber-100 text-amber-950 underline decoration-amber-600 decoration-2 underline-offset-4"
                      : "text-slate-700 hover:bg-stone-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 pt-4 border-t border-stone-200">
            <a
              href={SITE_CONFIG.phoneHref}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-600 px-5 py-3.5 text-base font-bold text-white shadow-md"
            >
              <PhoneCall className="h-5 w-5" />
              <span>Tap to Call {SITE_CONFIG.phoneDisplay}</span>
            </a>
            <p className="mt-2 text-center text-xs text-slate-500">
              Phone-Only Service — Direct Local Concrete Estimates, Zero Forms
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
