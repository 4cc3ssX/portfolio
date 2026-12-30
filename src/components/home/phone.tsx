"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

/** The phone's width, how far it can be dragged, and how far it springs. */
const WIDE = { width: 390, min: 300, max: 430, spring: 46 };
const NARROW = { width: 230, min: 212, max: 244, spring: 14 };
/** On a wide screen, the tiles sit two to a row between these widths. */
const TWO_TILES = [290, 424];
const STEPS: Record<string, number> = {
  ArrowRight: 10,
  ArrowUp: 10,
  ArrowLeft: -10,
  ArrowDown: -10,
};

const TILES = [
  {
    name: "Street food",
    d: "M6 26H78A36 34 0 0 1 6 26ZM28 62H56",
    steam: ["M26 16q-6 -8 0 -16", "M42 16q-6 -8 0 -16", "M58 16q-6 -8 0 -16"],
  },
  {
    name: "Cafés",
    d: "M18 14H62V42A14 14 0 0 1 48 56H32A14 14 0 0 1 18 42ZM62 20H70A9 9 0 0 1 70 40H62M8 63H72",
  },
  { name: "Dessert", d: "M22 30A20 20 0 0 1 62 30ZM22 30L42 62L62 30M42 10V3" },
];

/** The NaviBite screen on graph paper, measured. Its width can be dragged. */
export function Phone() {
  const phone = useRef<HTMLDivElement>(null);
  // Unset until mounted: the stylesheet fits the phone to the space there is.
  const [width, setWidth] = useState<number>();
  const [limits, setLimits] = useState([WIDE.min, WIDE.max]);
  const [sizes, setSizes] = useState(true);
  const [ruler, setRuler] = useState({ x: 0, y: 0, on: false });

  useEffect(() => {
    const { width, min, max, spring } = matchMedia("(min-width: 900px)").matches ? WIDE : NARROW;
    const fitted = phone.current?.offsetWidth ?? width;
    setLimits([Math.min(min, fitted), fitted < width ? fitted : max]);
    setWidth(fitted);
    if (fitted < width || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Springs wider once, to show that the width is live.
    const start = performance.now() + 1100;
    let frame = requestAnimationFrame(function step(now) {
      const t = (now - start) / 1000;
      if (t > 1.5) return setWidth(fitted);
      if (t > 0) setWidth(Math.round(fitted + spring * Math.exp(-3 * t) * Math.sin(9 * t)));
      frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const shown = width ?? WIDE.width;
  const narrow = limits[1] <= NARROW.max;
  const resize = (next: number) =>
    setWidth(Math.max(limits[0], Math.min(limits[1], Math.round(next))));

  const grab = (event: PointerEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.currentTarget.focus({ preventScroll: true });
    event.currentTarget.setPointerCapture(event.pointerId);
    const from = event.clientX;
    const drag = event.currentTarget;
    // The phone is centred, so its edge moves half as far as its width grows.
    const move = ({ clientX }: globalThis.PointerEvent) => resize(shown + 2 * (clientX - from));
    drag.addEventListener("pointermove", move);
    drag.addEventListener(
      "lostpointercapture",
      () => drag.removeEventListener("pointermove", move),
      {
        once: true,
      }
    );
  };

  const nudge = (event: KeyboardEvent) => {
    if (!STEPS[event.key]) return;
    event.preventDefault();
    resize(shown + STEPS[event.key]);
  };

  const measure = ({ currentTarget, clientX, clientY, pointerType }: PointerEvent) => {
    if (pointerType === "touch") return;
    const box = currentTarget.getBoundingClientRect();
    setRuler({
      x: Math.round(clientX - box.left),
      y: Math.round(clientY - box.top),
      on: true,
    });
  };

  return (
    <div
      className="stage grid-paper w2"
      onPointerMove={measure}
      onPointerLeave={() => setRuler({ ...ruler, on: false })}
    >
      <div ref={phone} className="phone" style={{ width }}>
        <div
          className="box plot flex h-12 items-center gap-3 rounded-xl! px-4 text-base whitespace-nowrap text-sub"
          style={{ "--d": ".35s" } as object}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            className="flex-none stroke-ink"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <circle cx="8" cy="8" r="6" />
            <path d="M13 13L18 18" />
          </svg>
          Mohinga near me
        </div>
        <div className="box plot mt-4 h-[236px]" style={{ "--d": ".5s" } as object}>
          <svg
            viewBox="0 0 358 236"
            aria-hidden="true"
            className="-mt-px block h-[236px] w-full overflow-visible"
          >
            <path
              className="road"
              d="M-80 83L438 37M-80 176L438 124M66 -236L132 472M196 -236L256 472M-44 0L-22 236M366 0L386 236M-80 -30L438 -76M-80 290L438 238"
            />
            <path
              className="route"
              pathLength={1}
              strokeWidth="4"
              d="M50 206L44 164L102 158L94 68L270 51"
            />
            <circle className="pin" cx="270" cy="51" r="9" strokeWidth="4" />
          </svg>
        </div>
        <div
          className="plot mt-4 grid h-[150px] grid-cols-[repeat(auto-fit,minmax(var(--tile),1fr))] gap-4 overflow-hidden"
          style={{ "--d": ".65s" } as object}
        >
          {TILES.map(({ name, d, steam }) => (
            <div
              key={name}
              className="box flex h-[150px] flex-col items-center justify-between px-2 pt-[26px] pb-3 desk:px-4"
            >
              <svg
                width="84"
                height="64"
                viewBox="0 0 84 64"
                fill="none"
                className="flex-none stroke-ink"
                aria-hidden="true"
              >
                {steam?.map((path, i) => (
                  <path key={path} className="steam" style={{ "--i": i } as object} d={path} />
                ))}
                <path d={d} />
              </svg>
              <span className="self-start text-sm leading-[1.55] font-medium tracking-[-0.02em] whitespace-nowrap desk:text-[15px] desk:leading-[1.55] desk:tracking-normal">
                {name}
              </span>
            </div>
          ))}
        </div>
        <div
          className="plot mt-4 flex h-12 items-center justify-center rounded-xl bg-ink text-base font-medium text-paper"
          style={{ "--d": ".8s" } as object}
        >
          Show the way
        </div>
        <div className="sizes" data-on={sizes} aria-hidden="true">
          <span className="lead -top-[34px] left-0 h-[63px] w-px" />
          <span className="lead -top-[34px] right-0 h-[63px] w-px" />
          <span className="dim inset-x-0 -top-[26px]" />
          <span className="mono absolute inset-x-0 -top-[50px] text-center">{width}</span>
          <div className="beside">
            <span className="lead top-[29px] left-[calc(100%-10px)] h-px w-[calc(var(--beside-right)+16px)] desk:w-[60px]" />
            <span className="lead top-[77px] left-[calc(100%-10px)] h-px w-[calc(var(--beside-right)+16px)] desk:w-[60px]" />
            <span className="dim v top-[29px] left-[calc(100%+var(--beside-right))] h-12!" />
            <span className="mono absolute top-11 left-[calc(100%+var(--beside-right)+9px)]">
              48
            </span>
            <span className="lead top-[93px] right-[calc(100%-10px)] h-px w-[46px] desk:w-[65px]" />
            <span className="lead top-[329px] right-[calc(100%-10px)] h-px w-[46px] desk:w-[65px]" />
            <span className="dim v top-[93px] left-[calc(-1*var(--beside-left))] h-[236px]!" />
            <span className="mono absolute top-[202px] right-[calc(100%+var(--beside-left)+9px)]">
              236
            </span>
          </div>
          <div
            className="transition-opacity"
            style={{ opacity: narrow || (shown >= TWO_TILES[0] && shown < TWO_TILES[1]) ? 1 : 0 }}
          >
            <span className="dim top-[421px] left-[calc(50%-8px)] w-4" />
            <span className="mono absolute top-[396px] left-[calc(50%-20px)] w-10 text-center text-sm! leading-[1.3]!">
              16
            </span>
          </div>
          <span className="dim top-[588px] left-0 w-4" />
          <span className="mono absolute top-[579px] left-6">16</span>
        </div>
        <button
          type="button"
          role="slider"
          className="grip"
          aria-label="Phone width in pixels"
          aria-valuemin={limits[0]}
          aria-valuemax={limits[1]}
          aria-valuenow={shown}
          onPointerDown={grab}
          onKeyDown={nudge}
        >
          <span />
        </button>
      </div>
      <div className="ruler" data-on={ruler.on} aria-hidden="true">
        <span className="inset-x-0 h-px" style={{ top: ruler.y }} />
        <span className="inset-y-0 w-px" style={{ left: ruler.x }} />
        <span
          className="mono my-2 px-[7px] py-0.5 whitespace-nowrap text-paper"
          style={{
            left: ruler.x,
            top: ruler.y,
            transform: `translateX(${ruler.x > 530 ? "calc(-100% - 8px)" : "8px"})`,
          }}
        >
          {ruler.x}, {ruler.y}
        </span>
      </div>
      <button
        type="button"
        className="bt o absolute! right-2 bottom-5 px-2.5! max-[1199px]:hidden"
        onClick={() => setSizes(!sizes)}
      >
        {sizes ? "Hide sizes" : "Show sizes"}
      </button>
    </div>
  );
}
