"use server";

import { check, read } from "@/lib/contact";

/** Emails a contact form message to the site owner. True once Resend accepts it. */
export async function sendMessage(form: FormData): Promise<boolean> {
  // Hidden from people, so only bots fill it in. Let them think it worked.
  if (form.get("website")) return true;

  const message = read(form);
  if (Object.keys(check(message)).length > 0) return false;

  const key = process.env.RESEND_API_KEY;
  const to = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  if (!key || !to) {
    console.error("Contact form: RESEND_API_KEY or NEXT_PUBLIC_CONTACT_EMAIL is not set");
    return false;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "ryamjs.dev <contact@ryamjs.dev>",
        to,
        reply_to: message.email,
        subject: `${message.topic}: message from ${message.name}`,
        text: `${message.text}\n\n${message.name} <${message.email}>`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) console.error("Contact form: Resend answered", response.status);
    return response.ok;
  } catch (error) {
    console.error("Contact form: could not reach Resend", error);
    return false;
  }
}
