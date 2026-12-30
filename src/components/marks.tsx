/** The small crosses where the sheet's lines meet, as percentages of its width. */
export function Marks({ at = [0, 50, 100] }: { at?: number[] }) {
  return at.map((x) => (
    <span
      key={x}
      aria-hidden="true"
      className={`mark ${x % 100 ? "mid" : ""}`}
      style={{ left: `${x}%` }}
    />
  ));
}
