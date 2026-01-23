type Json = Record<string, unknown>;

function json(res: any, status: number, body: Json) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(body));
}

function getString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return json(res, 405, { ok: false, error: "Method not allowed" });
  }

  try {
    const name = getString(req.body?.name);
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

    const RESEND_API_KEY = process.env.RESEND_API_KEY;
    const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL;
    const CONTACT_FROM_EMAIL =
      process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>";

    if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) {
      return json(res, 500, {
        ok: false,
        error: "Server not configured (missing RESEND_API_KEY / CONTACT_TO_EMAIL)",
      });
    }

    const subject = `Portfolio contact from ${name}`;
    const text = `${message}\n\nFrom: ${name}\nEmail: ${email}`;

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: [CONTACT_TO_EMAIL],
        subject,
        text,
        reply_to: email,
      }),
    });

    if (!resendRes.ok) {
      const details = await resendRes.text().catch(() => "");
      return json(res, 502, { ok: false, error: "Email provider error", details });
    }

    return json(res, 200, { ok: true });
  } catch (err) {
    return json(res, 500, {
      ok: false,
      error: err instanceof Error ? err.message : "Unknown error",
    });
  }
}


