"use client";

import { useEffect } from "react";

export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => console.error(error), [error]);

  return (
    <main className="in frame">
      <div className="flex min-h-[70vh] flex-col items-start justify-center gap-[26px] px-(--pad)">
        <h1>This page didn’t load</h1>
        <p className="max-w-[510px] text-lg leading-normal desk:text-xl desk:leading-normal">
          Something broke on my side. Trying again often helps.
        </p>
        <button type="button" className="bt" onClick={reset}>
          Try again
        </button>
      </div>
    </main>
  );
}
