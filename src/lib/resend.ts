import { Resend } from "resend";
import { z } from "zod";
import { getServerEnv, isResendConfigured } from "@/lib/env";

/** Mirrors validation from legacy `send-mail.php` */
export const contactEnquirySchema = z.object({
  name: z.string().trim().min(2, "Enter a valid name."),
  email: z.string().trim().email("Enter a valid email."),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9]{10}$/, "Enter a 10 digit valid phone number."),
  message: z.string().trim().min(5, "Message is too short."),
  website: z.string().optional().default(""), // Honeypot field
  sourcePage: z.string().optional().default("/"),
});

export type ContactEnquiryInput = z.infer<typeof contactEnquirySchema>;

let resendInstance: Resend | null = null;

export function getResendClient(): Resend | null {
  if (!isResendConfigured()) {
    return null;
  }
  if (!resendInstance) {
    const { RESEND_API_KEY } = getServerEnv();
    resendInstance = new Resend(RESEND_API_KEY);
  }
  return resendInstance;
}

export async function sendEnquiryEmail(payload: ContactEnquiryInput) {
  const client = getResendClient();
  if (!client) {
    throw new Error(
      "Resend is not configured. Add RESEND_API_KEY to .env.local."
    );
  }

  const { CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = getServerEnv();

  const textBody = [
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phone}`,
    `Source Page: ${payload.sourcePage}`,
    "",
    "Message:",
    payload.message,
  ].join("\n");

  const { data, error } = await client.emails.send({
    from: CONTACT_FROM_EMAIL,
    to: [CONTACT_TO_EMAIL],
    replyTo: payload.email,
    subject: `New Enquiry from Oh Design Studio — ${payload.name}`,
    text: textBody,
  });

  if (error) {
    throw new Error(error.message || "Failed to send email via Resend.");
  }

  return data;
}
