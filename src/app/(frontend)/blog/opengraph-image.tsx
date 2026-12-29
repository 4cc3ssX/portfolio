import covers from "@/content/covers.json";
import site from "@/content/site.json";
import { card, size } from "@/lib/og";

export { size };
export const contentType = "image/png";
export const alt = `Writing by ${site.name}`;

export default function Image() {
  return card({
    title: "Writing",
    note: `Notes and tutorials by ${site.name}`,
    tubes: covers.default.tubes,
    viewBox: "-860 -190 1486 780",
  });
}
