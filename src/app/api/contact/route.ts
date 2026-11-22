import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, service, budget, description } = body;

    // Basic server-side validations
    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json(
        { error: "Please provide a valid name (at least 2 characters)." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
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

    // Ready for integration with Resend, SendGrid, Webhooks, or SMTP.
    // Example: await resend.emails.send(...) or external CRM webhook.
    console.log("Inquiry received:", {
      name,
      email,
      phone: phone || "Not provided",
      service: service || "General Inquiry",
      budget: budget || "Not specified",
      description,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      message: "Thank you for reaching out! Your message has been received. I will get back to you within 24 hours.",
    });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again or reach out directly via WhatsApp." },
      { status: 500 }
    );
  }
}
