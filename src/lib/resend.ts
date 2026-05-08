import { Resend } from "resend";
import { env } from "@/lib/env";

let resendClient: Resend | null = null;

export function getResend(): Resend {
  if (resendClient) return resendClient;
  if (!env.resend.apiKey) {
    throw new Error("RESEND_API_KEY is not configured");
  }
  resendClient = new Resend(env.resend.apiKey);
  return resendClient;
}

export async function sendAuditConfirmation(opts: {
  to: string;
  fullName?: string | null;
  amount: number;
  receiptUrl?: string | null;
}) {
  const calLink = env.cal.kickoffLink
    ? `https://cal.com/${env.cal.kickoffLink}`
    : null;

  const dollars = (opts.amount / 100).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });

  const html = `
    <div style="font-family: -apple-system, system-ui, sans-serif; max-width: 560px; margin: 0 auto; color: #111;">
      <h1 style="font-size: 22px; margin: 0 0 16px;">Welcome aboard${opts.fullName ? `, ${opts.fullName}` : ""}.</h1>
      <p>Your AI Workflow Audit (${dollars}) is confirmed. Here's what happens next.</p>
      <ol style="line-height: 1.6;">
        <li>${calLink ? `<a href="${calLink}">Schedule your kickoff call</a> — 30 minutes, this week.` : "I'll reach out within 24 hours to schedule kickoff."}</li>
        <li>You'll get a 5-question pre-kickoff brief by email tonight.</li>
        <li>10 working days from kickoff, you have your workflow audit, ROI scoring, vendor matrix, and a 30-day implementation plan.</li>
      </ol>
      ${opts.receiptUrl ? `<p style="margin-top: 24px;"><a href="${opts.receiptUrl}">View your receipt</a>.</p>` : ""}
      <p style="margin-top: 32px;">— Brian Robison<br/>SystemPromptAI</p>
    </div>
  `;

  return getResend().emails.send({
    from: env.resend.from,
    to: opts.to,
    subject: "Your AI Workflow Audit is confirmed — let's schedule kickoff",
    html,
  });
}

export async function sendContactNotification(opts: {
  name: string;
  email: string;
  company?: string;
  role?: string;
  message: string;
  source?: string;
}) {
  if (!env.resend.adminEmail) return;

  const html = `
    <div style="font-family: -apple-system, system-ui, sans-serif;">
      <h2>New contact form submission</h2>
      <p><strong>Name:</strong> ${opts.name}</p>
      <p><strong>Email:</strong> ${opts.email}</p>
      ${opts.company ? `<p><strong>Company:</strong> ${opts.company}</p>` : ""}
      ${opts.role ? `<p><strong>Role:</strong> ${opts.role}</p>` : ""}
      ${opts.source ? `<p><strong>Source:</strong> ${opts.source}</p>` : ""}
      <hr/>
      <p style="white-space: pre-wrap;">${escapeHtml(opts.message)}</p>
    </div>
  `;

  return getResend().emails.send({
    from: env.resend.from,
    to: env.resend.adminEmail,
    replyTo: opts.email,
    subject: `New lead: ${opts.name}${opts.company ? ` — ${opts.company}` : ""}`,
    html,
  });
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
