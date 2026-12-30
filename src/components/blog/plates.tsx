"use client";

import { useEffect, useState } from "react";

/**
 * A stack of pages, one for each part of a series. The part last pointed at in
 * the list below, marked there with `data-part`, slides out of the stack.
 */
export function Plates({ parts }: { parts: number }) {
  const [picked, setPicked] = useState(1);

  useEffect(() => {
    const pick = ({ target }: Event) => {
      const row = target instanceof Element && target.closest<HTMLElement>("[data-part]");
      if (row) setPicked(Number(row.dataset.part));
    };
    document.addEventListener("pointerover", pick);
    document.addEventListener("focusin", pick);
    return () => {
      document.removeEventListener("pointerover", pick);
      document.removeEventListener("focusin", pick);
    };
  }, []);

  // ponytail: the sheet has room for four. Make it taller when a series has more.
  const shown = Math.min(parts, 4);
  return (
    <svg
      viewBox="0 0 500 400"
      role="img"
      aria-label="Stacked pages, one for each part. The one you point at slides out"
      className="art h-[290px] max-w-[350px] desk:h-[424px] desk:max-w-[530px]"
    >
      {Array.from({ length: shown }, (_, i) => shown - i).map((part, i) => (
        <g key={part} transform={`translate(0 ${(part - 1) * 56})`}>
          <g className="plate" data-on={part === picked} style={{ "--i": i } as object}>
            <path
              className="edge"
              d="M94.1 101L258.6 196V206L94.1 111ZM388.5 121L258.6 196V206L388.5 131Z"
            />
            <path className="face" d="M224 26L388.5 121L258.6 196L94.1 101Z" />
            <text
              className="digit"
              fontSize="50"
              fontWeight="600"
              transform="matrix(.866 .5 -.866 .5 232.7 171)"
            >
              {part}
            </text>
            <path
              className="rule"
              d="M218.8 53L341.8 124M199.8 64L300.2 122M180.7 75L263.8 123M161.6 86L224 122"
            />
          </g>
        </g>
      ))}
    </svg>
  );
}
