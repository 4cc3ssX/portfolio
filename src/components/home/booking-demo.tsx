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
/** Starts with what the button shows, so asking for it by voice works. */
const label = (date: Date) => format(date, { weekday: "short", day: "numeric", month: "long" });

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

  const picked = days && slot !== undefined ? `${label(days[day])} at ${TIMES[slot]}` : null;
  const status = !picked
    ? "Crossed-out times are already taken."
    : booked
      ? `Booked: ${picked}. It’s only a demo, so nothing was sent.`
      : `${picked} is free.`;

  return (
    <div className="c w2">
      <div className="flex items-baseline justify-between">
        <p className="text-xl leading-[1.55] font-semibold">Intro call</p>
        <p className="text-sub">30 minutes</p>
      </div>
      <div role="group" aria-label="Pick a day" className="mt-[18px] grid grid-cols-5 gap-2">
        {TAKEN.map((_, i) => (
          <button
            key={i}
            type="button"
            className="pick min-h-[74px]"
            disabled={!days}
            aria-pressed={day === i}
            aria-label={days && label(days[i])}
            onClick={() => {
              setDay(i);
              setSlot(undefined);
              setBooked(false);
            }}
          >
            <span className="block text-[15px]">
              {days ? format(days[i], { weekday: "short" }) : "\u00a0"}
            </span>{" "}
            <span className="block text-[21px] font-semibold">
              {days ? days[i].getDate() : "\u00a0"}
            </span>
          </button>
        ))}
      </div>
      <div role="group" aria-label="Pick a time" className="mt-3 grid grid-cols-3 gap-2">
        {TIMES.map((time, i) => {
          const taken = TAKEN[day].includes(i);
          return (
            <button
              key={time}
              type="button"
              className={`pick min-h-[52px] font-medium ${taken ? "taken" : ""}`}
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
      <div className="mt-4 flex min-h-12 flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p role="status" className="flex-[1_1_200px] text-base">
          {status}
        </p>
        {picked && !booked && (
          <button type="button" className="bt pop flex-none" onClick={() => setBooked(true)}>
            Book this time
          </button>
        )}
      </div>
    </div>
  );
}
