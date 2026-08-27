import type { Metadata } from "next";
import { cases, type CaseStudy } from "@/content/cases";
import { site } from "@/content/site";

export const homeTitle = "Prince Dubey — Flutter Developer";

export function absoluteUrl(path = "/"): string | undefined {
  const base = site.siteUrl.replace(/\/$/, "");
  if (!base) return undefined;
  if (path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function rootMetadata(): Metadata {
  const metadataBase = site.siteUrl ? new URL(site.siteUrl) : undefined;

  return {
    metadataBase,
    title: {
      default: homeTitle,
      template: "%s — Prince Dubey",
    },
    description: site.hero.sentence,
    authors: [{ name: site.name }],
    creator: site.name,
    openGraph: {
      type: "website",
      title: homeTitle,
      description: site.hero.sentence,
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title: homeTitle,
      description: site.hero.sentence,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function caseMetadata(study: CaseStudy): Metadata {
  const title = `${study.title} — Prince Dubey`;
  return {
    title: study.title,
    description: site.hero.sentence,
    openGraph: {
      title,
      description: site.hero.sentence,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: site.hero.sentence,
    },
  };
}

export function personJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.jobTitle,
    email: site.email,
    sameAs: [site.linkedin, site.github],
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location.locality,
    },
  };
}

export function sitemapEntries(): { path: string }[] {
  return [{ path: "/" }, ...cases.map((study) => ({ path: `/work/${study.slug}` }))];
}
