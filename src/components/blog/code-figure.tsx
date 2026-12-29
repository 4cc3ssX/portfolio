"use client";

import type { ReactNode } from "react";
import { useCopy } from "../use-copy";

export function CodeFigure({ children }: { children: ReactNode }) {
  const [copied, copy] = useCopy();
  return (
    <figure className="code">
      <button
        type="button"
        onClick={({ currentTarget }) =>
          copy(currentTarget.closest("figure")?.querySelector("code")?.textContent ?? "")
        }
      >
        {copied ? "Copied" : "Copy"}
      </button>
      {children}
    </figure>
  );
}
