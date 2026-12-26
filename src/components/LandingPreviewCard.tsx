"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function LandingPreviewCard() {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="mx-auto w-full max-w-md">
      <button
        type="button"
        onClick={() => setFlipped((value) => !value)}
        className="flip-card h-64 w-full text-left"
        aria-label="Flip sample flashcard"
      >
        <div className={`flip-card-inner h-full ${flipped ? "is-flipped" : ""}`}>
          <div className="flip-card-face flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Front
            </p>
            <p className="text-2xl font-semibold leading-snug">
              What is spaced repetition?
            </p>
            <p className="text-sm text-muted-foreground">Click to reveal</p>
          </div>
          <div className="flip-card-face flip-card-back flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Back
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              A study method that reviews cards at increasing intervals so
              stronger memories stay longer.
            </p>
            <p className="text-sm text-muted-foreground">Click to flip back</p>
          </div>
        </div>
      </button>
      <div className="mt-4 flex justify-center">
        <Button variant="outline" size="sm" onClick={() => setFlipped((v) => !v)}>
          Flip sample card
        </Button>
      </div>
    </div>
  );
}
