"use client";

import { useEffect, useRef } from "react";

const TRIGGERS = ["scroll", "pointermove", "touchstart", "keydown"] as const;

/**
 * Canvas behind the page that replaces every <svg data-stage> with 3D tubes.
 *
 * three.js is fetched on the first interaction, so it never competes with the
 * first paint. Reduced motion, data saver and missing graphics keep the SVGs.
 */
export function Stage() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const { connection } = navigator as { connection?: { saveData?: boolean } };
    if (connection?.saveData || !matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      return;
    }

    let gone = false;
    let stop: (() => void) | undefined;
    const forget = () => TRIGGERS.forEach((name) => removeEventListener(name, start));
    const start = async () => {
      forget();
      try {
        const { mountStage } = await import("./stage-scene");
        if (gone || !container.current) return;
        const unmount = await mountStage(container.current);
        if (gone) unmount();
        else stop = unmount;
      } catch (error) {
        // The SVGs are still there.
        console.warn("3D stage unavailable", error);
      }
    };
    TRIGGERS.forEach((name) => addEventListener(name, start, { passive: true }));

    return () => {
      gone = true;
      forget();
      stop?.();
    };
  }, []);

  return (
    <div
      ref={container}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-clip"
    />
  );
}
