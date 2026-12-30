"use client";

import { useEffect, useState } from "react";

/** What each question needs: rows of INTENTS, AGENTS and TOOLS. */
const QUESTIONS = [
  { text: "Can I move my 3 pm meeting?", intent: 1, agent: 1, tools: [0, 1] },
  { text: "Who still needs a call back?", intent: 2, agent: 2, tools: [1, 2] },
  { text: "Which contacts are in Berlin?", intent: 0, agent: 0, tools: [1] },
];
const INTENTS = ["Find something", "Change something", "Follow up"];
const AGENTS = [
  {
    name: "Contacts",
    job: "Knows people and companies",
    icon: "M12 4A4 4 0 1 0 12 12A4 4 0 1 0 12 4M4 21A8 6 0 0 1 20 21",
  },
  {
    name: "Meetings",
    job: "Knows who meets when",
    icon: "M5 6H19A2 2 0 0 1 21 8V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V8A2 2 0 0 1 5 6M3 11H21M8 3V7M16 3V7",
  },
  {
    name: "Calls",
    job: "Knows recent calls",
    icon: "M6 3H9L11 8L8.5 10A12 12 0 0 0 14 15.5L16 13L21 15V18A3 3 0 0 1 18 21A15 15 0 0 1 3 6A3 3 0 0 1 6 3Z",
  },
];
const TOOLS = [
  {
    name: "Calendar",
    job: "Finds a free time",
    icon: "M12 3A9 9 0 1 0 12 21A9 9 0 1 0 12 3M12 7V12L15.5 14",
  },
  {
    name: "Records",
    job: "Finds and updates details",
    icon: "M4 6A8 3 0 1 0 20 6A8 3 0 1 0 4 6M4 6V18A8 3 0 0 0 20 18V6M4 12A8 3 0 0 0 20 12",
  },
  {
    name: "Call log",
    job: "Shows past calls",
    icon: "M4 6H20M4 12H20M4 18H13",
  },
];
/** From one row to another. */
type Wire = [from: number, to: number];
/** The intent box fills its column, so its wires meet at the middle row. */
const MIDDLE = 1;
const ROWS = [0, 1, 2];
/** Every tool some question sends an agent to. */
const AGENT_TOOLS = QUESTIONS.flatMap(({ agent, tools }) =>
  tools.map((tool): Wire => [agent, tool])
);

const centre = (row: number) => 50 + row * 100;
const across = ([a, b]: Wire) => `M0 ${centre(a)}C50 ${centre(a)} 50 ${centre(b)} 100 ${centre(b)}`;
const down = ([a, b]: Wire) => `M${centre(a)} 0C${centre(a)} 50 ${centre(b)} 50 ${centre(b)} 100`;

/** The wires between two steps. They run down the page on a phone. */
function Wires({ step, all, on }: { step: number; all: Wire[]; on: Wire[] }) {
  return (
    <div data-step={step} aria-hidden="true">
      <svg className="wire across" viewBox="0 0 100 300" preserveAspectRatio="none">
        <path d={all.map(across).join("")} />
        <path className="trace" pathLength={1} d={on.map(across).join("")} />
      </svg>
      <svg className="wire down" viewBox="0 0 300 100" preserveAspectRatio="none">
        <path d={all.map(down).join("")} />
        <path className="trace" pathLength={1} d={on.map(down).join("")} />
      </svg>
    </div>
  );
}

function Boxes({ step, items, on }: { step: number; items: typeof AGENTS; on: number[] }) {
  return (
    <ul className="nodes">
      {items.map(({ name, job, icon }, i) => (
        <li key={name} className="node" data-step={step} data-on={on.includes(i)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={icon} />
          </svg>
          <span>
            <span className="block font-semibold">{name}</span>
            <span className="hint">{job}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function ChatDemo() {
  const [asked, setAsked] = useState(0);
  // Counts up to replay the route, even for the question that is already on.
  const [run, setRun] = useState(0);
  const [picked, setPicked] = useState(false);
  const { intent, agent, tools } = QUESTIONS[asked];

  // Shows each question in turn until the visitor picks one.
  useEffect(() => {
    if (picked || !matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    const timer = setInterval(() => {
      setAsked((i) => (i + 1) % QUESTIONS.length);
      setRun((n) => n + 1);
    }, 5400);
    return () => clearInterval(timer);
  }, [picked]);

  return (
    <div className="flow" data-run={run % 2}>
      <div className="step">
        <p>Question</p>
        <div className="nodes" role="group" aria-label="Pick a question">
          {QUESTIONS.map(({ text }, i) => (
            <button
              key={text}
              type="button"
              className="node"
              aria-pressed={asked === i}
              onClick={() => {
                setAsked(i);
                setRun(run + 1);
                setPicked(true);
              }}
            >
              {text}
            </button>
          ))}
        </div>
      </div>
      <Wires step={1} all={ROWS.map((row) => [row, MIDDLE])} on={[[asked, MIDDLE]]} />
      <div className="step">
        <p>Intent</p>
        <div className="nodes">
          <ul className="node intents">
            {INTENTS.map((name, i) => (
              <li key={name} className="option" data-step={1} data-on={intent === i}>
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Wires step={2} all={ROWS.map((row) => [MIDDLE, row])} on={[[MIDDLE, agent]]} />
      <div className="step">
        <p>Agent</p>
        <Boxes step={2} items={AGENTS} on={[agent]} />
      </div>
      <Wires step={3} all={AGENT_TOOLS} on={tools.map((tool) => [agent, tool])} />
      <div className="step">
        <p>CRM tools</p>
        <Boxes step={3} items={TOOLS} on={tools} />
      </div>
      {/* Stays empty until the visitor picks, so the tour is not read out. */}
      <p role="status" className="sr-only">
        {picked &&
          `Goes to the ${AGENTS[agent].name} agent, which uses ${tools.map((i) => TOOLS[i].name).join(" and ")}.`}
      </p>
    </div>
  );
}
