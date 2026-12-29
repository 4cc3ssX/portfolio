import { useId } from "react";

interface TubeProps {
  d: string;
  /** Stroke width in viewBox units. Every layer scales from it. */
  width: number;
  rim?: number;
}

/**
 * A glossy black tube along an SVG path. Render inside an <svg>.
 *
 * On an <svg data-stage> this is what the server sends and what stays without
 * WebGPU or WebGL; stage-scene.ts reads `data-tube` to build the 3D version.
 */
export function Tube({ d, width, rim = 0.5 }: TubeProps) {
  const id = useId();
  const u = width / 16;

  const layer = (offset: number, stroke: string, size: number, opacity?: number) => (
    <path
      d={d}
      pathLength={1}
      transform={offset ? `translate(${offset * u} ${offset * u})` : undefined}
      stroke={stroke}
      strokeWidth={size * u}
      strokeOpacity={opacity}
    />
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
    <g data-tube={width} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        {blur("a", 0.9)}
        {blur("b", 0.32)}
      </defs>
      {layer(0, "#0A0D0F", 16)}
      <g filter={`url(#${id}a)`}>
        {layer(-0.8, "#28323A", 9.5)}
        {layer(-1.4, "#46545E", 5)}
      </g>
      <g data-highlight={u}>
        <g filter={`url(#${id}b)`}>
          {layer(-2.7, "#FFFFFF", 1.5, 0.92)}
          {layer(3.9, "#BFCBD3", 0.7, rim)}
        </g>
      </g>
    </g>
  );
}
