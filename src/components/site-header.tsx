"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Wordmark } from "./logo";
import { ThemeToggle } from "./theme-toggle";

const LINKS = [
  ["About", "/#about"],
  ["Experience", "/#experience"],
  ["Skills", "/#skills"],
  ["Projects", "/#projects"],
];

export function SiteHeader() {
  const path = usePathname();
  const home = path === "/";
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <div className="wrap sticky top-0 z-20 pt-4">
      <header className="gl relative flex flex-wrap items-center gap-x-2 rounded-[34px] py-[9px] pr-[10px] pl-[18px] desk:gap-x-8 desk:pl-7">
        <Link href="/" aria-label="Ryam, home" className="mr-auto flex min-h-12 items-center max-desk:[&_svg]:w-[88px]">
          <Wordmark />
        </Link>
        <nav
          id="menu"
          aria-label="Main"
          className={`${open ? "flex" : "hidden"} order-last w-full flex-col gap-x-[30px] pt-1.5 pb-2.5 text-[17px] font-medium desk:order-none desk:flex desk:w-auto desk:flex-row desk:p-0`}
        >
          {LINKS.map(([label, href]) => (
            <Link key={href} className="nl" href={href} onClick={close}>
              {label}
            </Link>
          ))}
          <Link
            className="nl"
            href={home ? "/#writing" : "/blog"}
            aria-current={home ? undefined : "page"}
            onClick={close}
          >
            Writing
          </Link>
        </nav>
        <div className="flex gap-1.5">
          <button
            type="button"
            className="btn ghost desk:hidden"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
          >
            Menu
          </button>
          <ThemeToggle />
          <Link className="btn dark" href="/#contact" onClick={close}>
            Contact
          </Link>
        </div>
        {path.startsWith("/blog/") && (
          <span aria-hidden="true" className="prog">
            <span />
          </span>
        )}
      </header>
    </div>
  );
}
