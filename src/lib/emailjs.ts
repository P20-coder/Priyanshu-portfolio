import emailjs from "@emailjs/browser";
import type { ContactFormData } from "@/types";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export class EmailConfigError extends Error {}

/**
 * Sends the contact form via EmailJS. Throws EmailConfigError if the
 * required env vars haven't been set up yet (see .env.example), so the
 * UI can show a clear message instead of a silent network failure.
 */
export async function sendContactEmail(data: ContactFormData): Promise<void> {
  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    throw new EmailConfigError(
      "EmailJS is not configured. Add VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY to your .env file."
    );
  }

  await emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    {
      from_name: data.name,
      reply_to: data.email,
      message: data.message,
    },
    { publicKey: PUBLIC_KEY }
  );
}
