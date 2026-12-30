"use client";

import { useState } from "react";
import projects from "@/content/projects.json";

const KINDS = ["All", "Products", "Open source"];

export function MoreProjects() {
  const [kind, setKind] = useState("All");
  return (
    <>
      <div className="relative flex flex-wrap items-center justify-between gap-4 border-b border-line px-(--pad) pt-10 pb-5 desk:pt-14 desk:pb-[26px]">
        <h3 className="text-[32px] leading-[1.2]">More projects</h3>
        <div role="group" aria-label="Filter projects" className="seg">
          {KINDS.map((name) => (
            <button
              key={name}
              type="button"
              className="sg"
              aria-pressed={kind === name}
              onClick={() => setKind(name)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <ul className="grid desk:grid-cols-2 min-[1100px]:grid-cols-3">
        {/* Hidden, not removed, so every project stays in the page. */}
        {projects.more.map(({ name, year, body, stack, url, kinds }) => (
          <li key={name} hidden={kind !== "All" && !kinds.includes(kind)}>
            <a
              className="fill block h-full border-b border-line px-(--pad) py-5 desk:min-h-[158px] desk:border-r desk:py-6"
              href={url}
            >
              <span className="flex items-baseline justify-between gap-4">
                <span className="text-xl leading-[1.55] font-semibold tracking-[-0.02em]">
                  {name}
                </span>
                <span className="mono">{year}</span>
              </span>
              <span className="mt-1.5 block">{body}</span>
              <span className="sub mt-1.5 block text-base">{stack}</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
