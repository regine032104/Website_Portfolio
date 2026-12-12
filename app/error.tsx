"use client";

import { RotateCcw } from "lucide-react";
import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <section className="grid min-h-[70vh] place-items-center pt-24">
      <div className="container-x text-center">
        <p className="eyebrow">Something went wrong</p>
        <h1 className="display mt-4 text-[clamp(2rem,5vw,3.5rem)] font-light">This section failed to load<span className="text-accent">.</span></h1>
        <p className="mx-auto mt-4 max-w-md text-muted">Please try again. If the problem continues, refresh the page.</p>
        <button type="button" onClick={reset} className="mt-8 inline-flex items-center gap-2 rounded-full border border-signal px-5 py-2.5 font-mono text-[0.7rem] uppercase tracking-[0.16em] hover:bg-signal hover:text-bg">
          <RotateCcw className="size-3.5" aria-hidden /> Try again
        </button>
      </div>
    </section>
  );
}
