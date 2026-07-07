import { NextResponse } from "next/server";
import { Resend } from "resend";

const CONTACT_EMAIL = process.env.CONTACT_EMAIL ?? "dhwanit006@gmail.com";
const FROM_EMAIL = process.env.RESEND_FROM_EMAIL ?? "onboarding@resend.dev";

function escapeHtml(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function isValidResendKey(key: string | undefined): key is string {
  if (!key) return false;
  if (key.includes("your_api_key") || key.includes("paste")) return false;
  return key.startsWith("re_") && key.length > 10;
}

function isValidWeb3FormsKey(key: string | undefined): key is string {
  if (!key) return false;
  if (key.includes("paste")) return false;
  return key.length >= 32;
}

async function sendViaResend(name: string, email: string, message: string) {
  const resend = new Resend(process.env.RESEND_API_KEY);

  const { error } = await resend.emails.send({
    from: `Portfolio Contact <${FROM_EMAIL}>`,
    to: CONTACT_EMAIL,
    replyTo: email,
    subject: `New message from ${name} — Portfolio Contact`,
    html: `
      <h2>New portfolio contact message</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Message:</strong></p>
      <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>
    `,
  });

  if (error) {
    const resendMessage =
      typeof error === "object" && error !== null && "message" in error
        ? String((error as { message: string }).message)
        : "Unknown Resend error";
    throw new Error(resendMessage);
  }
}

async function sendViaWeb3Forms(name: string, email: string, message: string) {
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: process.env.WEB3FORMS_ACCESS_KEY,
      name,
      email,
      message,
      subject: `Portfolio message from ${name}`,
      from_name: "Portfolio Contact Form",
    }),
  });

  const data = (await response.json()) as { success?: boolean; message?: string };

  if (!response.ok || !data.success) {
    throw new Error(data.message ?? "Web3Forms request failed.");
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Please fill in all fields." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const hasResend = isValidResendKey(process.env.RESEND_API_KEY);
    const hasWeb3Forms = isValidWeb3FormsKey(process.env.WEB3FORMS_ACCESS_KEY);

    if (!hasResend && !hasWeb3Forms) {
      return NextResponse.json(
        {
          error:
            "Email service is not configured. Add RESEND_API_KEY or WEB3FORMS_ACCESS_KEY to .env.local (see env.example), then restart the dev server.",
          code: "MISSING_API_KEY",
        },
        { status: 503 }
      );
    }

    if (hasResend) {
      try {
        await sendViaResend(name, email, message);
        return NextResponse.json({ success: true, provider: "resend" });
      } catch (err) {
        if (!hasWeb3Forms) {
          const messageText = err instanceof Error ? err.message : "Resend error";
          return NextResponse.json(
            {
              error: `Email could not be sent: ${messageText}. Verify ${CONTACT_EMAIL} in your Resend dashboard or add WEB3FORMS_ACCESS_KEY as a fallback.`,
              code: "RESEND_ERROR",
            },
            { status: 500 }
          );
        }
        console.warn("Resend failed, falling back to Web3Forms:", err);
      }
    }

    await sendViaWeb3Forms(name, email, message);
    return NextResponse.json({ success: true, provider: "web3forms" });
  } catch (err) {
    console.error("Contact API error:", err);
    const messageText = err instanceof Error ? err.message : "Something went wrong.";
    return NextResponse.json(
      { error: messageText, code: "SEND_ERROR" },
      { status: 500 }
    );
  }
}
