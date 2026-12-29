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
        <path className="stroke-(--road)"
          d="M-23 -120V390M15 -120V390M53 -120V390M91 -120V390M129 -120V390M167 -120V390M205 -120V390M243 -120V390M281 -120V390M319 -120V390M357 -120V390M395 -120V390M433 -120V390M471 -120V390M509 -120V390M547 -120V390M585 -120V390M623 -120V390M661 -120V390M699 -120V390M737 -120V390M775 -120V390M813 -120V390M851 -120V390M889 -120V390M927 -120V390"
         
          strokeWidth="5"
          fill="none"
        />
        <path className="stroke-(--road)"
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
        <path className="stroke-(--route)"
          d="M205 360V270H395V150H585"
          fill="none"
         
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle className="fill-(--inv) stroke-(--route)" cx="205" cy="360" r="11" strokeWidth="6" />
        <circle className="fill-(--inv) stroke-(--route)" cx="585" cy="150" r="21" strokeWidth="6" />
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
      <path className="stroke-(--wire)"
        d="M120 115H212Q230 115 230 97.0V40.0Q230 22 248 22H400"
        fill="none"
       
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path className="stroke-(--wire)"
        d="M120 115H212Q230 115 230 97.0V77.0Q230 59 248 59H400"
        fill="none"
       
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path className="stroke-(--wire)"
        d="M120 115H220.5Q230 115 230 105.5V105.5Q230 96 239.5 96H400"
        fill="none"
       
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path className="stroke-(--wire)"
        d="M120 115H221.0Q230 115 230 124.0V124.0Q230 133 239.0 133H400"
        fill="none"
       
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path className="stroke-(--wire)"
        d="M120 115H212Q230 115 230 133.0V152.0Q230 170 248 170H400"
        fill="none"
       
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path className="stroke-(--wire)"
        d="M120 115H212Q230 115 230 133.0V189.0Q230 207 248 207H400"
        fill="none"
       
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle className="fill-(--fill) stroke-(--fill)" cx="426" cy="22" r="15" strokeWidth="3" />
      <path className="stroke-(--onfill)"
        d="M419 22L424.5 27L433.5 17"
        fill="none"
       
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle className="fill-(--fill) stroke-(--fill)" cx="426" cy="59" r="15" strokeWidth="3" />
      <path className="stroke-(--onfill)"
        d="M419 59L424.5 64L433.5 54"
        fill="none"
       
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle className="fill-(--inv) stroke-(--ink)" cx="426" cy="96" r="15" strokeWidth="3" />
      <circle className="fill-(--fill) stroke-(--fill)" cx="426" cy="133" r="15" strokeWidth="3" />
      <path className="stroke-(--onfill)"
        d="M419 133L424.5 138L433.5 128"
        fill="none"
       
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle className="fill-(--inv) stroke-(--ink)" cx="426" cy="170" r="15" strokeWidth="3" />
      <circle className="fill-(--fill) stroke-(--fill)" cx="426" cy="207" r="15" strokeWidth="3" />
      <path className="stroke-(--onfill)"
        d="M419 207L424.5 212L433.5 202"
        fill="none"
       
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect className="fill-(--fill)" x="60" y="79" width="72" height="72" rx="24" />
      <path className="stroke-(--onfill)"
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
      className="mb-2.5 block h-auto w-full"
      viewBox="0 0 520 230"
      role="img"
      aria-label="Six glossy makeup pans, light to dark"
    >
      <rect x="24" y="8" width="472" height="214" rx="40" fill="#17131F" />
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
