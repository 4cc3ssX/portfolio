import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };

/** The same layers as <Tube>, as a string: next/og takes images, not live SVG. */
const tube = ({ d, width }: { d: string; width: number }, i: number) => {
  const u = width / 16;
  const layer = (offset: number, colour: string, stroke: number) =>
    `<path d="${d}" transform="translate(${offset * u} ${offset * u})" stroke="${colour}" stroke-width="${stroke * u}"/>`;
  const blur = (id: string, amount: number) =>
    `<filter id="${id}${i}" filterUnits="userSpaceOnUse" x="-2000" y="-2000" width="5000" height="5000"><feGaussianBlur stdDeviation="${amount * u}"/></filter>`;
  return `${blur("a", 0.9)}${blur("b", 0.32)}${layer(0, "#0A0D0F", 16)}<g filter="url(#a${i})">${layer(-0.8, "#28323A", 9.5)}${layer(-1.4, "#46545E", 5)}</g><g filter="url(#b${i})">${layer(-2.7, "#FFFFFF", 1.5)}${layer(3.9, "#7F8B93", 0.7)}</g>`;
};

interface Card {
  title: string;
  note: string;
  tubes: { d: string; width: number }[];
  /** Crops the artwork to a 1200 by 630 frame. */
  viewBox: string;
}

export async function card({ title, note, tubes, viewBox }: Card) {
  const font = await readFile(join(process.cwd(), "src/assets/onest-600.ttf"));
  const art = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="${viewBox}" fill="none" stroke-linecap="round" stroke-linejoin="round">${tubes.map(tube).join("")}</svg>`;
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", background: "#DDE2E5" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt=""
        width={1200}
        height={630}
        style={{ position: "absolute", top: 0, left: 0 }}
        src={`data:image/svg+xml;base64,${Buffer.from(art).toString("base64")}`}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: 660,
          padding: "64px 0 60px 72px",
          color: "#14191C",
        }}
      >
        <div style={{ fontSize: 62, lineHeight: 1.08, letterSpacing: "-0.04em" }}>{title}</div>
        <div style={{ fontSize: 28, color: "#333D43" }}>{note}</div>
      </div>
    </div>,
    { ...size, fonts: [{ name: "Onest", data: font, weight: 600 }] }
  );
}
