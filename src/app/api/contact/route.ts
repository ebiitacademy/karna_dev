import { NextResponse } from "next/server";

const RECIPIENT_EMAIL = process.env.CONTACT_TO_EMAIL || "services@signztech.com";
const FROM_EMAIL =
  process.env.RESEND_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, service, budget, description } = body;

    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json(
        { error: "Please provide a valid name (at least 2 characters)." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || typeof email !== "string" || !emailRegex.test(email.trim())) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!description || typeof description !== "string" || description.trim().length < 10) {
      return NextResponse.json(
        { error: "Please provide a project description of at least 10 characters." },
        { status: 400 }
      );
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanPhone = typeof phone === "string" && phone.trim() ? phone.trim() : "Not provided";
    const cleanService =
      typeof service === "string" && service.trim() ? service.trim() : "General Inquiry";
    const cleanBudget =
      typeof budget === "string" && budget.trim() ? budget.trim() : "Not specified";
    const cleanDescription = description.trim();
    const submittedAt = new Date().toISOString();

    const resendApiKey = process.env.RESEND_API_KEY;
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

    if (resendApiKey) {
      const html = `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; color: #0f172a;">
          <h2 style="margin-bottom: 16px; color: #1e293b;">New Project Inquiry</h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr><td style="padding: 8px 0; color: #64748b; width: 140px;">Name</td><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(cleanName)}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;">Email</td><td style="padding: 8px 0;">${escapeHtml(cleanEmail)}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;">Phone / WhatsApp</td><td style="padding: 8px 0;">${escapeHtml(cleanPhone)}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;">Service</td><td style="padding: 8px 0;">${escapeHtml(cleanService)}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;">Budget</td><td style="padding: 8px 0;">${escapeHtml(cleanBudget)}</td></tr>
          </table>
          <div style="padding: 16px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px;">
            <div style="font-size: 12px; text-transform: uppercase; color: #64748b; margin-bottom: 8px;">Project Description</div>
            <div style="white-space: pre-wrap; line-height: 1.6;">${escapeHtml(cleanDescription)}</div>
          </div>
          <p style="margin-top: 16px; font-size: 12px; color: #94a3b8;">Submitted at ${submittedAt}</p>
        </div>
      `;

      const text = [
        `New Project Inquiry`,
        `Name: ${cleanName}`,
        `Email: ${cleanEmail}`,
        `Phone / WhatsApp: ${cleanPhone}`,
        `Service: ${cleanService}`,
        `Budget: ${cleanBudget}`,
        ``,
        `Project Description:`,
        cleanDescription,
        ``,
        `Submitted at: ${submittedAt}`,
      ].join("\n");

      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: FROM_EMAIL,
          to: [RECIPIENT_EMAIL],
          reply_to: cleanEmail,
          subject: `New Inquiry: ${cleanService} — ${cleanName}`,
          html,
          text,
        }),
      });

      if (!resendRes.ok) {
        const errorBody = await resendRes.text();
        console.error("Resend API error:", resendRes.status, errorBody);
        return NextResponse.json(
          { error: `Failed to send email to ${RECIPIENT_EMAIL}. Please try again or email directly.` },
          { status: 502 }
        );
      }

      return NextResponse.json({
        success: true,
        message: `Thank you! Your project inquiry has been sent to ${RECIPIENT_EMAIL}.`,
      });
    }

    if (webhookUrl) {
      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: RECIPIENT_EMAIL,
          name: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
          service: cleanService,
          budget: cleanBudget,
          description: cleanDescription,
          timestamp: submittedAt,
        }),
      });

      if (!webhookRes.ok) {
        console.error("Webhook delivery failed:", webhookRes.status);
        return NextResponse.json(
          { error: `Failed to deliver inquiry to ${RECIPIENT_EMAIL}. Please email directly.` },
          { status: 502 }
        );
      }

      return NextResponse.json({
        success: true,
        message: `Thank you! Your project inquiry has been sent to ${RECIPIENT_EMAIL}.`,
      });
    }

    console.warn("Contact inquiry received without RESEND_API_KEY or CONTACT_WEBHOOK_URL:", {
      to: RECIPIENT_EMAIL,
      name: cleanName,
      email: cleanEmail,
      service: cleanService,
      budget: cleanBudget,
      timestamp: submittedAt,
    });

    return NextResponse.json(
      {
        error: `Email delivery is not configured on the server yet. Please set RESEND_API_KEY in .env.local or email ${RECIPIENT_EMAIL} directly.`,
      },
      { status: 503 }
    );
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: `An unexpected error occurred. Please try again or email ${RECIPIENT_EMAIL} directly.` },
      { status: 500 }
    );
  }
}
