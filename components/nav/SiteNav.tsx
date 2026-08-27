"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { navItems, site } from "@/content/site";

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const first = panelRef.current?.querySelector<HTMLElement>("a");
    first?.focus();
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-canvas">
      <div className="shell flex items-center justify-between gap-4 py-2">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center font-display text-[1.125rem] font-medium tracking-[-0.02em] text-fg md:text-[1.25rem]"
        >
          {site.name}
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.label}>
                <NavAnchor item={item} />
              </li>
            ))}
          </ul>
        </nav>

        <button
          ref={buttonRef}
          type="button"
          className="btn btn-secondary md:hidden min-w-11 px-3"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <div
        id={panelId}
        ref={panelRef}
        className={
          open
            ? "border-t border-hairline bg-surface md:hidden"
            : "hidden"
        }
      >
        <nav aria-label="Mobile" className="shell py-3">
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.label}>
                <NavAnchor
                  item={item}
                  className="flex min-h-11 items-center"
                  onClick={() => setOpen(false)}
                />
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

function NavAnchor({
  item,
  className,
  onClick,
}: {
  item: (typeof navItems)[number];
  className?: string;
  onClick?: () => void;
}) {
  const classes = [
    "px-3 min-h-11 inline-flex items-center text-[0.9375rem] text-fg-secondary hover:text-fg",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (item.external) {
    return (
      <a
        href={item.href}
        className={classes}
        target="_blank"
        rel="noreferrer"
        onClick={onClick}
      >
        {item.label}
      </a>
    );
  }

  return (
    <Link href={item.href} className={classes} onClick={onClick}>
      {item.label}
    </Link>
  );
}
