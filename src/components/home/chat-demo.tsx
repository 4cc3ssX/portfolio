"use client";

import { useState } from "react";

const AGENTS = [
  ["Contacts", "Searches people and companies"],
  ["Meetings", "Checks the calendar"],
  ["Calls", "Looks through recent calls"],
];
/** Each question with the index of the agent that answers it. */
const QUESTIONS: [string, number][] = [
  ["Can I move my 3 pm meeting?", 1],
  ["Who still needs a call back?", 2],
  ["Which contacts are in Berlin?", 0],
];
const WIRE_IN = ["M0 50C32 50 22 150 50 150", "M0 150H50", "M0 250C32 250 22 150 50 150"];
const WIRE_OUT = ["C78 150 68 50 100 50", "H100", "C78 150 68 250 100 250"];

export function ChatDemo() {
  const [asked, setAsked] = useState(0);
  const agent = QUESTIONS[asked][1];

  return (
    <div className="pane route">
      <div role="group" aria-label="Example questions" className="flex flex-col gap-3.5">
        {QUESTIONS.map(([question], i) => (
          <button
            key={question}
            type="button"
            className="ask"
            aria-pressed={asked === i}
            onClick={() => setAsked(i)}
          >
            {question}
          </button>
        ))}
      </div>
      <div aria-hidden="true" className="relative hidden desk:block">
        <svg
          viewBox="0 0 100 300"
          preserveAspectRatio="none"
          fill="none"
          className="absolute inset-0 h-full w-full"
        >
          <path
            d={`${WIRE_IN.join("")}${WIRE_OUT.map((wire) => `M50 150${wire}`).join("")}`}
            stroke="#A9B4BA"
            strokeWidth="3"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d={WIRE_IN[asked] + WIRE_OUT[agent]}
            stroke="#14191C"
            strokeWidth="8"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <span className="absolute top-1/2 left-1/2 size-11 -translate-1/2 rounded-full border-[6px] border-white bg-[#14191C] shadow-[0_0_0_1px_#717D84,0_10px_18px_-8px_#14191C]" />
      </div>
      <ul className="flex flex-col gap-3.5">
        {AGENTS.map(([name, job], i) => (
          <li key={name} className="agent" data-on={agent === i}>
            <span className="font-semibold">{name}</span>
            <span className="text-[15px]">{job}</span>
          </li>
        ))}
      </ul>
      <p role="status" className="sr-only">
        {AGENTS[agent][0]} answers this question.
      </p>
    </div>
  );
}
