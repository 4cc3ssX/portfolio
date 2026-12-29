"use client";

import { useState } from "react";
import projects from "@/content/projects.json";

const KINDS = ["All", "Products", "Open source"];

export function MoreProjects() {
  const [kind, setKind] = useState("All");
  return (
    <div className="gl card reveal mt-10 desk:pt-10 desk:pb-7">
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-[18px] pb-[18px]">
        <h3 className="h3 small">More projects</h3>
        <div role="group" aria-label="Filter projects" className="gl seg">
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
      <ul className="more">
        {/* Hidden, not removed, so every project stays in the page. */}
        {projects.more.map(({ name, year, body, stack, url, kinds }) => (
          <li key={name} hidden={kind !== "All" && !kinds.includes(kind)}>
            <a href={url}>
              <span className="flex items-baseline justify-between gap-4">
                <span className="linked text-xl leading-[1.3] font-semibold tracking-[-0.015em]">
                  {name}
                </span>
                <span className="text-base tabular-nums">{year}</span>
              </span>
              <span className="mt-1 block text-pretty">{body}</span>
              <span className="mt-1 block text-base text-sub">{stack}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
