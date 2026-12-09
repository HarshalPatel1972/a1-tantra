import { NextRequest, NextResponse } from "next/server";

type SubmissionType = "lead" | "booking" | "contact" | "newsletter" | "journey";

interface RateEntry {
  timestamps: number[];
}

const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 6;
const rateLimitMap = new Map<string, RateEntry>();

const NAME_REGEX = /^[a-zA-Z\s\-']{2,60}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[6-9]\d{9}$/;

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\r\n\t]+/g, " ").trim().slice(0, maxLength);
}

function sanitizeMultiline(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\r/g, "").trim().slice(0, maxLength);
}

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip) || { timestamps: [] };
  entry.timestamps = entry.timestamps.filter((ts) => now - ts < RATE_WINDOW_MS);

  if (entry.timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    rateLimitMap.set(ip, entry);
    return true;
  }

  entry.timestamps.push(now);
  rateLimitMap.set(ip, entry);

  // Prevent unbounded memory growth across long-lived processes
  if (rateLimitMap.size > 1000) {
    for (const [key, val] of rateLimitMap.entries()) {
      if (val.timestamps.every((ts) => now - ts >= RATE_WINDOW_MS)) {
        rateLimitMap.delete(key);
      }
    }
  }

  return false;
}

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please wait a few minutes before trying again." },
        { status: 429 }
      );
    }

    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    if (!body || typeof body !== "object") {
      return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
    }

    // Honeypot check: bots filling hidden field get a silent 200 without forwarding
    const honeypot = sanitizeText(body.website, 100);
    if (honeypot.length > 0) {
      return NextResponse.json({ ok: true, mode: "ignored" }, { status: 200 });
    }

    const type = sanitizeText(body.type, 20) as SubmissionType;
    const fromName = sanitizeText(body.from_name, 80);
    const fromEmail = sanitizeText(body.from_email, 120);
    const phone = sanitizeText(body.phone, 20);
    const subject = sanitizeText(body.subject, 140) || "New Message from A1 Tantra";
    const message = sanitizeMultiline(body.message, 2500);

    if (!["lead", "booking", "contact", "newsletter", "journey"].includes(type)) {
      return NextResponse.json({ ok: false, error: "Invalid submission type." }, { status: 400 });
    }

    if (type === "lead" || type === "booking") {
      if (!NAME_REGEX.test(fromName)) {
        return NextResponse.json({ ok: false, error: "Please enter a valid name." }, { status: 400 });
      }
      if (!PHONE_REGEX.test(phone)) {
        return NextResponse.json(
          { ok: false, error: "Please enter a valid 10-digit Indian WhatsApp number." },
          { status: 400 }
        );
      }
    } else if (type === "newsletter") {
      if (!EMAIL_REGEX.test(fromEmail)) {
        return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
      }
    } else {
      if (!NAME_REGEX.test(fromName)) {
        return NextResponse.json({ ok: false, error: "Please enter a valid name." }, { status: 400 });
      }
      if (!EMAIL_REGEX.test(fromEmail)) {
        return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
      }
      if (message.length < 3) {
        return NextResponse.json({ ok: false, error: "Please enter a message." }, { status: 400 });
      }
    }

    // Prefer private server-side EmailJS delivery when EMAILJS_PRIVATE_KEY is configured
    const serviceId =
      process.env.EMAILJS_SERVICE_ID || process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId =
      process.env.EMAILJS_TEMPLATE_ID || process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey =
      process.env.EMAILJS_PUBLIC_KEY || process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    const privateKey = process.env.EMAILJS_PRIVATE_KEY;

    if (serviceId && templateId && publicKey && privateKey) {
      const emailRes = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          accessToken: privateKey,
          template_params: {
            name: fromName,
            email: fromEmail,
            title: subject,
            message,
            reply_to: fromEmail,
          },
        }),
      });

      if (!emailRes.ok) {
        return NextResponse.json(
          { ok: false, error: "Unable to send your request right now. Please try again." },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, mode: "server" });
    }

    // Fallback: validated & rate-limited, allow browser EmailJS relay when private key isn't set
    return NextResponse.json({ ok: true, mode: "client" });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
}
