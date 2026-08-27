"use client";

import { useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { shouldMountBench } from "@/lib/capability";
import { BenchFallback } from "./BenchFallback";

const BenchCanvas = dynamic(() => import("./BenchCanvas"), {
  ssr: false,
  loading: () => <BenchFallback />,
});

function subscribe() {
  return () => {};
}

function clientReady() {
  return true;
}

function serverReady() {
  return false;
}

export function HeroBench() {
  const hydrated = useSyncExternalStore(subscribe, clientReady, serverReady);
  const mount3d = hydrated && shouldMountBench();

  return (
    <div className="bench-stage">
      {mount3d ? <BenchCanvas /> : <BenchFallback />}
      <p className="sr-only">
        Workstation view with official Apna BillBook and YoTrip screenshots on
        floating phones.
      </p>
    </div>
  );
}
