import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, email, eventDate, guestCount, notes } = body;

    if (!name || !phone || !email) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const RESEND_API_KEY = process.env.RESEND_API_KEY;

    if (!RESEND_API_KEY) {
      console.warn("RESEND_API_KEY not set — logging inquiry to console");
      console.log("Catering inquiry:", { name, phone, email, eventDate, guestCount, notes });
      return NextResponse.json({ ok: true });
    }

    const html = `
      <h2>New Catering Inquiry — Prima Pizza</h2>
      <table cellpadding="8" style="border-collapse:collapse;">
        <tr><td><strong>Name</strong></td><td>${name}</td></tr>
        <tr><td><strong>Phone</strong></td><td>${phone}</td></tr>
        <tr><td><strong>Email</strong></td><td>${email}</td></tr>
        <tr><td><strong>Event Date</strong></td><td>${eventDate || "Not specified"}</td></tr>
        <tr><td><strong>Guest Count</strong></td><td>${guestCount || "Not specified"}</td></tr>
        <tr><td><strong>Notes</strong></td><td>${notes || "—"}</td></tr>
      </table>
    `;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Prima Pizza <onboarding@resend.dev>",
        to: [process.env.CONTACT_EMAIL || "robbyfulmer07@gmail.com"],
        subject: `New Catering Inquiry from ${name}`,
        html,
        reply_to: email,
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      console.error("Resend error:", err);
      return NextResponse.json({ error: "Email failed" }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact route error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
