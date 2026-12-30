"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Marks } from "../marks";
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

/** The article sheet with its contents list, reading progress and options. */
export function Reader({ headings, children }: ReaderProps) {
  const sheet = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState("m");
  /** Percent of the article above the middle of the screen. */
  const [read, setRead] = useState(0);
  const [current, setCurrent] = useState(headings[0]?.id);
  const [open, setOpen] = useState(false);
  const [copied, copy] = useCopy();

  // ponytail: applied after hydration, so a returning reader sees the text
  // resize once. An inline script in <head> would remove it.
  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- only the browser knows
      setSize(localStorage.getItem("text-size") ?? "m");
    } catch {
      // Storage blocked: the default is fine.
    }
  }, []);

  useEffect(() => {
    const update = () => {
      const passed = headings.filter(({ id }) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        return top !== undefined && top < innerHeight * 0.4;
      });
      setCurrent((passed.at(-1) ?? headings[0])?.id);
      if (!sheet.current) return;
      const { top, height } = sheet.current.getBoundingClientRect();
      const part = scrollY < 40 ? 0 : (innerHeight / 2 - top) / height;
      setRead(Math.round(Math.max(0, Math.min(1, part)) * 100));
    };
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, [headings]);

  const change = (next: string) => {
    setSize(next);
    try {
      localStorage.setItem("text-size", next);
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

  const sizes = (
    <div role="group" aria-label="Text size" className="seg">
      {SIZES.map(([option, label, px]) => (
        <button
          key={option}
          type="button"
          className="sg px-[18px]"
          aria-pressed={size === option}
          aria-label={label}
          onClick={() => change(option)}
        >
          <span style={{ fontSize: px }}>A</span>
        </button>
      ))}
    </div>
  );

  const copyLink = (
    <button
      type="button"
      className="bt o max-[1199px]:px-4"
      onClick={() => copy(location.origin + location.pathname)}
    >
      {copied ? "Copied" : "Copy link"}
    </button>
  );

  return (
    <div className="reading relative border-b border-line" data-size={size}>
      <span aria-hidden="true" className="prog" style={{ width: `${read}%` }} />
      <aside className="side" aria-label="On this page">
        <div className="grid grid-cols-[62px_1fr]">
          <div aria-hidden="true" className="dim v relative! mt-1.5 ml-1.5 h-[200px]!">
            <span
              className="absolute top-0 left-[-1.5px] w-1 bg-ink transition-[height] duration-200"
              style={{ height: `${read}%` }}
            />
            <span
              className="mono absolute left-[13px] -mt-2.5 transition-[top] duration-200"
              style={{ top: `${read}%` }}
            >
              {read}%
            </span>
          </div>
          {headings.length > 0 && (
            <div>
              <p className="mb-2 font-semibold">On this page</p>
              {contents}
            </div>
          )}
        </div>
      </aside>
      <div
        ref={sheet}
        className="mx-auto w-full max-w-[728px] min-w-0 border-line px-(--pad) pt-5 pb-12 desk:px-11 desk:pt-14 desk:pb-[72px] min-[1200px]:border-l"
      >
        <div className="narrow mb-[30px] flex flex-col gap-2">
          <div className="flex justify-between gap-2">
            {sizes}
            {copyLink}
          </div>
          {headings.length > 0 && (
            <button
              type="button"
              className="bt o max-[1199px]:px-4"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              On this page
            </button>
          )}
          {open && <div className="px-0.5 py-1">{contents}</div>}
        </div>
        <div className="body">{children}</div>
      </div>
      <aside className="side border-l border-line" aria-label="Reading options">
        <div className="flex flex-col items-start gap-2.5">
          {sizes}
          {copyLink}
        </div>
      </aside>
      <div className="absolute inset-x-0 top-0 hidden min-[1200px]:block">
        <Marks at={[25, 75]} />
      </div>
    </div>
  );
}
