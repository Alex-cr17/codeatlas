import { fail, ok } from "@/lib/api/responses";
import { sendWelcomeEmail } from "@/lib/email/resend";
import { z } from "zod";

const schema = z.object({
  email: z.string().email(),
});

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return fail("INVALID_JSON", "Invalid request body", 400);
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return fail("INVALID_EMAIL", "Valid email is required", 400);
  }

  try {
    const result = await sendWelcomeEmail(parsed.data.email);
    return ok({ sent: !result.skipped });
  } catch {
    return fail("WELCOME_EMAIL_FAILED", "Could not send welcome email", 500);
  }
}
