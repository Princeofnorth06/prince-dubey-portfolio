"use client";

import Link from "next/link";
import { useRef, type MouseEvent, type ReactNode } from "react";

export function TiltCard({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  function reset() {
    const node = ref.current;
    if (node) node.style.transform = "rotateX(0deg) rotateY(0deg)";
  }

  function onMove(event: MouseEvent<HTMLAnchorElement>) {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const box = node.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    node.style.transform = `rotateY(${x * 11}deg) rotateX(${-y * 8}deg)`;
  }

  return (
    <Link
      ref={ref}
      href={href}
      className="tilt-card"
      onMouseMove={onMove}
      onMouseLeave={reset}
      onBlur={reset}
    >
      {children}
    </Link>
  );
}
