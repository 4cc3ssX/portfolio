"use client";

import { useEffect } from "react";

/** Slides the shine on the framed SVG covers with the mouse. The stage does the rest. */
export function Highlights() {
  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: no-preference) and (pointer: fine)");
    let frame = 0;

    const move = ({ clientX }: PointerEvent) => {
      if (!query.matches) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = clientX / innerWidth - 0.5;
        for (const group of document.querySelectorAll<SVGGElement>(
          "svg:not([data-stage]) [data-highlight]"
        )) {
          const box = group.ownerSVGElement?.getBoundingClientRect();
          if (!box || box.bottom < 0 || box.top > innerHeight) continue;
          const u = Number(group.dataset.highlight);
          group.setAttribute("transform", `translate(${x * 4.4 * u} ${Math.abs(x) * 1.6 * u})`);
        }
      });
    };

    addEventListener("pointermove", move, { passive: true });
    return () => {
      removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
