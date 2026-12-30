"use client";

import { useActionState, useEffect, useState } from "react";
import { sendMessage } from "@/app/(frontend)/actions";
import { check, read, TOPICS, type Message, type Problems } from "@/lib/contact";

interface FormState {
  status: "writing" | "failed" | "sent";
  message: Message;
  problems: Problems;
}

const EMPTY: Message = { name: "", email: "", topic: TOPICS[0], text: "" };

async function submit(previous: FormState, form: FormData | null): Promise<FormState> {
  // null: "Write another message", keeping who it is from.
  if (!form) return { status: "writing", message: { ...previous.message, text: "" }, problems: {} };

  const message = read(form);
  const problems = check(message);
  if (Object.keys(problems).length > 0) return { status: "writing", message, problems };
  const sent = await sendMessage(form).catch(() => false);
  return { status: sent ? "sent" : "failed", message, problems };
}

export function ContactForm() {
  const [{ status, message, problems }, act, pending] = useActionState(submit, {
    status: "writing",
    message: EMPTY,
    problems: {},
  });

  if (status === "sent") {
    return (
      <div role="status" className="pop flex flex-col items-start gap-[18px]">
        <svg
          width="96"
          height="96"
          viewBox="0 0 96 96"
          fill="none"
          className="stroke-ink"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle className="draw" pathLength={1} cx="48" cy="48" r="46" />
          <path className="draw" pathLength={1} d="M28 50L42 64L69 34" strokeWidth="5" />
        </svg>
        <h3 className="text-[40px]">Message sent</h3>
        <p className="wrap-anywhere">
          Thanks, {message.name}. I’ll reply to {message.email}.
        </p>
        <form action={() => act(null)}>
          <button className="bt o">Write another message</button>
        </form>
      </div>
    );
  }

  const field = (name: "name" | "email" | "text") => ({
    id: `contact-${name}`,
    name,
    defaultValue: message[name],
    "aria-invalid": Boolean(problems[name]),
    "aria-describedby": problems[name] ? `problem-${name}` : undefined,
  });
  const problem = (name: "name" | "email" | "text") =>
    problems[name] && (
      <p id={`problem-${name}`} role="alert" className="problem">
        {problems[name]}
      </p>
    );

  return (
    <form action={act} noValidate className="flex flex-col gap-5">
      <div className="grid gap-[18px] min-[1100px]:grid-cols-2">
        <div className="field">
          <label htmlFor="contact-name">Name</label>
          <input {...field("name")} type="text" autoComplete="name" />
          {problem("name")}
        </div>
        <div className="field">
          <label htmlFor="contact-email">Email</label>
          <input {...field("email")} type="email" autoComplete="email" />
          {problem("email")}
        </div>
      </div>
      <fieldset className="min-w-0">
        <legend className="mb-2.5">What is it about?</legend>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((topic) => (
            <label key={topic} className="topic">
              <input
                type="radio"
                name="topic"
                value={topic}
                defaultChecked={message.topic === topic}
                className="size-[17px] accent-ink"
              />
              {topic}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="field">
        <label htmlFor="contact-text">Message</label>
        <textarea {...field("text")} rows={5} className="block resize-y" />
        {problem("text")}
      </div>
      <div aria-hidden="true" className="absolute left-[-9999px]">
        <label htmlFor="contact-website">Leave this empty</label>
        <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {status === "failed" && (
        <p role="alert" className="font-semibold">
          Your message wasn’t sent. Try again, or write to{" "}
          <a className="underline" href={`mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL}`}>
            {process.env.NEXT_PUBLIC_CONTACT_EMAIL}
          </a>
          .
        </p>
      )}
      <div className="flex flex-wrap items-center gap-x-[22px] gap-y-3.5">
        <button className="bt" disabled={pending}>
          {pending ? "Sending" : "Send message"}
        </button>
        <BangkokTime />
      </div>
    </form>
  );
}

function BangkokTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const clock = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Bangkok",
      hour: "2-digit",
      minute: "2-digit",
    });
    const tick = () => setTime(clock.format(new Date()));
    tick();
    const timer = setInterval(tick, 10_000);
    return () => clearInterval(timer);
  }, []);
  return (
    <p className={`text-base ${time ? "" : "invisible"}`}>
      It’s <span className="font-semibold tabular-nums">{time || "00:00"}</span> for me in Bangkok.
    </p>
  );
}
