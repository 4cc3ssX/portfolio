"use client";

import { useEffect } from "react";

export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => console.error(error), [error]);

  return (
    <main className="wrap flex min-h-[70vh] flex-col items-start justify-center gap-6">
      <h1 className="h2">This page didn’t load</h1>
      <p className="max-w-[27em] text-xl">Something broke on my side. Trying again often helps.</p>
      <button type="button" className="btn dark big" onClick={reset}>
        Try again
      </button>
    </main>
  );
}
