import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { SITE_CONFIG } from "@/lib/site-config";

interface QuotePayload {
  name?: string;
  phone?: string;
  email?: string;
  city?: string;
  service?: string;
  details?: string;
  sourcePage?: string;
  website?: string; // honeypot
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as QuotePayload;

    // Silent drop for spam bots filling hidden honeypot
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, delivered: true, provider: "filtered" });
    }

    const name = (body.name || "").trim();
    const phone = (body.phone || "").trim();
    const email = (body.email || "").trim();
    const city = (body.city || "Schertz, TX").trim();
    const service = (body.service || "General Concrete Project").trim();
    const details = (body.details || "").trim();
    const sourcePage = (body.sourcePage || "Website").trim();

    if (!name || !phone) {
      return NextResponse.json(
        { ok: false, error: "Please provide your name and phone number." },
        { status: 400 }
      );
    }

    const recipient = process.env.QUOTE_TO_EMAIL || SITE_CONFIG.notificationEmail;
    const subject = `New Concrete Quote Request: ${service} in ${city} (${name})`;
    const submittedAt = new Date().toLocaleString("en-US", {
      timeZone: "America/Chicago",
    });

    const plainText = [
      `New Quote Request — ${SITE_CONFIG.brandName}`,
      `--------------------------------------------------`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email || "Not provided"}`,
      `Location: ${city}`,
      `Service Needed: ${service}`,
      `Source Page: ${sourcePage}`,
      `Submitted (CST): ${submittedAt}`,
      ``,
      `Project Details:`,
      details || "No additional details provided.",
    ].join("\n");

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #0f172a;">
        <div style="background: #0f172a; color: #ffffff; padding: 20px 24px; border-radius: 12px 12px 0 0;">
          <p style="margin: 0; font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; color: #fbbf24; font-weight: bold;">
            ${escapeHtml(SITE_CONFIG.brandName)}
          </p>
          <h2 style="margin: 6px 0 0; font-size: 20px;">New Free Quote Request</h2>
        </div>
        <div style="border: 1px solid #e2e8f0; border-top: none; padding: 24px; border-radius: 0 0 12px 12px; background: #ffffff;">
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr><td style="padding: 8px 0; color: #64748b; width: 140px;"><strong>Name</strong></td><td style="padding: 8px 0;">${escapeHtml(name)}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;"><strong>Phone</strong></td><td style="padding: 8px 0;"><a href="tel:${escapeHtml(phone)}" style="color: #b45309; font-weight: bold;">${escapeHtml(phone)}</a></td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;"><strong>Email</strong></td><td style="padding: 8px 0;">${escapeHtml(email || "Not provided")}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;"><strong>City / Area</strong></td><td style="padding: 8px 0;">${escapeHtml(city)}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;"><strong>Service</strong></td><td style="padding: 8px 0;">${escapeHtml(service)}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;"><strong>Source Page</strong></td><td style="padding: 8px 0;">${escapeHtml(sourcePage)}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;"><strong>Time (CST)</strong></td><td style="padding: 8px 0;">${escapeHtml(submittedAt)}</td></tr>
          </table>
          <div style="margin-top: 16px; padding: 14px; background: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0;">
            <strong style="display: block; margin-bottom: 6px; font-size: 13px; color: #475569;">Project Details</strong>
            <p style="margin: 0; font-size: 14px; line-height: 1.5; white-space: pre-wrap;">${escapeHtml(details || "No additional details provided.")}</p>
          </div>
        </div>
      </div>
    `;

    // Option 1: Resend API if RESEND_API_KEY is configured
    if (process.env.RESEND_API_KEY) {
      const resendFrom =
        process.env.RESEND_FROM_EMAIL ||
        "Crown Concrete Schertz <onboarding@resend.dev>";

      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: resendFrom,
          to: [recipient],
          reply_to: email || undefined,
          subject,
          text: plainText,
          html: htmlBody,
        }),
      });

      if (resendRes.ok) {
        return NextResponse.json({
          ok: true,
          delivered: true,
          provider: "resend",
        });
      }
    }

    // Option 2: SMTP via Nodemailer (e.g., Gmail App Password) if configured
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: process.env.SMTP_SECURE === "true",
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: process.env.SMTP_FROM || `"${SITE_CONFIG.brandName}" <${process.env.SMTP_USER}>`,
        to: recipient,
        replyTo: email || undefined,
        subject,
        text: plainText,
        html: htmlBody,
      });

      return NextResponse.json({
        ok: true,
        delivered: true,
        provider: "smtp",
      });
    }

    // Option 3: Zero-config fallback — instruct client to relay via FormSubmit AJAX directly to Fndpros@gmail.com
    return NextResponse.json({
      ok: true,
      delivered: false,
      useFormSubmit: true,
      recipient,
      subject,
    });
  } catch (err) {
    console.error("Quote API error:", err);
    return NextResponse.json(
      { ok: false, error: "Could not process your request. Please call (726) 268-9261." },
      { status: 500 }
    );
  }
}
