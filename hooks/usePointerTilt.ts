"use client";

import { useEffect, useRef } from "react";

export function usePointerTilt<T extends HTMLElement>(strength = 1) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const fine = window.matchMedia("(pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let frame = 0;
    let live = fine.matches && !reduce.matches;

    const apply = () => {
      const x = currentX.toFixed(4);
      const y = currentY.toFixed(4);
      node.style.setProperty("--px", x);
      node.style.setProperty("--py", y);
      node.style.setProperty("--tilt-x", x);
      node.style.setProperty("--tilt-y", y);
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      apply();
      frame = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      if (!live) return;
      const box = node.getBoundingClientRect();
      if (box.width === 0 || box.height === 0) return;
      targetX = ((event.clientX - box.left) / box.width - 0.5) * 2 * strength;
      targetY = ((event.clientY - box.top) / box.height - 0.5) * 2 * strength;
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const sync = () => {
      live = fine.matches && !reduce.matches;
      if (!live) {
        targetX = 0;
        targetY = 0;
      }
    };

    apply();
    frame = requestAnimationFrame(tick);
    node.addEventListener("pointermove", onMove);
    node.addEventListener("pointerleave", onLeave);
    fine.addEventListener("change", sync);
    reduce.addEventListener("change", sync);

    return () => {
      cancelAnimationFrame(frame);
      node.removeEventListener("pointermove", onMove);
      node.removeEventListener("pointerleave", onLeave);
      fine.removeEventListener("change", sync);
      reduce.removeEventListener("change", sync);
    };
  }, [strength]);

  return ref;
}
