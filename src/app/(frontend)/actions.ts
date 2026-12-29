"use server";

import { Resend } from "resend";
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

  // Network failures come back as `error` too; the client does not throw.
  const { error } = await new Resend(key).emails.send({
    from: "ryamjs.dev <hello@ryamjs.dev>",
    to,
    replyTo: message.email,
    subject: `${message.topic}: message from ${message.name}`,
    text: `${message.text}\n\n${message.name} <${message.email}>`,
  });
  if (error) console.error("Contact form: Resend refused the message", error);
  return !error;
}
