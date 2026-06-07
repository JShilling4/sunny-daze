import { Resend } from "resend";
import {
  getClientIp,
  hasSpamContent,
  isFormTimestampStale,
  isHoneypotTriggered,
  isRateLimited,
  isSubmissionTooFast,
  isSuspiciousUserAgent,
  isValidEmail,
} from "../utils/contact-antispam";

interface ContactBody {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
  website?: string;
  formLoadedAt?: number;
}

/** Collects recipients from NUXT_CONTACT_EMAIL (may be comma-separated) and optional second address. */
function resolveRecipients(config: {
  contactEmail: string;
  contactEmail2: string;
}): string[] {
  const second =
    config.contactEmail2.trim() ||
    (process.env.NUXT_CONTACT_EMAIL_2 || "").trim() ||
    (process.env.NUXT_CONTACT_EMAIL2 || "").trim();
  const parts: string[] = [];
  for (const chunk of [config.contactEmail, second]) {
    if (!chunk?.trim()) continue;
    for (const addr of chunk.split(",")) {
      const t = addr.trim();
      if (t) parts.push(t);
    }
  }
  const unique = [...new Set(parts)];
  return unique.length > 0 ? unique : ["[]"];
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function buildEmailHtml(data: {
  name: string;
  email: string;
  phone: string;
  message: string;
}): string {
  const e = escapeHtml;
  const phoneRow = data.phone
    ? `<tr>
        <td style="padding:10px 14px;background:#f5f5f5;font-weight:600;width:90px;vertical-align:top">Phone</td>
        <td style="padding:10px 14px"><a href="tel:${e(data.phone)}" style="color:#1a56a0">${e(data.phone)}</a></td>
       </tr>`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
  <head><meta charset="utf-8" /><title>Contact Form</title></head>
  <body style="font-family:Arial,sans-serif;color:#222;background:#f9f9f9;margin:0;padding:24px">
    <div style="max-width:580px;margin:0 auto;background:#fff;border-radius:8px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,.08)">
      <div style="background:#1a3a6b;padding:20px 24px">
        <h2 style="margin:0;color:#fff;font-size:18px">New Contact Form Submission</h2>
        <p style="margin:4px 0 0;color:#a8c4e8;font-size:13px">[] — [].com</p>
      </div>
      <div style="padding:24px">
        <table style="border-collapse:collapse;width:100%;font-size:15px">
          <tr>
            <td style="padding:10px 14px;background:#f5f5f5;font-weight:600;width:90px;vertical-align:top">Name</td>
            <td style="padding:10px 14px">${e(data.name)}</td>
          </tr>
          <tr>
            <td style="padding:10px 14px;background:#f5f5f5;font-weight:600;vertical-align:top">Email</td>
            <td style="padding:10px 14px"><a href="mailto:${e(data.email)}" style="color:#1a56a0">${e(data.email)}</a></td>
          </tr>
          ${phoneRow}
          <tr>
            <td style="padding:10px 14px;background:#f5f5f5;font-weight:600;vertical-align:top">Message</td>
            <td style="padding:10px 14px;white-space:pre-wrap;line-height:1.5">${e(data.message)}</td>
          </tr>
        </table>
      </div>
    </div>
  </body>
</html>`;
}

/** Silent success so bots cannot distinguish blocked submissions from real ones. */
function fakeSuccess() {
  return { success: true };
}

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  const body = await readBody<ContactBody>(event);
  const userAgent = getRequestHeader(event, "user-agent");

  if (
    isHoneypotTriggered(body.website) ||
    isSubmissionTooFast(body.formLoadedAt) ||
    isFormTimestampStale(body.formLoadedAt) ||
    isSuspiciousUserAgent(userAgent) ||
    hasSpamContent(body.name ?? "", body.email ?? "", body.message ?? "")
  ) {
    return fakeSuccess();
  }

  const clientIp = getClientIp(event);
  if (isRateLimited(clientIp)) {
    throw createError({
      statusCode: 429,
      statusMessage: "Too many submissions. Please try again later.",
    });
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const phone = body.phone?.trim() ?? "";
  const message = body.message?.trim() ?? "";

  if (!name || !email || !message) {
    throw createError({
      statusCode: 400,
      statusMessage: "Missing required fields.",
    });
  }

  if (!isValidEmail(email)) {
    throw createError({
      statusCode: 400,
      statusMessage: "Please enter a valid email address.",
    });
  }

  if (!config.resendApiKey) {
    throw createError({
      statusCode: 500,
      statusMessage: "Email service is not configured.",
    });
  }

  const resend = new Resend(config.resendApiKey);

  const to = resolveRecipients({
    contactEmail: config.contactEmail,
    contactEmail2: config.contactEmail2,
  });
  const fromAddress =
    config.fromEmail || "[] <onboarding@resend.dev>";

  const { error } = await resend.emails.send({
    from: fromAddress,
    to,
    replyTo: email,
    subject: `Contact form: message from ${name}`,
    html: buildEmailHtml({ name, email, phone, message }),
  });

  if (error) {
    console.error("[contact] Resend error:", error);
    throw createError({
      statusCode: 500,
      statusMessage: "Failed to send message. Please try again.",
    });
  }

  return { success: true };
});
