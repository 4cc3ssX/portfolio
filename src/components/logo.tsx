export const MARK =
  "M26 100V42A28 28 0 0 1 54 14H67A23 23 0 0 1 67 60H64A9 9 0 0 0 58.8 76.4L92.5 100";

export const WORDMARK = `${MARK}M118 42V78A22 22 0 0 0 162 78V42V106A22 22 0 0 1 140 128H132M245 71A29 29 0 1 0 187 71A29 29 0 1 0 245 71M245 42V100M276 100V42M276 64A22 22 0 0 1 320 64V100M320 64A22 22 0 0 1 364 64V100`;

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 16,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export function Wordmark() {
  return (
    <svg width="100" height="37" viewBox="18 6 354 130" role="img" aria-label="Ryam">
      <path d={WORDMARK} {...line} />
    </svg>
  );
}

export function Mark() {
  return (
    <svg width="21" height="26" viewBox="18 6 82.5 102" aria-hidden="true">
      <path d={MARK} {...line} />
    </svg>
  );
}
