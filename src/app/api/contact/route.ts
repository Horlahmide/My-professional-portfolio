import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation/contact";

const MAX_BODY_BYTES = 16 * 1024; // 16 KB
const MIN_HUMAN_FILL_MS = 1500;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const UPSTREAM_TIMEOUT_MS = 8000;

const requestLog = new Map<string, number[]>();

function getClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "local";
}

function checkRateLimit(clientKey: string): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = (requestLog.get(clientKey) ?? []).filter(
    (timestamp) => timestamp > windowStart,
  );

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = recent[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000),
    );
    requestLog.set(clientKey, recent);
    return { allowed: false, retryAfterSeconds };
  }

  recent.push(now);
  requestLog.set(clientKey, recent);

  // Opportunistic cleanup so memory stays bounded
  if (requestLog.size > 500) {
    for (const [key, timestamps] of requestLog.entries()) {
      if (timestamps.every((t) => t <= windowStart)) {
        requestLog.delete(key);
      }
    }
  }

  return { allowed: true, retryAfterSeconds: 0 };
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return NextResponse.json(
      { ok: false, error: "Content-Type must be application/json." },
      { status: 415 },
    );
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to read request body." },
      { status: 400 },
    );
  }

  if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, error: "Request payload is too large." },
      { status: 413 },
    );
  }

  let jsonBody: unknown;
  try {
    jsonBody = JSON.parse(rawBody);
  } catch {
    return NextResponse.json(
      { ok: false, error: "Malformed JSON payload." },
      { status: 400 },
    );
  }

  const parsed = contactSchema.safeParse(jsonBody);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      {
        ok: false,
        error: "Please fix the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 },
    );
  }

  const { name, email, subject, message, website, startedAt } = parsed.data;

  // Silent anti-bot trap: honeypot filled or unrealistically fast submission (<1.5s)
  const isTooFast =
    typeof startedAt === "number" && Date.now() - startedAt < MIN_HUMAN_FILL_MS;
  if (website.trim().length > 0 || isTooFast) {
    return NextResponse.json(
      { ok: true, message: "Message received. Thank you for reaching out!" },
      { status: 200 },
    );
  }

  const rate = checkRateLimit(getClientKey(request));
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many messages sent recently. Please try again shortly.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      },
    );
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  if (!accessKey || accessKey === "your_web3forms_access_key_here") {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Contact delivery is not configured yet. Please email me directly using the copy button on the left.",
      },
      { status: 503 },
    );
  }

  try {
    const upstream = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        name,
        email,
        subject: `[Portfolio] ${subject}`,
        message,
        from_name: "Ayoola Samuel Portfolio",
      }),
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });

    if (!upstream.ok) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Email service is temporarily unavailable. Please retry or email me directly.",
        },
        { status: 503 },
      );
    }

    const upstreamData = (await upstream.json()) as { success?: boolean };
    if (!upstreamData.success) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to deliver your message right now. Please retry or email me directly.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message: "Message sent! Thank you — I'll get back to you soon.",
      },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Connection timed out while sending your message. Your text is safe — please retry.",
      },
      { status: 504 },
    );
  }
}
