"use client";

import { useEffect, useState } from "react";
import { totp } from "@/lib/totp";
import { useCopy } from "../use-copy";

/** A public demo key, shown on the card so anyone can check the digits. */
const SECRET = "JBSWY3DPEHPK3PXP";

export function LiveCode() {
  // Empty until mounted: the page is prerendered and the code is not.
  const [{ code, left }, setState] = useState({ code: "", left: 30 });

  useEffect(() => {
    let current = true;
    const tick = async () => {
      const now = Math.floor(Date.now() / 1000);
      const next = await totp(SECRET, now);
      if (current) setState({ code: next, left: 30 - (now % 30) });
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => {
      current = false;
      clearInterval(timer);
    };
  }, []);

  return (
    <>
      <div className="@container">
        <div
          role="img"
          aria-label={code ? `Current one-time code: ${code}` : "One-time code"}
          className="digits"
        >
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i}>
              <span style={{ transform: `translateY(-${code[i] ?? 0}0%)` }}>
                {Array.from({ length: 10 }, (_, digit) => (
                  <i key={digit}>{digit}</i>
                ))}
              </span>
            </span>
          ))}
        </div>
      </div>
      <div aria-hidden="true" className="ticks">
        <span style={{ width: `${(left / 30) * 100}%` }} />
      </div>
      <div className="justify-between gap-5 text-base desk:flex">
        <p className="max-w-[24em]">
          Add the key{" "}
          <b className="font-bold whitespace-nowrap">{SECRET.match(/.{4}/g)?.join(" ")}</b> to any
          authenticator app. It will show these same six digits.
        </p>
        <p className="whitespace-nowrap tabular-nums max-desk:mt-2">New code in {left} s</p>
      </div>
    </>
  );
}

export function CopyInstall({ command }: { command: string }) {
  const [copied, copy] = useCopy();
  return (
    <button type="button" className="bt" onClick={() => copy(command)}>
      {copied ? "Copied" : "Copy install command"}
    </button>
  );
}
