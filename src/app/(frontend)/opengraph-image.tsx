import { MARK } from "@/components/logo";
import site from "@/content/site.json";
import { card, size } from "@/lib/og";

export { size };
export const contentType = "image/png";
export const alt = `${site.name}, ${site.jobTitle.toLowerCase()}. ${site.hero.heading}.`;

export default function Image() {
  return card({
    title: site.hero.heading,
    note: `${site.name}, ${site.jobTitle.toLowerCase()} in Bangkok`,
    tubes: [{ d: MARK, width: 16 }],
    viewBox: "-139 -4 251.4 132",
    box: "13 1 93 112",
  });
}
