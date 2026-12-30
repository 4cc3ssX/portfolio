"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";

const LINKS = [
  ["About", "/#about"],
  ["Experience", "/#experience"],
  ["Skills", "/#skills"],
  ["Projects", "/#projects"],
];

export function SiteHeader() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="top" onKeyDown={(event) => event.key === "Escape" && close()}>
      <div className="in static! flex h-16 items-center pr-1 pl-(--pad) desk:h-[72px] desk:pr-(--pad)">
        <Link
          href="/"
          aria-label="Ryam, home"
          className="mr-auto flex min-h-12 items-center"
          onClick={close}
        >
          <Logo />
        </Link>
        <nav
          id="menu"
          aria-label="Main"
          className={`menu flex-col desk:flex desk:flex-row desk:gap-[30px] ${open ? "flex" : "hidden"}`}
        >
          {LINKS.map(([label, href]) => (
            <Link key={href} className="nl" href={href} onClick={close}>
              {label}
            </Link>
          ))}
          <Link
            className="nl"
            href={path === "/" ? "/#writing" : "/blog"}
            aria-current={path.startsWith("/blog") ? "page" : undefined}
            onClick={close}
          >
            Writing
          </Link>
          <Link className="nl desk:hidden" href="/#contact" onClick={close}>
            Contact
          </Link>
        </nav>
        <div className="flex items-center gap-1.5 desk:ml-[38px] desk:gap-[18px]">
          <button
            type="button"
            className="ib border-(--edge)! px-3.5 desk:hidden"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <ThemeToggle />
          <Link className="bt min-h-11! max-desk:hidden!" href="/#contact" onClick={close}>
            Contact
          </Link>
        </div>
      </div>
    </header>
  );
}
