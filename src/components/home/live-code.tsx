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
      <div
        role="img"
        aria-label={code ? `Current one-time code: ${code}` : "One-time code"}
        className="flex gap-[clamp(4px,0.6vw,9px)]"
      >
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} className="digit">
            {code[i]}
          </span>
        ))}
      </div>
      <div aria-hidden="true" className="h-2 overflow-hidden rounded bg-white/20">
        <div className="h-2 rounded bg-bub" style={{ width: `${(left / 30) * 100}%` }} />
      </div>
      <div className="flex flex-wrap justify-between gap-x-6 gap-y-1 text-base text-deepsub">
        <p className="max-w-[25em] text-pretty">
          Add the key{" "}
          <span className="font-semibold whitespace-nowrap text-white">
            {SECRET.match(/.{4}/g)?.join(" ")}
          </span>{" "}
          to any authenticator app. It will show these same six digits.
        </p>
        <p className="whitespace-nowrap tabular-nums">New code in {left} s</p>
      </div>
    </>
  );
}

export function CopyInstall({ command }: { command: string }) {
  const [copied, copy] = useCopy();
  return (
    <button type="button" className="btn bg-bub text-onbub!" onClick={() => copy(command)}>
      {copied ? "Copied" : "Copy install command"}
    </button>
  );
}
