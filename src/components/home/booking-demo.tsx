"use client";

import { useEffect, useState } from "react";

const TIMES = ["09:00", "10:30", "11:30", "13:00", "15:00", "16:30"];
/** Indexes into TIMES that are taken, for each of the five days. */
const TAKEN = [
  [0, 3],
  [1, 2, 5],
  [0, 4],
  [2, 3],
  [1, 5],
];

const format = (date: Date, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-GB", options).format(date);
const long = (date: Date) => format(date, { weekday: "long", day: "numeric", month: "long" });

function nextWeekdays() {
  const days: Date[] = [];
  const day = new Date();
  while (days.length < TAKEN.length) {
    day.setDate(day.getDate() + 1);
    if (day.getDay() % 6) days.push(new Date(day));
  }
  return days;
}

export function BookingDemo() {
  // Filled in after mount: the page is prerendered, so "tomorrow" is only
  // known in the visitor's browser.
  const [days, setDays] = useState<Date[]>();
  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState<number>();
  const [booked, setBooked] = useState(false);

  // eslint-disable-next-line react-hooks/set-state-in-effect -- only the browser knows
  useEffect(() => setDays(nextWeekdays()), []);

  const picked = days && slot !== undefined ? `${long(days[day])} at ${TIMES[slot]}` : null;
  const status = !picked
    ? "Crossed-out times are already taken."
    : booked
      ? `Booked: ${picked}. It’s only a demo, so nothing was sent.`
      : `${picked} is free.`;

  return (
    <div className="pane flex flex-col gap-5 px-[18px] py-6 desk:px-8 desk:py-[30px]">
      <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-0.5">
        <p className="text-2xl leading-tight font-semibold tracking-[-0.025em]">Intro call</p>
        <p className="text-base">30 minutes</p>
      </div>
      <div role="group" aria-label="Day" className="grid grid-cols-5 gap-2">
        {TAKEN.map((_, i) => (
          <button
            key={i}
            type="button"
            className="day"
            disabled={!days}
            aria-pressed={day === i}
            aria-label={days && long(days[i])}
            onClick={() => {
              setDay(i);
              setSlot(undefined);
              setBooked(false);
            }}
          >
            <span className="text-[15px] font-medium">
              {days ? format(days[i], { weekday: "short" }) : "\u00a0"}
            </span>
            <span className="text-[23px] leading-[1.2] font-semibold">
              {days ? days[i].getDate() : "\u00a0"}
            </span>
          </button>
        ))}
      </div>
      <div role="group" aria-label="Time" className="grid grid-cols-3 gap-2">
        {TIMES.map((time, i) => {
          const taken = TAKEN[day].includes(i);
          return (
            <button
              key={time}
              type="button"
              className="slot"
              disabled={taken || !days}
              aria-pressed={slot === i}
              aria-label={`${time}, ${taken ? "taken" : "free"}`}
              onClick={() => {
                setSlot(i);
                setBooked(false);
              }}
            >
              {time}
            </button>
          );
        })}
      </div>
      <div className="mt-auto flex min-h-[52px] flex-wrap items-center justify-between gap-x-5 gap-y-3">
        <p role="status" className="flex-[1_1_200px] text-base text-pretty">
          {status}
        </p>
        {picked && !booked && (
          <button type="button" className="btn dark" onClick={() => setBooked(true)}>
            Book this time
          </button>
        )}
      </div>
    </div>
  );
}
