export const TOPICS = ["A job", "A project", "Open source", "Something else"];

export interface Message {
  name: string;
  email: string;
  topic: string;
  text: string;
}

export type Problems = Partial<Record<"name" | "email" | "text", string>>;

/** Shared by the form and the server action. */
export function check({ name, email, text }: Message): Problems {
  const problems: Problems = {};
  if (!name) problems.name = "Add your name so I know who to reply to.";
  else if (name.length > 100) problems.name = "Shorten this to 100 characters or fewer.";

  if (!email) problems.email = "Add an email address I can reply to.";
  else if (email.length > 254 || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email))
    problems.email = "This address looks incomplete. Check for an @ and a domain.";

  if (!text) problems.text = "Write a line or two about what you need.";
  else if (text.length > 5000) problems.text = "Shorten this to 5,000 characters or fewer.";
  return problems;
}

export function read(form: FormData): Message {
  const field = (key: string) => {
    const value = form.get(key);
    return typeof value === "string" ? value.trim() : "";
  };
  const topic = field("topic");
  return {
    name: field("name").replace(/\s+/g, " "),
    email: field("email"),
    topic: TOPICS.includes(topic) ? topic : TOPICS[0],
    text: field("text"),
  };
}
