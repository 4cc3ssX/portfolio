/** Sets a custom property, which React's style type does not list. */
const at = (i: number) => ({ "--i": i }) as object;

export function StreetMap() {
  return (
    <svg
      viewBox="0 0 640 480"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Street map with a route to a food spot"
      className="absolute inset-0 size-full bg-paper"
    >
      <g className="stroke-(--street)">
        {Array.from({ length: 18 }, (_, i) => (
          <path key={i} d={`M${i * 40 - 40} 0l44 480`} strokeWidth={i % 4 === 1 ? 3 : 1} />
        ))}
        {Array.from({ length: 13 }, (_, i) => (
          <path key={i} d={`M0 ${i * 40 + 40}l640 -52`} strokeWidth={i % 4 === 3 ? 3 : 1} />
        ))}
      </g>
      <path
        className="route"
        pathLength={1}
        strokeWidth="9"
        d="M112 408L106 342L272 328L256 168L468 150"
      />
      <circle cx="112" cy="408" r="9" className="fill-ink" />
      <circle className="pin" cx="468" cy="150" r="19" strokeWidth="8" />
    </svg>
  );
}

export function QuestionCards() {
  return (
    <svg
      className="art h-[200px] desk:h-60"
      viewBox="0 0 400 250"
      role="img"
      aria-label="A deck of question cards. The top one is dealt and the next steps up"
    >
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${i * 43.3} ${i * -43})`}>
          <g className={`hover hover-${i}`}>
            <g className={`card-${i}`}>
              <path
                className="edge"
                d="M31.5 187L144 252V264L31.5 199ZM213.3 212L144 252V264L213.3 224Z"
              />
              <path className="face" d="M100.7 147L213.3 212L144 252L31.5 187Z" />
              <path className="rule" d="M95.5 166L171.8 210M80 175L138.8 209M64.4 184L102.5 206" />
            </g>
          </g>
        </g>
      ))}
    </svg>
  );
}

/** Pans back to front, and when each one rises. */
const PANS = [
  { x: 200, y: 90, turn: 0 },
  { x: 258, y: 123.5, turn: 1 },
  { x: 144.6, y: 122, turn: 5 },
  { x: 316, y: 157, turn: 2 },
  { x: 202.6, y: 155.5, turn: 4 },
  { x: 260.6, y: 189, turn: 3 },
];

export function MakeupPans() {
  return (
    <svg
      className="art h-[200px] desk:h-60"
      viewBox="0 0 400 250"
      role="img"
      aria-label="A makeup palette. Each pan rises in turn"
    >
      <path
        className="edge"
        d="M78.8 122L260.6 227V241L78.8 136ZM381.9 157L260.6 227V241L381.9 171Z"
      />
      <path className="face" d="M200 52L381.9 157L260.6 227L78.8 122Z" />
      {PANS.map(({ x, y, turn }) => (
        <g key={turn} transform={`translate(${x} ${y})`}>
          <g className={`pan ${turn === 3 ? "up" : ""}`} style={at(turn)}>
            <ellipse className="edge" rx="30.6" ry="17.7" />
            <g className="wall">
              <path d="M-30.6 -24H30.6V0H-30.6Z" />
              <path className="stroke-ink" d="M-30.6 -24V0M30.6 -24V0" />
            </g>
            <g className="lid">
              <ellipse className="top-face" rx="30.6" ry="17.7" />
              <ellipse className="ring" rx="20.8" ry="12" />
            </g>
          </g>
        </g>
      ))}
    </svg>
  );
}

export function CodeKeys() {
  return (
    <svg
      className="art h-[200px] desk:h-[204px]"
      viewBox="0 22 400 212"
      role="img"
      aria-label="Six bars, one for each digit of a login code, rising one after another"
    >
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i} transform={`translate(${i * 25.98} ${i * 15})`}>
          <g className={`key ${i === 3 ? "up" : ""}`} style={at(i)}>
            <path
              className="edge"
              d="M64.8 126L85.5 138V152L64.8 140ZM189.5 78L85.5 138V152L189.5 92Z"
            />
            <path className="face" d="M168.7 66L189.5 78L85.5 138L64.8 126Z" />
          </g>
        </g>
      ))}
    </svg>
  );
}
