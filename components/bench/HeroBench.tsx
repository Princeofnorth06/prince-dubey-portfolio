"use client";

import { BenchFallback } from "./BenchFallback";

export function HeroBench() {
  return (
    <div className="bench-stage">
      <BenchFallback />
      <p className="sr-only">
        Workstation view with official Apna BillBook and YoTrip screenshots on
        floating phones.
      </p>
    </div>
  );
}
