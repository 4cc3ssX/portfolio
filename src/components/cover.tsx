import covers from "@/content/covers.json";
import { Tube } from "./tube";

interface CoverArt {
  label: string;
  tubes: { d: string; width: number }[];
  wideViewBox?: string;
}

export const coverFor = (slug: string): CoverArt =>
  (covers as Record<string, CoverArt>)[slug] ?? covers.default;

/** Framed artwork for lists and cards. */
export function Cover({ slug, className = "" }: { slug: string; className?: string }) {
  const { label, tubes } = coverFor(slug);
  return (
    <svg
      viewBox="0 0 640 400"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={label}
      className={`cover block w-full bg-[#C9D1D6] ${className}`}
    >
      {tubes.map((tube) => (
        <Tube key={tube.d} {...tube} />
      ))}
    </svg>
  );
}
