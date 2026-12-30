import articles from "@/content/articles.json";

export interface DrawingData {
  boxes: { x: number; y: number; w: number; h: number; on?: boolean }[];
  lines: { d: string; width?: number }[];
  texts: { x: number; y: number; text: string; anchor?: string; on?: boolean }[];
}

/** What the site keeps about an article beside its text. All of it is optional. */
interface Article {
  drawing: DrawingData;
  /** Nine codes to light up in turn above the article. They rest on 404. */
  codes?: string[];
  /** Shorter names for "On this page", by heading id. */
  contents?: Record<string, string>;
}

export const articleFor = (slug: string): Article =>
  (articles as unknown as Record<string, Article>)[slug] ?? articles.default;

/** An article's drawing. It swaps its two colours inside a hovered `.fill`. */
export function Drawing({ slug, className }: { slug: string; className?: string }) {
  const { boxes, lines, texts } = articleFor(slug).drawing;
  return (
    <svg
      viewBox="0 0 265 141"
      aria-hidden="true"
      className={`mono block ${className}`}
      fill="none"
      stroke="currentColor"
    >
      {boxes.map(({ x, y, w, h, on }) => (
        <rect
          key={`${x} ${y}`}
          x={x}
          y={y}
          width={w}
          height={h}
          fill={on ? "currentColor" : "none"}
        />
      ))}
      {lines.map(({ d, width }) => (
        <path key={d} d={d} strokeWidth={width} />
      ))}
      {texts.map(({ x, y, text, anchor, on }) => (
        <text
          key={`${x} ${y}`}
          x={x}
          y={y}
          textAnchor={anchor as "end" | undefined}
          fill={on ? "var(--behind, var(--paper))" : "currentColor"}
          stroke="none"
        >
          {text}
        </text>
      ))}
    </svg>
  );
}
