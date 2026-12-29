import covers from "@/content/covers.json";
import { Tube } from "./tube";

interface CoverArt {
  label: string;
  tubes: { d: string; width: number }[];
  wideViewBox?: string;
}

export const COVER_BOX = "0 0 640 400";

export const coverFor = (slug: string): CoverArt =>
  (covers as Record<string, CoverArt>)[slug] ?? covers.default;

/** Framed artwork for lists and cards. */
export function Cover({ slug, className = "" }: { slug: string; className?: string }) {
  const { label, tubes } = coverFor(slug);
  return (
    <svg
      viewBox={COVER_BOX}
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={label}
      className={`cover block w-full bg-(--cover) ${className}`}
    >
      {tubes.map((tube) => (
        <Tube key={tube.d} {...tube} viewBox={COVER_BOX} />
      ))}
    </svg>
  );
}
