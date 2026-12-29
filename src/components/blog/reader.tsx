"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useCopy } from "../use-copy";

interface ReaderProps {
  headings: { id: string; title: string }[];
  children: ReactNode;
}

const SIZES = [
  ["s", "Smaller text", 15],
  ["m", "Normal text", 19],
  ["l", "Larger text", 24],
] as const;

const DEFAULTS = { size: "m", dark: false };

/** The article sheet with its contents list and reading options. */
export function Reader({ headings, children }: ReaderProps) {
  const [options, setOptions] = useState(DEFAULTS);
  const [current, setCurrent] = useState(headings[0]?.id);
  const [open, setOpen] = useState(false);
  const [copied, copy] = useCopy();

  // ponytail: applied after hydration, so a returning dark reader sees one
  // light frame first. An inline script in <head> would remove it.
  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- only the browser knows
      setOptions({ ...DEFAULTS, ...JSON.parse(localStorage.getItem("reader") ?? "{}") });
    } catch {
      // Storage blocked or corrupted: the defaults are fine.
    }
  }, []);

  useEffect(() => {
    const update = () => {
      const passed = headings.filter(({ id }) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        return top !== undefined && top < innerHeight * 0.4;
      });
      setCurrent((passed.at(-1) ?? headings[0])?.id);
    };
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, [headings]);

  const change = (patch: Partial<typeof DEFAULTS>) => {
    const next = { ...options, ...patch };
    setOptions(next);
    try {
      localStorage.setItem("reader", JSON.stringify(next));
    } catch {
      // Still applies to this visit.
    }
  };

  const contents = (
    <ol className="toc">
      {headings.map(({ id, title }) => (
        <li key={id}>
          <a
            href={`#${id}`}
            aria-current={current === id ? "location" : undefined}
            onClick={() => setOpen(false)}
          >
            {title}
          </a>
        </li>
      ))}
    </ol>
  );

  const tools = (
    <div className="gl tools">
      <div role="group" aria-label="Text size" className="flex">
        {SIZES.map(([size, label, px]) => (
          <button
            key={size}
            type="button"
            className="sg"
            aria-pressed={options.size === size}
            aria-label={label}
            onClick={() => change({ size })}
          >
            <span style={{ fontSize: px }}>A</span>
          </button>
        ))}
      </div>
      <button
        type="button"
        className="sg"
        aria-label={options.dark ? "Switch to light mode" : "Switch to dark mode"}
        onClick={() => change({ dark: !options.dark })}
      >
        {options.dark ? "Light" : "Dark"}
      </button>
      <button
        type="button"
        className="sg"
        onClick={() => copy(location.origin + location.pathname)}
      >
        {copied ? "Copied" : "Copy link"}
      </button>
    </div>
  );

  return (
    <div className="wrap agrid" data-dark={options.dark ? "yes" : "no"} data-size={options.size}>
      <aside className="side" aria-label="On this page">
        {headings.length > 0 && (
          <>
            <p className="pb-2.5 pl-6 text-base font-semibold">On this page</p>
            {contents}
          </>
        )}
      </aside>
      <div className="gl sheet">
        <div className="mbar">
          {tools}
          {headings.length > 0 && (
            <button
              type="button"
              className="sg bg-soft"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              On this page
            </button>
          )}
          {open && contents}
        </div>
        <div className="body">{children}</div>
      </div>
      <aside className="side" aria-label="Reading options">
        {tools}
      </aside>
    </div>
  );
}
