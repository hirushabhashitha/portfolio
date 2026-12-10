import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { name, email, message } = await req.json().catch(() => ({}));
  if (!name || !message || !/^\S+@\S+\.\S+$/.test(email ?? "")) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }
  try {
    if (process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL) {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: "Portfolio <onboarding@resend.dev>",
          to: [process.env.CONTACT_TO_EMAIL],
          reply_to: email,
          subject: `Portfolio message from ${name}`,
          text: `From: ${name} <${email}>\n\n${message}`,
        }),
      });
      if (!r.ok) throw new Error("resend");
      return NextResponse.json({ ok: true });
    }
    if (process.env.FORMSPREE_URL) {
      const r = await fetch(process.env.FORMSPREE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (!r.ok) throw new Error("formspree");
      return NextResponse.json({ ok: true });
    }
    return NextResponse.json({ error: "Email service is not configured" }, { status: 503 });
  } catch {
    return NextResponse.json({ error: "Could not send message" }, { status: 502 });
  }
}
