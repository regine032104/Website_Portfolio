import { NextResponse, type NextRequest } from "next/server";
import { validateContact, type ContactInput } from "@/lib/contact-validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Contact form endpoint.
 * 1. Rejects cross-site posts, bots (honeypot + minimum fill time) and bursts from one address.
 * 2. Validates on the server.
 * 3. Stores the message in Supabase (insert-only table) and, if configured, emails a notification via Resend.
 * Success is reported only when the message was stored or delivered.
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

function sameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true; // same-origin fetches from some browsers omit Origin on POST; other checks still apply
  try {
    return new URL(origin).host === req.headers.get("host");
  } catch {
    return false;
  }
}

const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

async function storeInSupabase(data: ContactInput, userAgent: string | null): Promise<boolean> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return false;
  const res = await fetch(`${url}/rest/v1/contact_messages`, {
    method: "POST",
    headers: { apikey: key, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify({
      full_name: data.fullName,
      email: data.email,
      subject: data.subject,
      message: data.message,
      user_agent: userAgent?.slice(0, 400) ?? null,
    }),
    cache: "no-store",
  });
  if (!res.ok) console.error("Contact: Supabase insert failed", res.status, await res.text().catch(() => ""));
  return res.ok;
}

async function sendEmail(data: ContactInput): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) return false;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
      to: [to],
      reply_to: data.email,
      subject: `Portfolio message: ${data.subject}`,
      text: `From: ${data.fullName} <${data.email}>\nSubject: ${data.subject}\n\n${data.message}`,
      html: `<p><strong>From:</strong> ${escapeHtml(data.fullName)} &lt;${escapeHtml(data.email)}&gt;</p><p><strong>Subject:</strong> ${escapeHtml(data.subject)}</p><p style="white-space:pre-wrap">${escapeHtml(data.message)}</p>`,
    }),
    cache: "no-store",
  });
  if (!res.ok) console.error("Contact: Resend failed", res.status, await res.text().catch(() => ""));
  return res.ok;
}

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return NextResponse.json({ ok: false, message: "Request not allowed." }, { status: 403 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, message: "Too many messages in a short time. Please wait a few minutes and try again." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  // Spam checks: honeypot must be empty and the form must not be submitted implausibly fast.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: false, message: "Your message could not be sent." }, { status: 400 });
  }
  if (typeof body.elapsedMs !== "number" || body.elapsedMs < 2500) {
    return NextResponse.json({ ok: false, message: "That was quick! Please review your message and send it again." }, { status: 400 });
  }

  const data: ContactInput = {
    fullName: String(body.fullName ?? "").trim(),
    email: String(body.email ?? "").trim(),
    subject: String(body.subject ?? "").trim(),
    message: String(body.message ?? "").trim(),
  };
  const errors = validateContact(data);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, message: "Please correct the highlighted fields.", errors }, { status: 422 });
  }

  const configured = Boolean((process.env.SUPABASE_URL && process.env.SUPABASE_PUBLISHABLE_KEY) || (process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL));
  if (!configured) {
    console.error("Contact: no delivery method configured (set SUPABASE_* or RESEND_API_KEY + CONTACT_TO_EMAIL)");
    return NextResponse.json({ ok: false, message: "The contact form is temporarily unavailable." }, { status: 503 });
  }

  try {
    const [stored, emailed] = await Promise.all([
      storeInSupabase(data, req.headers.get("user-agent")).catch(() => false),
      sendEmail(data).catch(() => false),
    ]);
    if (stored || emailed) {
      return NextResponse.json({ ok: true, message: "Thank you! Your message has been received. I'll get back to you soon." });
    }
  } catch (err) {
    console.error("Contact: unexpected error", err);
  }
  return NextResponse.json({ ok: false, message: "Your message could not be delivered right now. Please try again in a moment." }, { status: 502 });
}
