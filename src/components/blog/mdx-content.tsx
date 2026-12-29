import { Children, isValidElement } from "react";
import type { MDXComponents } from "mdx/types";
import { MDXRemote } from "next-mdx-remote/rsc";
import recmaMdxHtmlOverride from "recma-mdx-html-override";
import rehypePrettyCode, { type Options } from "rehype-pretty-code";
import remarkGfm from "remark-gfm";
import { buildHeadingId, getTextContent } from "@/lib/headings";
import { CodeFigure } from "./code-figure";

const STRAW = { foreground: "#EBCB92" };
const WHITE = { foreground: "#FFFFFF" };

// `tokenColors` is the key rehype-pretty-code looks for, though its types omit it.
const theme = {
  name: "glass",
  type: "dark",
  colors: { "editor.foreground": "#E6E1EC", "editor.background": "#1C1726" },
  tokenColors: [
    { scope: ["string", "support.type.property-name"], settings: STRAW },
    { scope: ["keyword", "storage"], settings: WHITE },
    { scope: ["keyword.operator"], settings: { foreground: "#E6E1EC" } },
    { scope: ["comment"], settings: { foreground: "#A89FB5" } },
  ],
} as unknown as Options["theme"];

const prettyCode: Options = {
  theme,
  keepBackground: false,
  defaultLang: "plaintext",
};

const components: MDXComponents = {
  h2: ({ children }) => <h2 id={buildHeadingId(getTextContent(children))}>{children}</h2>,
  h3: ({ children }) => <h3 id={buildHeadingId(getTextContent(children))}>{children}</h3>,
  // An image on its own line inside a paragraph renders a <figure>, which HTML
  // does not allow in a <p>.
  p: ({ children }) =>
    Children.toArray(children).some(
      (child) => isValidElement<{ src?: string }>(child) && child.props.src
    ) ? (
      <div className="mb-[1.25em]">{children}</div>
    ) : (
      <p>{children}</p>
    ),
  // ponytail: plain <img>, so uploads are not resized. Every image so far is an
  // animated GIF, which next/image cannot optimise. Use it here when photos appear.
  img: ({ src, alt = "", ...props }) => {
    const priority = (props as Record<string, unknown>)["data-priority"] === "true";
    const isLink = /^https?:\/\//.test(alt);
    return (
      <figure className="shot">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={isLink ? "" : alt}
          width={680}
          height={380}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
        />
        {alt && (
          <figcaption>
            {isLink ? <a href={alt}>Source: {new URL(alt).hostname}</a> : alt}
          </figcaption>
        )}
      </figure>
    );
  },
  table: ({ children }) => (
    <div className="overflow-x-auto">
      <table>{children}</table>
    </div>
  ),
  figure: ({ children, ...props }) =>
    "data-rehype-pretty-code-figure" in props ? (
      <CodeFigure>{children}</CodeFigure>
    ) : (
      <figure {...props}>{children}</figure>
    ),
};

export function MDXContent({ source }: { source: string }) {
  return (
    <MDXRemote
      source={source}
      components={components}
      options={{
        mdxOptions: {
          remarkPlugins: [remarkGfm],
          rehypePlugins: [[rehypePrettyCode, prettyCode]],
          recmaPlugins: [[recmaMdxHtmlOverride, { tags: ["img"] }]],
        },
      }}
    />
  );
}
