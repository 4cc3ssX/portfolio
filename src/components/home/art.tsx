/* Illustrations for the project cards, exported from the design file. */

export function StreetMap() {
  return (
    <svg
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 880 520"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Illustrated street map with food spots and a route to one of them"
    >
      <g transform="rotate(-7 440 260)">
        <rect className="fill-(--land)" x="-80" y="-120" width="1040" height="520" />
        <path
          className="stroke-(--road)"
          d="M-23 -120V390M15 -120V390M53 -120V390M91 -120V390M129 -120V390M167 -120V390M205 -120V390M243 -120V390M281 -120V390M319 -120V390M357 -120V390M395 -120V390M433 -120V390M471 -120V390M509 -120V390M547 -120V390M585 -120V390M623 -120V390M661 -120V390M699 -120V390M737 -120V390M775 -120V390M813 -120V390M851 -120V390M889 -120V390M927 -120V390"

          strokeWidth="5"
          fill="none"
        />
        <path
          className="stroke-(--road)"
          d="M-61 -120V395M205 -120V395M395 -120V395M585 -120V395M775 -120V395M-80 -60H960M-80 62H960M-80 150H960M-80 270H960M-80 372H960"

          strokeWidth="13"
          fill="none"
        />
        <circle className="fill-(--ink)" cx="129" cy="70" r="7" />
        <circle className="fill-(--ink)" cx="281" cy="215" r="7" />
        <circle className="fill-(--ink)" cx="357" cy="100" r="7" />
        <circle className="fill-(--ink)" cx="471" cy="318" r="7" />
        <circle className="fill-(--ink)" cx="737" cy="95" r="7" />
        <circle className="fill-(--ink)" cx="661" cy="262" r="7" />
        <circle className="fill-(--ink)" cx="129" cy="318" r="7" />
        <path
          className="stroke-(--route)"
          d="M205 360V270H395V150H585"
          fill="none"

          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          className="fill-(--inv) stroke-(--route)"
          cx="205"
          cy="360"
          r="11"
          strokeWidth="6"
        />
        <circle
          className="fill-(--inv) stroke-(--route)"
          cx="585"
          cy="150"
          r="21"
          strokeWidth="6"
        />
      </g>
    </svg>
  );
}

export function GroupChat() {
  return (
    <svg
      className="mb-2.5 block h-auto w-full"
      viewBox="0 0 520 230"
      role="img"
      aria-label="One question going out to six players in a group chat"
    >
      <path
        className="stroke-(--wire)"
        d="M120 115H212Q230 115 230 97.0V40.0Q230 22 248 22H400"
        fill="none"

        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        className="stroke-(--wire)"
        d="M120 115H212Q230 115 230 97.0V77.0Q230 59 248 59H400"
        fill="none"

        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        className="stroke-(--wire)"
        d="M120 115H220.5Q230 115 230 105.5V105.5Q230 96 239.5 96H400"
        fill="none"

        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        className="stroke-(--wire)"
        d="M120 115H221.0Q230 115 230 124.0V124.0Q230 133 239.0 133H400"
        fill="none"

        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        className="stroke-(--wire)"
        d="M120 115H212Q230 115 230 133.0V152.0Q230 170 248 170H400"
        fill="none"

        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        className="stroke-(--wire)"
        d="M120 115H212Q230 115 230 133.0V189.0Q230 207 248 207H400"
        fill="none"

        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle className="fill-(--fill) stroke-(--fill)" cx="426" cy="22" r="15" strokeWidth="3" />
      <path
        className="stroke-(--onfill)"
        d="M419 22L424.5 27L433.5 17"
        fill="none"

        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle className="fill-(--fill) stroke-(--fill)" cx="426" cy="59" r="15" strokeWidth="3" />
      <path
        className="stroke-(--onfill)"
        d="M419 59L424.5 64L433.5 54"
        fill="none"

        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle className="fill-(--inv) stroke-(--ink)" cx="426" cy="96" r="15" strokeWidth="3" />
      <circle className="fill-(--fill) stroke-(--fill)" cx="426" cy="133" r="15" strokeWidth="3" />
      <path
        className="stroke-(--onfill)"
        d="M419 133L424.5 138L433.5 128"
        fill="none"

        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle className="fill-(--inv) stroke-(--ink)" cx="426" cy="170" r="15" strokeWidth="3" />
      <circle className="fill-(--fill) stroke-(--fill)" cx="426" cy="207" r="15" strokeWidth="3" />
      <path
        className="stroke-(--onfill)"
        d="M419 207L424.5 212L433.5 202"
        fill="none"

        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect className="fill-(--fill)" x="60" y="79" width="72" height="72" rx="24" />
      <path
        className="stroke-(--onfill)"
        d="M86 107A10.5 10.5 0 1 1 101 116Q96 119 96 124"
        fill="none"

        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle className="fill-(--onfill)" cx="96" cy="134" r="3.2" />
    </svg>
  );
}

export function MakeupPans() {
  return (
    <svg
      className="mb-2.5 block h-auto w-full stroke-edge stroke-[2.5]"
      viewBox="0 0 520 230"
      role="img"
      aria-label="Six glossy makeup pans, light to dark"
    >
      <rect x="24" y="8" width="472" height="214" rx="40" stroke="none" className="fill-(--land)" />
      <path
        d="M62 14H458"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity=".5"
      />
      <circle cx="118" cy="66" r="42" fill="#F4F0EE" />
      <path
        d="M89 56A31 31 0 0 1 114 35"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity=".8"
      />
      <circle cx="260" cy="66" r="42" fill="#DDD5D1" />
      <path
        d="M231 56A31 31 0 0 1 256 35"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity=".8"
      />
      <circle cx="402" cy="66" r="42" fill="#BDB3AF" />
      <path
        d="M373 56A31 31 0 0 1 398 35"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity=".8"
      />
      <circle cx="118" cy="164" r="42" fill="#8F8683" />
      <path
        d="M89 154A31 31 0 0 1 114 133"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity=".8"
      />
      <circle cx="260" cy="164" r="42" fill="#5F5957" />
      <path
        d="M231 154A31 31 0 0 1 256 133"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity=".8"
      />
      <circle cx="402" cy="164" r="42" fill="#2B2928" />
      <path
        d="M373 154A31 31 0 0 1 398 133"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity=".8"
      />
    </svg>
  );
}

/** A tree of code losing its branches, in step with the bars next to it. */
export function TrimmedTree() {
  return (
    <div
      className="trim"
      role="img"
      aria-label="Illustration: a tree of code loses its unneeded branches, and the few that remain feed one small, finished app"
    >
      <div className="caption" aria-hidden="true">
        <span>The original app</span>
        <span>Removing what it doesn’t need</span>
        <span>What’s left</span>
      </div>
      <svg
        viewBox="0 0 512 190"
        aria-hidden="true"
        className="block h-[118px] w-full overflow-visible desk:h-auto"
      >
        <g className="ghost">
          <path
            className="w"
            d="M44 95C92 95 84 19 132 19M170 19C220 19 212 9.5 262 9.5M170 19C220 19 212 28.5 262 28.5M170 57C220 57 212 47.5 262 47.5M170 95C220 95 212 104.5 262 104.5M44 95C92 95 84 133 132 133M170 133C220 133 212 123.5 262 123.5M170 133C220 133 212 142.5 262 142.5M170 171C220 171 212 180.5 262 180.5"
          />
          <rect x="132" y="6" width="38" height="26" rx="9" />
          <rect x="262" y="3.5" width="84" height="12" rx="6" />
          <rect x="262" y="22.5" width="52" height="12" rx="6" />
          <rect x="262" y="41.5" width="62" height="12" rx="6" />
          <rect x="262" y="98.5" width="80" height="12" rx="6" />
          <rect x="132" y="120" width="38" height="26" rx="9" />
          <rect x="262" y="117.5" width="48" height="12" rx="6" />
          <rect x="262" y="136.5" width="76" height="12" rx="6" />
          <rect x="262" y="174.5" width="54" height="12" rx="6" />
        </g>
        <g className="gone g1">
          <path
            className="w"
            d="M44 95C92 95 84 19 132 19M170 19C220 19 212 9.5 262 9.5M170 19C220 19 212 28.5 262 28.5"
          />
          <rect x="132" y="6" width="38" height="26" rx="9" />
          <rect x="262" y="3.5" width="84" height="12" rx="6" />
          <rect x="262" y="22.5" width="52" height="12" rx="6" />
        </g>
        <g className="gone g2">
          <path
            className="w"
            d="M170 57C220 57 212 47.5 262 47.5M170 95C220 95 212 104.5 262 104.5"
          />
          <rect x="262" y="41.5" width="62" height="12" rx="6" />
          <rect x="262" y="98.5" width="80" height="12" rx="6" />
        </g>
        <g className="gone g3">
          <path
            className="w"
            d="M44 95C92 95 84 133 132 133M170 133C220 133 212 123.5 262 123.5M170 133C220 133 212 142.5 262 142.5"
          />
          <rect x="132" y="120" width="38" height="26" rx="9" />
          <rect x="262" y="117.5" width="48" height="12" rx="6" />
          <rect x="262" y="136.5" width="76" height="12" rx="6" />
        </g>
        <g className="gone g4">
          <path className="w" d="M170 171C220 171 212 180.5 262 180.5" />
          <rect x="262" y="174.5" width="54" height="12" rx="6" />
        </g>
        <path
          className="w outw"
          d="M334 66.5C392 66.5 392 95 450 95M318 85.5C384 85.5 384 95 450 95M326 161.5C392 161.5 388 95 450 95"
        />
        <g className="kept">
          <path
            className="w"
            d="M44 95C92 95 84 57 132 57M44 95H132M44 95C92 95 84 171 132 171M170 57C220 57 212 66.5 262 66.5M170 95C220 95 212 85.5 262 85.5M170 171C220 171 212 161.5 262 161.5"
          />
          <rect x="132" y="44" width="38" height="26" rx="9" />
          <rect x="132" y="82" width="38" height="26" rx="9" />
          <rect x="132" y="158" width="38" height="26" rx="9" />
          <rect x="262" y="60.5" width="72" height="12" rx="6" />
          <rect x="262" y="79.5" width="56" height="12" rx="6" />
          <rect x="262" y="155.5" width="64" height="12" rx="6" />
        </g>
        <rect x="4" y="75" width="40" height="40" rx="13" className="fill-fill" />
        <g className="outb">
          <rect x="450" y="67" width="56" height="56" rx="18" className="fill-fill" />
          <path
            d="M466 96L474.5 104.5L490 87"
            fill="none"
            className="stroke-onfill"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
}
