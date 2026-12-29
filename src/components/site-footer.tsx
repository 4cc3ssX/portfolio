import Link from "next/link";
import site from "@/content/site.json";
import { WORDMARK, Wordmark } from "./logo";
import { Tube } from "./tube";

function Socials() {
  return (
    <ul className="flex flex-wrap gap-x-[26px] font-semibold">
      {site.socials.map(({ name, url }) => (
        <li key={name}>
          <a className="nl" href={url} rel="me">
            {name}
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Home page footer, with the wordmark at full width. */
export function BigFooter() {
  return (
    <footer className="wrap pt-[88px] pb-11 desk:pt-[150px]">
      <svg
        data-stage="write"
        viewBox="12 0 366 142"
        role="img"
        aria-label="Ryam"
        className="block h-auto w-full overflow-visible"
      >
        <Tube d={WORDMARK} width={16} rim={0.2} viewBox="12 0 366 142" />
      </svg>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-1 pt-9 text-[17px]">
        <p>{site.footer}</p>
        <Socials />
      </div>
    </footer>
  );
}

export function SiteFooter() {
  return (
    <footer className="wrap pt-[130px] pb-10">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-line pt-[30px] text-[17px]">
        <Link href="/" aria-label="Ryam, home" className="flex min-h-12 items-center">
          <Wordmark />
        </Link>
        <Socials />
      </div>
    </footer>
  );
}
