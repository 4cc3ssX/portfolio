import { useId } from "react";
import { STOPS, sweep } from "@/lib/heat";

interface TubeProps {
  d: string;
  /** Stroke width in viewBox units. Every layer scales from it. */
  width: number;
  rim?: number;
  /** The drawing the heat colours spread over. Without it they repeat down the page. */
  viewBox?: string;
}

const RIBBON = { x1: 1500, y1: 0, x2: 900, y2: 1250, spreadMethod: "reflect" } as const;

/**
 * A heated titanium tube along an SVG path. Render inside an <svg>.
 *
 * On an <svg data-stage> this is what the server sends and what stays without
 * WebGPU or WebGL; stage-scene.ts reads `data-tube` and the gradient to build
 * the 3D version.
 */
export function Tube({ d, width, rim = 0.5, viewBox }: TubeProps) {
  const id = useId();
  const u = width / 16;

  const layer = (offset: number, stroke: string, size: number, opacity?: number) => (
    <path
      d={d}
      pathLength={1}
      transform={offset ? `translate(${offset * u} ${offset * u})` : undefined}
      style={{ stroke }}
      strokeWidth={size * u}
      strokeOpacity={opacity}
    />
  );
  const heat = (name: "a" | "b") => (
    <linearGradient
      id={`${id}heat-${name}`}
      gradientUnits="userSpaceOnUse"
      {...(viewBox ? sweep(viewBox) : RIBBON)}
    >
      {STOPS.map((offset, i) => (
        <stop key={offset} offset={offset} style={{ stopColor: `var(--${name}${i})` }} />
      ))}
    </linearGradient>
  );
  // userSpaceOnUse in percent covers the viewBox plus a margin, so straight
  // paths (whose bounding box has no height) still get a filter region.
  const blur = (name: string, amount: number) => (
    <filter
      id={id + name}
      filterUnits="userSpaceOnUse"
      x="-100%"
      y="-50%"
      width="300%"
      height="200%"
    >
      <feGaussianBlur stdDeviation={amount * u} />
    </filter>
  );

  return (
    <g data-tube={width} data-rim={rim} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        {heat("a")}
        {heat("b")}
        {blur("body", 0.9)}
        {blur("shine", 0.32)}
      </defs>
      {layer(0, "var(--t0)", 16)}
      <g filter={`url(#${id}body)`}>
        {layer(-0.8, `url(#${id}heat-a)`, 9.5)}
        {layer(-1.4, `url(#${id}heat-b)`, 5)}
      </g>
      <g data-highlight={u}>
        <g filter={`url(#${id}shine)`}>
          {layer(-2.7, "#fff", 1.5, 0.92)}
          {layer(3.9, "var(--hl2)", 0.7, rim)}
        </g>
      </g>
    </g>
  );
}
