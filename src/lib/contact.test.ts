import { expect, test } from "bun:test";
import { check, read } from "./contact";

const form = (fields: Record<string, string>) => {
  const data = new FormData();
  for (const [key, value] of Object.entries(fields)) data.set(key, value);
  return data;
};

test("accepts a normal message", () => {
  const message = read(
    form({ name: " Ada ", email: "ada@example.com", topic: "A project", text: "Hi" })
  );
  expect(message).toEqual({
    name: "Ada",
    email: "ada@example.com",
    topic: "A project",
    text: "Hi",
  });
  expect(check(message)).toEqual({});
});

test("rejects missing, malformed and oversized fields", () => {
  expect(Object.keys(check(read(form({}))))).toEqual(["name", "email", "text"]);
  const base = { name: "Ada", topic: "A job", text: "Hi" };
  for (const email of ["ada", "ada@example", "a@b.co, c@d.co", "a@b.co\nBcc: c@d.co"]) {
    expect(check({ ...base, email }).email).toBeDefined();
  }
  expect(check({ ...base, email: "a@b.co", text: "x".repeat(5001) }).text).toBeDefined();
});

test("keeps line breaks and unknown topics out of the subject", () => {
  const message = read(form({ name: "Ada\r\nBcc: x@y.z", topic: "Bogus" }));
  expect(message.name).toBe("Ada Bcc: x@y.z");
  expect(message.topic).toBe("A job");
});
