import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { STOPS, sweep } from "./heat";

export const size = { width: 1200, height: 630 };

// The light theme of globals.css, which next/og cannot read.
const HEAT = {
  a: ["#1B3FDB", "#1B3FDB", "#1B3FDB", "#1B3FDB"],
  b: ["#5E83FF", "#5E83FF", "#5E83FF", "#5E83FF"],
};

const gradient = (name: "a" | "b", box: string) => {
  const { x1, y1, x2, y2 } = sweep(box);
  const stops = STOPS.map((at, i) => `<stop offset="${at}" stop-color="${HEAT[name][i]}"/>`);
  return `<linearGradient id="heat-${name}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops.join("")}</linearGradient>`;
};

/** The same layers as <Tube>, as a string: next/og takes images, not live SVG. */
const tube = ({ d, width }: { d: string; width: number }, i: number) => {
  const u = width / 16;
  const layer = (offset: number, colour: string, stroke: number) =>
    `<path d="${d}" transform="translate(${offset * u} ${offset * u})" stroke="${colour}" stroke-width="${stroke * u}"/>`;
  const blur = (id: string, amount: number) =>
    `<filter id="${id}${i}" filterUnits="userSpaceOnUse" x="-2000" y="-2000" width="5000" height="5000"><feGaussianBlur stdDeviation="${amount * u}"/></filter>`;
  return `${blur("a", 0.9)}${blur("b", 0.32)}${layer(0, "#08156B", 16)}<g filter="url(#a${i})">${layer(-0.8, "url(#heat-a)", 9.5)}${layer(-1.4, "url(#heat-b)", 5)}</g><g filter="url(#b${i})">${layer(-2.7, "#FFFFFF", 1.5)}${layer(3.9, "#6574B9", 0.7)}</g>`;
};

interface Card {
  title: string;
  note: string;
  tubes: { d: string; width: number }[];
  /** Crops the artwork to a 1200 by 630 frame. */
  viewBox: string;
  /** The box the artwork was drawn in, which its colours spread over. */
  box?: string;
}

export async function card({ title, note, tubes, viewBox, box = "0 0 640 400" }: Card) {
  const font = await readFile(join(process.cwd(), "src/assets/onest-600.ttf"));
  const art = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="${viewBox}" fill="none" stroke-linecap="round" stroke-linejoin="round">${gradient("a", box)}${gradient("b", box)}${tubes.map(tube).join("")}</svg>`;
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", background: "#DAE1EE" }}>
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
          color: "#0E1638",
        }}
      >
        <div style={{ fontSize: 62, lineHeight: 1.08, letterSpacing: "-0.04em" }}>{title}</div>
        <div style={{ fontSize: 28, color: "#323B5E" }}>{note}</div>
      </div>
    </div>,
    { ...size, fonts: [{ name: "Onest", data: font, weight: 600 }] }
  );
}
