import { Resend } from "resend";

type WelcomeEmailResult = {
  skipped: boolean;
};

let resendClient: Resend | null = null;

function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  if (!resendClient) {
    resendClient = new Resend(apiKey);
  }
  return resendClient;
}

export async function sendWelcomeEmail(email: string): Promise<WelcomeEmailResult> {
  const resend = getResendClient();
  if (!resend) {
    return { skipped: true };
  }

  await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL ?? "onboarding@resend.dev",
    to: email,
    subject: "Welcome to SaaS Boilerplate",
    text: "Your account has been created successfully. You can now customize email logic in src/lib/email/resend.ts.",
    html: `
      <h1>Welcome to SaaS Boilerplate</h1>
      <p>Your account has been created successfully.</p>
      <p>This is a starter email sent via Resend. Edit <code>src/lib/email/resend.ts</code> to customize subject, template, and logic.</p>
    `,
  });

  return { skipped: false };
}
