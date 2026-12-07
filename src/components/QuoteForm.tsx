"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, PhoneCall, Send, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

const SERVICE_OPTIONS = [
  "Concrete Driveways",
  "Concrete Patios",
  "Stamped Concrete",
  "Concrete Slabs",
  "Concrete Foundations",
  "Concrete Repair",
  "Concrete Resurfacing",
  "Concrete Sidewalks",
  "Commercial Concrete",
  "Other Concrete Project",
];

const CITY_OPTIONS = [
  "Schertz, TX",
  "Cibolo, TX",
  "Universal City, TX",
  "Selma, TX",
  "Live Oak, TX",
  "New Braunfels, TX",
  "Converse / Nearby Area",
];

interface QuoteFormProps {
  defaultCity?: string;
  sourcePage: string;
  heading?: string;
  subheading?: string;
  variant?: "dark" | "light";
  compact?: boolean;
}

export function QuoteForm({
  defaultCity = "Schertz, TX",
  sourcePage,
  heading = "Request a Free Concrete Quote",
  subheading = "Share your project details below or call (726) 268-9261 for immediate local contractor matching.",
  variant = "light",
  compact = false,
}: QuoteFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState(
    CITY_OPTIONS.includes(defaultCity) ? defaultCity : "Schertz, TX"
  );
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [details, setDetails] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState("");

  const isDark = variant === "dark";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setErrorMessage("Please enter your name and phone number.");
      setStatus("error");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const payload = {
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        city,
        service,
        details: details.trim(),
        sourcePage,
        website,
      };

      const apiRes = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const apiData = await apiRes.json();

      if (!apiRes.ok) {
        throw new Error(apiData.error || "Unable to submit your request.");
      }

      // If no server SMTP/Resend keys are configured yet, relay directly via FormSubmit to Fndpros@gmail.com
      if (apiData.useFormSubmit) {
        const fsRes = await fetch(
          `https://formsubmit.co/ajax/${encodeURIComponent(
            apiData.recipient || SITE_CONFIG.notificationEmail
          )}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              _subject:
                apiData.subject ||
                `New Concrete Quote Request: ${service} in ${city}`,
              _template: "table",
              _captcha: "false",
              _replyto: email.trim() || undefined,
              Name: name.trim(),
              Phone: phone.trim(),
              Email: email.trim() || "Not provided",
              Location: city,
              Service: service,
              Source_Page: sourcePage,
              Project_Details: details.trim() || "Not provided",
            }),
          }
        );

        if (!fsRes.ok) {
          throw new Error(
            `Email delivery service returned an error. Please call ${SITE_CONFIG.phoneDisplay} directly.`
          );
        }
      }

      setStatus("success");
      setName("");
      setPhone("");
      setEmail("");
      setDetails("");
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : `Something went wrong. Please call ${SITE_CONFIG.phoneDisplay} directly.`
      );
      setStatus("error");
    }
  }

  const wrapperClass = isDark
    ? "rounded-3xl border border-slate-700/85 bg-slate-900/92 text-white shadow-2xl backdrop-blur-md"
    : "rounded-3xl border border-stone-200 bg-white text-slate-900 shadow-lg";

  const labelClass = isDark
    ? "block text-xs font-bold uppercase tracking-wider text-stone-300 mb-1.5"
    : "block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5";

  const inputClass = isDark
    ? "w-full rounded-xl border border-slate-700 bg-slate-950/90 px-3.5 py-2.5 text-sm text-white placeholder:text-stone-500 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/30"
    : "w-full rounded-xl border border-stone-300 bg-stone-50/70 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20";

  return (
    <div className={`${wrapperClass} ${compact ? "p-5 sm:p-6" : "p-6 sm:p-8"}`}>
      {status === "success" ? (
        <div className="py-6 text-center space-y-4">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-500 ring-1 ring-emerald-500/30">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h3
            className={`font-display text-2xl font-extrabold ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            Quote Request Sent!
          </h3>
          <p
            className={`text-sm leading-relaxed max-w-md mx-auto ${
              isDark ? "text-stone-300" : "text-slate-600"
            }`}
          >
            Thank you for contacting {SITE_CONFIG.brandName}. Your project
            details have been forwarded for local contractor matching in{" "}
            <strong>{city}</strong>. Need faster assistance? Call us directly:
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-extrabold text-slate-950 hover:bg-amber-400 transition-colors"
            >
              <PhoneCall className="h-4 w-4" />
              <span className="font-mono">{SITE_CONFIG.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className={`rounded-xl px-5 py-3 text-xs font-bold underline underline-offset-4 cursor-pointer ${
                isDark ? "text-amber-300 hover:text-amber-200" : "text-amber-800 hover:text-amber-950"
              }`}
            >
              Submit Another Request
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="space-y-1.5 border-b pb-3.5 border-current/10">
            <div className="flex items-center justify-between gap-2">
              <span
                className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider ${
                  isDark ? "text-amber-400" : "text-amber-700"
                }`}
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Free, No-Obligation Estimate</span>
              </span>
              <a
                href={SITE_CONFIG.phoneHref}
                className={`text-xs font-mono font-bold underline underline-offset-4 ${
                  isDark ? "text-amber-300 hover:text-amber-200" : "text-amber-700 hover:text-amber-900"
                }`}
              >
                {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
            <h2
              className={`font-display font-extrabold tracking-tight ${
                compact ? "text-xl" : "text-2xl"
              } ${isDark ? "text-white" : "text-slate-900"}`}
            >
              {heading}
            </h2>
            <p
              className={`text-xs sm:text-sm leading-relaxed ${
                isDark ? "text-stone-300" : "text-slate-600"
              }`}
            >
              {subheading}
            </p>
          </div>

          {/* Honeypot field for bots */}
          <input
            type="text"
            name="website"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label htmlFor={`name-${sourcePage}`} className={labelClass}>
                Full Name *
              </label>
              <input
                id={`name-${sourcePage}`}
                name="name"
                type="text"
                required
                placeholder="John Martinez"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor={`phone-${sourcePage}`} className={labelClass}>
                Phone Number *
              </label>
              <input
                id={`phone-${sourcePage}`}
                name="phone"
                type="tel"
                required
                placeholder="(210) 555-0192"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label htmlFor={`email-${sourcePage}`} className={labelClass}>
                Email Address
              </label>
              <input
                id={`email-${sourcePage}`}
                name="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor={`city-${sourcePage}`} className={labelClass}>
                City / Location *
              </label>
              <select
                id={`city-${sourcePage}`}
                name="city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className={inputClass}
              >
                {CITY_OPTIONS.map((opt) => (
                  <option key={opt} value={opt} className="text-slate-900">
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor={`service-${sourcePage}`} className={labelClass}>
              Concrete Service Needed *
            </label>
            <select
              id={`service-${sourcePage}`}
              name="service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className={inputClass}
            >
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt} className="text-slate-900">
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor={`details-${sourcePage}`} className={labelClass}>
              Project Details &amp; Rough Size
            </label>
            <textarea
              id={`details-${sourcePage}`}
              name="details"
              rows={compact ? 2 : 3}
              placeholder="e.g., 20x35 driveway tear-out & replacement, 14x24 stamped patio extension, or sidewalk panel repair..."
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              className={inputClass}
            />
          </div>

          {status === "error" && errorMessage && (
            <div className="rounded-xl border border-red-400/40 bg-red-500/15 px-3.5 py-2.5 text-xs font-medium text-red-200 sm:text-sm">
              <span className={isDark ? "text-red-200" : "text-red-700"}>
                {errorMessage}
              </span>
            </div>
          )}

          <button
            type="submit"
            disabled={status === "submitting"}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-3.5 text-sm sm:text-base font-extrabold text-slate-950 shadow-lg shadow-amber-500/20 transition-all hover:bg-amber-400 disabled:opacity-60 cursor-pointer"
          >
            {status === "submitting" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Sending Request...</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                <span>Get My Free Concrete Quote</span>
              </>
            )}
          </button>

          <p
            className={`text-[11px] leading-relaxed text-center ${
              isDark ? "text-stone-400" : "text-slate-500"
            }`}
          >
            By submitting, you agree to be contacted by independent local
            concrete contractors matched to your request. Prefer to talk now?
            Call{" "}
            <a
              href={SITE_CONFIG.phoneHref}
              className={isDark ? "body-link-dark font-mono" : "body-link font-mono"}
            >
              {SITE_CONFIG.phoneDisplay}
            </a>
            .
          </p>
        </form>
      )}
    </div>
  );
}
