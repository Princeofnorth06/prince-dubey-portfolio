"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { Portrait } from "@/components/identity/Portrait";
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
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const first = panelRef.current?.querySelector<HTMLElement>("a");
    first?.focus();
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    function onChange() {
      if (mq.matches) setOpen(false);
    }
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <header className="site-header">
      <div className="relative z-50 shell flex items-center justify-between gap-4 py-2">
        <Link
          href="/"
          className="inline-flex min-h-11 min-w-0 items-center gap-2.5 font-display text-[1.125rem] font-medium tracking-[-0.02em] text-fg md:text-[1.25rem]"
        >
          <Portrait size="nav" />
          <span className="truncate">{site.name}</span>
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
          className="menu-toggle btn btn-secondary min-w-11 shrink-0 px-3 md:!hidden"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <button
          type="button"
          className="nav-overlay md:hidden"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
        />
      ) : null}

      <div
        id={panelId}
        ref={panelRef}
        className={open ? "nav-drawer md:hidden" : "hidden"}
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
        rel="noopener noreferrer"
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
