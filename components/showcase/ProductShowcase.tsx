"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { caseHref, cases } from "@/content/cases";
import { site } from "@/content/site";
import { usePointerTilt } from "@/hooks/usePointerTilt";

function bySlug(slug: string) {
  const found = cases.find((item) => item.slug === slug);
  if (!found) throw new Error(`Missing case: ${slug}`);
  return found;
}

export function ProductShowcase() {
  const bill = bySlug("apna-billbook");
  const trip = bySlug("yotrip");
  const niti = bySlug("classniti");
  const billCover =
    bill.cover ??
    bill.screenshots?.find((shot) => shot.src.includes("official-landing")) ??
    bill.screenshots?.[0];
  const billPhone = bill.screenshots?.find((shot) => shot.src.includes("screen-02"));
  const tripPhone = trip.screenshots?.[0];
  const tripSecond = trip.screenshots?.[1];

  return (
    <section id="bench" className="section showcase-section" aria-labelledby="bench-heading">
      <div className="shell-wide">
        <p className="kicker">{site.bench.kicker}</p>
        <h2 id="bench-heading" className="h2 mt-3">
          {site.bench.heading}
        </h2>
        <ul className="showcase-grid">
          <li>
            <LayeredCard href={caseHref(bill.slug)}>
              <span className="lc-base" />
              <div className="lc-visual showcase-billbook">
                {billCover ? (
                  <div className="device-window lc-plate">
                    <span className="device-window-bar" />
                    <Image
                      src={billCover.src}
                      alt=""
                      width={billCover.width}
                      height={billCover.height}
                      sizes="(max-width: 768px) 90vw, 360px"
                    />
                  </div>
                ) : null}
                {billPhone ? (
                  <div className="device-phone lc-phone">
                    <Image
                      src={billPhone.src}
                      alt=""
                      width={billPhone.width}
                      height={billPhone.height}
                      sizes="120px"
                    />
                  </div>
                ) : null}
              </div>
              <span className="lc-spec" />
              <Caption
                iconSrc={bill.icon?.src}
                title={bill.title}
                caption={bill.bench?.caption ?? "Android, iOS, and Windows"}
              />
            </LayeredCard>
          </li>
          <li>
            <LayeredCard href={caseHref(trip.slug)}>
              <span className="lc-base" />
              <div className="lc-visual showcase-yotrip">
                {tripSecond ? (
                  <div className="device-phone lc-ghost">
                    <Image
                      src={tripSecond.src}
                      alt=""
                      width={tripSecond.width}
                      height={tripSecond.height}
                      sizes="110px"
                    />
                  </div>
                ) : null}
                {tripPhone ? (
                  <div className="device-phone lc-phone-lead">
                    <Image
                      src={tripPhone.src}
                      alt=""
                      width={tripPhone.width}
                      height={tripPhone.height}
                      sizes="140px"
                    />
                  </div>
                ) : null}
              </div>
              <span className="lc-spec" />
              <Caption
                iconSrc={trip.icon?.src}
                title={trip.title}
                caption={trip.bench?.caption ?? "iOS on the App Store · Android under review"}
              />
            </LayeredCard>
          </li>
          <li>
            <LayeredCard href={caseHref(niti.slug)}>
              <span className="lc-base" />
              <div className="lc-visual showcase-classniti">
                <span className="niti-ring niti-ring-a" />
                <span className="niti-ring niti-ring-b" />
                {niti.icon ? (
                  <div className="niti-mark">
                    <Image
                      src={niti.icon.src}
                      alt=""
                      width={niti.icon.width}
                      height={niti.icon.height}
                      sizes="96px"
                      unoptimized
                    />
                  </div>
                ) : null}
              </div>
              <span className="lc-spec" />
              <Caption
                iconSrc={niti.icon?.src}
                title={niti.title}
                caption={niti.bench?.caption ?? "Independent · not publicly deployed"}
                unoptimized
              />
            </LayeredCard>
          </li>
        </ul>
      </div>
    </section>
  );
}

function LayeredCard({ href, children }: { href: string; children: ReactNode }) {
  const ref = usePointerTilt<HTMLAnchorElement>(0.85);
  return (
    <a ref={ref} href={href} className="layered-card">
      {children}
    </a>
  );
}

function Caption({
  iconSrc,
  title,
  caption,
  unoptimized,
}: {
  iconSrc?: string;
  title: string;
  caption: string;
  unoptimized?: boolean;
}) {
  return (
    <span className="lc-meta">
      <span className="flex items-center gap-3">
        {iconSrc ? (
          <Image
            src={iconSrc}
            alt=""
            width={28}
            height={28}
            className="rounded-[8px]"
            unoptimized={unoptimized}
          />
        ) : null}
        <span className="artifact-card-title">{title}</span>
      </span>
      <span>{caption}</span>
    </span>
  );
}
