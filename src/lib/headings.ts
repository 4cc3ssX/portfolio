import type { ReactNode } from "react";

export const getTextContent = (children: ReactNode): string => {
  if (typeof children === "string" || typeof children === "number") return String(children);
  if (Array.isArray(children)) return children.map(getTextContent).join("");
  if (children && typeof children === "object" && "props" in children) {
    return getTextContent((children.props as { children?: ReactNode }).children);
  }
  return "";
};

export const buildHeadingId = (title: string): string =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

/** Second-level headings of a Markdown body, for "On this page". */
export const extractHeadings = (markdown: string) =>
  [...markdown.replace(/```[\s\S]*?```/g, "").matchAll(/^ {0,3}##[ \t]+(.+?)[ \t]*$/gm)].map(
    ([, raw]) => ({ id: buildHeadingId(raw), title: raw.replace(/[`*_]/g, "") })
  );
