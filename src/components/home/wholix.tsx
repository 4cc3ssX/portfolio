import wholix from "@/content/wholix.json";
import { Marks } from "../marks";
import { BookingDemo } from "./booking-demo";
import { ChatDemo } from "./chat-demo";

/** Where each bar of the voice recording starts. It is as long below the middle. */
const BARS = [
  43, 37, 28, 18, 33, 22, 6, 16, 11, 30, 38, 24, 8, 20, 2, 19, 34, 26, 13, 29, 40, 33, 17, 4, 23,
  12, 31, 39, 27, 15, 35, 42,
];

export function Wholix() {
  const { heading, body, scheduling, notetaker, voice, chat, frontend } = wholix;
  return (
    <section id="wholix">
      <div className="hd grid gap-y-3.5 desk:grid-cols-2 desk:items-end">
        <h2 className="reveal">
          {heading[0]}
          <br />
          {heading[1]}
        </h2>
        <p className="desk:pl-7">{body}</p>
        <Marks />
      </div>

      <article className="row">
        <div className="c w2">
          <h3>{scheduling.name}</h3>
          <p className="mt-2.5 max-w-[460px]">{scheduling.body}</p>
          <ul className="list">
            {scheduling.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>
        <BookingDemo />
        <Marks />
      </article>

      <div className="row">
        <article className="c w2">
          <h3>{notetaker.name}</h3>
          <p className="mt-2.5 max-w-[520px]">{notetaker.body}</p>
          <div
            role="img"
            aria-label="A meeting transcript becoming a summary and two tasks"
            className="mt-[26px] min-h-[392px] text-base desk:min-h-0"
          >
            <div className="flex flex-col gap-[5px]">
              {notetaker.transcript.map((line, i) => (
                <p key={line} className="typed" style={{ "--i": i } as object}>
                  {line}
                </p>
              ))}
            </div>
            <div className="summary mt-[47px] -mb-0.5 ml-[18px] rounded-lg border border-ink bg-paper px-[18px] py-4 desk:mt-4 desk:mb-0 desk:ml-[72px] desk:px-6 desk:py-5">
              <p className="text-[17px] font-semibold">Summary</p>
              <p>{notetaker.summary}</p>
              <p className="mt-2.5 text-[17px] font-semibold">Tasks</p>
              {notetaker.tasks.map((task, i) => (
                <p key={task} className="mt-1.5 flex items-center gap-3">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    className="flex-none stroke-ink"
                    strokeWidth="2"
                  >
                    <rect x="1" y="1" width="18" height="18" rx="4" strokeWidth="1.25" />
                    <path
                      className="tick"
                      style={{ "--i": i } as object}
                      pathLength={1}
                      d="M5 10.5L8.5 14L15 6.5"
                    />
                  </svg>
                  {task}
                </p>
              ))}
            </div>
          </div>
        </article>

        <article className="c w2">
          <h3>{voice.name}</h3>
          <p className="mt-2.5 max-w-[520px]">{voice.body}</p>
          <svg
            viewBox="0 0 560 96"
            aria-hidden="true"
            className="mt-[26px] block h-16 w-full desk:h-[84px] stroke-ink"
            strokeWidth="4"
            strokeLinecap="round"
          >
            {BARS.map((top, i) => (
              <path
                key={i}
                className="wave"
                style={{ "--i": (i * 7) % 11 } as object}
                d={`M${(10 + i * 17.4).toFixed(1)} ${top}V${96 - top}`}
              />
            ))}
          </svg>
          <ol aria-label="Example call" className="mt-3.5 flex flex-col gap-[9px] text-base">
            {voice.call.map(({ who, text }, i) => (
              <li key={text} className="say" data-who={who} style={{ "--i": i } as object}>
                {text}
              </li>
            ))}
          </ol>
        </article>
        <Marks />
      </div>

      <article className="relative border-b border-line px-(--pad) py-10">
        <div className="mb-[26px] grid gap-x-14 gap-y-2.5 desk:mb-[34px] desk:grid-cols-2">
          <h3>{chat.name}</h3>
          <div>
            <p className="desk:max-w-[560px]">{chat.body}</p>
            <p className="mt-2.5 font-semibold desk:mt-3.5">{chat.hint}</p>
          </div>
        </div>
        <ChatDemo />
        <Marks />
      </article>

      <article className="row">
        <div className="c w2">
          <h3>{frontend.name}</h3>
          <p className="mt-2.5 max-w-[460px]">{frontend.body[0]}</p>
          <p className="mt-3.5">{frontend.body[1]}</p>
        </div>
        <div className="c w2">
          <svg
            viewBox="0 0 584 170"
            role="img"
            aria-label={`JavaScript loaded at startup, before and now: ${frontend.startup.result}`}
            className="mono block h-auto w-full max-w-[584px] overflow-visible fill-none stroke-ink"
          >
            <path d="M1 26H561V60H1ZM1 14H561M-3 18L5 10M557 18L565 10" />
            <path d="M561 60V80" className="stroke-(--edge)" strokeDasharray="3 5" />
            <text x="12" y="48" className="chart-text">
              Before
            </text>
            <rect className="now fill-ink" x="1" y="80" width="53" height="34" />
            <text x="12" y="102" className="chart-text small fill-paper!">
              Now
            </text>
            <path d="M54 150H561M50 154L58 146M557 154L565 146" />
            <text x="308" y="142" textAnchor="middle" className="chart-text">
              {frontend.startup.result}
            </text>
          </svg>
          <dl className="mt-3.5">
            {frontend.cuts.map(({ label, result }) => (
              <div
                key={label}
                className="flex items-baseline justify-between gap-5 border-t border-line py-[7px]"
              >
                <dt>{label}</dt>
                <dd className="mono flex-none">{result}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-2 text-[15px] text-sub">{frontend.note}</p>
        </div>
        <Marks />
      </article>
    </section>
  );
}
