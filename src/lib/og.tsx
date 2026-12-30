import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { DrawingData } from "@/components/drawing";
import { WORD } from "@/components/logo";

export const size = { width: 1200, height: 630 };

// The colours of globals.css, which next/og cannot read.
const INK = "#0A0A0A";
const PAPER = "#FFFFFF";

/** Where the drawing sits on the graph paper, and how much it is enlarged. */
const ART = { x: 766, y: 220, scale: 1.45 };

const font = (file: string) => readFile(join(process.cwd(), "src/assets", file));

/** Everything but the words: next/og takes images, not live SVG with text. */
const sheet = ({ boxes, lines }: DrawingData) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" fill="none" stroke="${INK}">
<defs><pattern id="g" x="720" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M0 .5H24M.5 0V24" stroke="#F0F0F0"/></pattern></defs>
<path d="M0 0H1200V630H0Z" fill="${PAPER}" stroke="none"/><path d="M720 0H1200V630H720Z" fill="url(#g)" stroke="none"/><path d="M720 0V630" stroke="#BDBDBD"/>
<path d="M69 61V69M219 61V80" stroke-opacity=".5"/><path d="M69 61H219M65 65L73 57M215 65L223 57" stroke-width="1.4"/>
<path transform="translate(64 113.5) scale(2.2713)" d="${WORD}" fill="${INK}" stroke="none"/>
<path d="M0 602H1200M-8 610L8 594M1192 610L1208 594" stroke-width="2"/>
<g transform="translate(${ART.x} ${ART.y}) scale(${ART.scale})">${boxes
    .map(
      ({ x, y, w, h, on }) =>
        `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${on ? INK : PAPER}"/>`
    )
    .join(
      ""
    )}${lines.map(({ d, width = 1 }) => `<path d="${d}" stroke-width="${width}"/>`).join("")}</g></svg>`;

interface Card {
  title: string;
  note: string;
  drawing: DrawingData;
}

/** A share image, laid out like the brand kit's link preview. */
export async function card({ title, note, drawing }: Card) {
  const [regular, semibold, mono] = await Promise.all([
    font("Geist-Regular.ttf"),
    font("Geist-SemiBold.ttf"),
    font("GeistMono-Regular.ttf"),
  ]);
  const width = 300;
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", fontFamily: "Geist" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt=""
        width={1200}
        height={630}
        style={{ position: "absolute", top: 0, left: 0 }}
        src={`data:image/svg+xml;base64,${Buffer.from(sheet(drawing)).toString("base64")}`}
      />
      {drawing.texts.map(({ x, y, text, anchor = "start", on }) => (
        <div
          key={`${x} ${y}`}
          style={{
            position: "absolute",
            display: "flex",
            justifyContent: { start: "flex-start", middle: "center", end: "flex-end" }[anchor],
            width,
            left: ART.x + x * ART.scale - { start: 0, middle: width / 2, end: width }[anchor]!,
            top: ART.y + (y - 15) * ART.scale,
            fontFamily: "Geist Mono",
            fontSize: 15 * ART.scale,
            lineHeight: 1.3,
            color: on ? PAPER : INK,
          }}
        >
          {text}
        </div>
      ))}
      <div
        style={{
          position: "absolute",
          top: 566,
          left: 540,
          width: 120,
          display: "flex",
          justifyContent: "center",
          fontFamily: "Geist Mono",
          fontSize: 22,
        }}
      >
        1200
      </div>
      <div
        style={{
          position: "absolute",
          left: 66,
          bottom: 92,
          width: 630,
          display: "flex",
          flexDirection: "column",
          color: INK,
        }}
      >
        <div
          style={{
            fontSize: title.length > 30 ? 56 : 80,
            fontWeight: 600,
            lineHeight: 1.04,
            letterSpacing: "-0.055em",
            textWrap: "balance",
          }}
        >
          {title}
        </div>
        <div style={{ marginTop: 22, fontSize: 28, color: "#5B5B5B" }}>{note}</div>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Geist", data: regular, weight: 400 },
        { name: "Geist", data: semibold, weight: 600 },
        { name: "Geist Mono", data: mono, weight: 400 },
      ],
    }
  );
}
