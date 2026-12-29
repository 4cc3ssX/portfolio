import wholix from "@/content/wholix.json";
import { TrimmedTree } from "./art";
import { BookingDemo } from "./booking-demo";
import { ChatDemo } from "./chat-demo";

/** The bars of a voice recording. They move in six groups. */
const BARS =
  "M8.0 27.3V36.7M22.2 24.2V39.8M36.5 17.7V46.3M50.7 11.2V52.8M65.0 15.9V48.1M79.2 7.3V56.7M93.5 13.8V50.2M107.7 21.6V42.4M122.0 25.8V38.2M136.2 19.0V45.0M150.4 9.6V54.4M164.7 6.0V58.0M178.9 12.8V51.2M193.2 20.0V44.0M207.4 26.8V37.2M221.7 28.4V35.6M235.9 28.4V35.6M250.1 26.8V37.2M264.4 21.1V42.9M278.6 13.8V50.2M292.9 18.5V45.5M307.1 10.2V53.8M321.4 16.4V47.6M335.6 22.6V41.4M349.9 27.3V36.7M364.1 28.4V35.6M378.3 25.2V38.8M392.6 16.9V47.1M406.8 8.6V55.4M421.1 14.3V49.7M435.3 6.5V57.5M449.6 11.7V52.3M463.8 19.0V45.0M478.0 24.2V39.8M492.3 27.8V36.2M506.5 28.4V35.6M520.8 26.3V37.7M535.0 19.5V44.5M549.3 12.2V51.8M563.5 16.9V47.1M577.8 23.2V40.8M592.0 26.8V37.2";

const WAVE = Array.from({ length: 6 }, (_, group) =>
  (BARS.match(/M[^M]+/g) ?? []).filter((_, i) => i % 6 === group).join("")
);

export function Wholix() {
  const { scheduling, notetaker, voice, chat, frontend } = wholix;
  return (
    <section id="wholix" className="sec">
      <div className="wrap relative">
        <h2 className="h2">{wholix.heading}</h2>
        <p className="mt-5 max-w-[33em] text-xl leading-normal text-pretty">{wholix.body}</p>

        <article className="gl split reveal mt-10 desk:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
          <div className="copy">
            <h3 className="h3">{scheduling.name}</h3>
            <p className="text-pretty">{scheduling.body}</p>
            <ul className="feat">
              {scheduling.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <p className="mt-auto font-semibold">{scheduling.hint}</p>
          </div>
          <BookingDemo />
        </article>

        <div className="mt-10 grid gap-6 desk:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
          <article className="gl card reveal flex flex-col gap-4">
            <h3 className="h3 small">{notetaker.name}</h3>
            <p className="text-pretty">{notetaker.body}</p>
            <div
              role="img"
              aria-label="Example: four lines of a meeting transcript become a short summary and two tasks"
              className="mt-auto"
            >
              <div className="rounded-3xl border border-line px-[22px] pt-[18px] pb-10 text-base">
                {notetaker.transcript.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
              <div className="mx-3.5 -mt-6 flex flex-col gap-2.5 rounded-3xl bg-card px-[22px] py-5 shadow-[0_16px_34px_-20px_var(--sh1)]">
                <p className="font-semibold">Summary</p>
                <p className="pb-1 text-[17px] text-pretty">{notetaker.summary}</p>
                <p className="font-semibold">Tasks</p>
                {notetaker.tasks.map((task) => (
                  <p key={task} className="flex items-center gap-3">
                    <span className="size-5 flex-none rounded-[7px] border-2 border-ink" />
                    {task}
                  </p>
                ))}
              </div>
            </div>
          </article>

          <article className="gl card reveal flex flex-col gap-4">
            <h3 className="h3 small">{voice.name}</h3>
            <p className="text-pretty text-sub">{voice.body}</p>
            <svg
              viewBox="0 0 600 64"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="my-1.5 block h-16 w-full"
            >
              <g className="wave" strokeWidth="5" strokeLinecap="round" fill="none">
                {WAVE.map((d) => (
                  <path key={d} d={d} vectorEffect="non-scaling-stroke" />
                ))}
              </g>
            </svg>
            <ol
              aria-label="Example call"
              className="call mt-auto flex flex-col gap-2.5 text-[17px] leading-[1.45]"
            >
              {voice.call.map(({ who, text }) => (
                <li key={text} className="say" data-who={who}>
                  {text}
                </li>
              ))}
            </ol>
          </article>
        </div>

        <article className="gl split reveal mt-10">
          <div className="copy desk:grid! desk:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] desk:gap-x-16!">
            <h3 className="h3">{chat.name}</h3>
            <div className="flex flex-col gap-[18px]">
              <p className="text-pretty">{chat.body}</p>
              <p className="font-semibold">{chat.hint}</p>
            </div>
          </div>
          <ChatDemo />
        </article>

        <article className="gl card reveal mt-10 grid items-start gap-x-16 gap-y-9 desk:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] desk:p-12">
          <div className="flex flex-col gap-[18px]">
            <h3 className="h3">{frontend.name}</h3>
            {frontend.body.map((text) => (
              <p key={text} className="text-pretty">
                {text}
              </p>
            ))}
            <TrimmedTree />
          </div>
          <div>
            <div
              aria-hidden="true"
              className="flex flex-wrap gap-x-6 gap-y-1.5 pb-[22px] text-base"
            >
              <span className="flex items-center gap-2.5">
                <span className="rod w-7" />
                Before
              </span>
              <span className="flex items-center gap-2.5">
                <span className="rod new w-7" />
                After
              </span>
            </div>
            <dl className="flex flex-col gap-[22px]">
              {frontend.cuts.map(({ label, result, remaining }) => (
                <div
                  key={label}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-5 gap-y-2"
                >
                  <dt>{label}</dt>
                  <dd className="text-2xl leading-[1.2] font-semibold tracking-[-0.025em]">
                    {result}
                  </dd>
                  <dd aria-hidden="true" className="col-span-2 flex flex-col gap-[5px]">
                    <span className="rod" />
                    <span className="rod new" style={{ "--w": `${remaining}%` } as object} />
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-[22px] text-[15px] text-pretty text-sub">{frontend.note}</p>
          </div>
        </article>
      </div>
    </section>
  );
}
