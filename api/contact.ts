import type { IncomingMessage, ServerResponse } from "node:http";

type Json = Record<string, unknown>;
type ContactRequest = IncomingMessage & { body?: Json };

const MAX_NAME = 100;
const MAX_EMAIL = 254;
const MAX_MESSAGE = 5000;
const EMAIL_RE = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

// Best-effort limit: memory is per serverless instance and resets on cold start.
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const MAX_TRACKED_IPS = 1000;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) return true;

  if (!hits.has(ip) && hits.size >= MAX_TRACKED_IPS) hits.clear();
  hits.set(ip, [...recent, now]);
  return false;
}

function getClientIp(req: ContactRequest) {
  const forwarded = req.headers["x-forwarded-for"];
  const first = (Array.isArray(forwarded) ? forwarded[0] : forwarded)?.split(",")[0]?.trim();
  return first || req.socket?.remoteAddress || "unknown";
}

function json(res: ServerResponse, status: number, body: Json) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(body));
}

function getString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export default async function handler(req: ContactRequest, res: ServerResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return json(res, 405, { ok: false, error: "Method not allowed" });
  }

  try {
    const name = getString(req.body?.name).replace(/\s+/g, " ");
    const email = getString(req.body?.email);
    const message = getString(req.body?.message);
    const company = getString(req.body?.company); // honeypot

    if (company) {
      // Likely a bot submission; pretend success.
      return json(res, 200, { ok: true });
    }

    if (!name || !email || !message) {
      return json(res, 400, { ok: false, error: "Missing required fields" });
    }

    if (name.length > MAX_NAME || email.length > MAX_EMAIL || message.length > MAX_MESSAGE) {
      return json(res, 400, { ok: false, error: "One or more fields are too long" });
    }

    if (!EMAIL_RE.test(email)) {
      return json(res, 400, { ok: false, error: "Invalid email address" });
    }

    if (isRateLimited(getClientIp(req))) {
      res.setHeader("Retry-After", String(RATE_WINDOW_MS / 1000));
      return json(res, 429, { ok: false, error: "Too many messages" });
    }

    const { RESEND_API_KEY, CONTACT_TO_EMAIL } = process.env;
    const from = process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

    if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) {
      console.error("Contact form: missing RESEND_API_KEY / CONTACT_TO_EMAIL");
      return json(res, 500, { ok: false, error: "Server error" });
    }

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [CONTACT_TO_EMAIL],
        subject: `Portfolio contact from ${name}`,
        text: `${message}\n\nFrom: ${name}\nEmail: ${email}`,
        reply_to: email,
      }),
    });

    if (!resendRes.ok) {
      console.error("Resend error", resendRes.status, await resendRes.text().catch(() => ""));
      return json(res, 502, { ok: false, error: "Email provider error" });
    }

    return json(res, 200, { ok: true });
  } catch (err) {
    console.error("Contact form error", err);
    return json(res, 500, { ok: false, error: "Server error" });
  }
}
