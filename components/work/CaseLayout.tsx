import type { ReactNode } from "react";
import Link from "next/link";
import {
  caseHref,
  relatedCases,
  type Architecture,
  type CaseStudy,
} from "@/content/cases";
import { PlatformRow } from "@/components/work/PlatformRow";
import { StackSplit } from "@/components/work/StackSplit";
import { StoreLink, StoreLinkList } from "@/components/work/StoreLink";
import { CaseGallery } from "@/components/work/CaseGallery";
import Image from "next/image";

export function CaseLayout({ study }: { study: CaseStudy }) {
  const related = relatedCases(study.slug);

  return (
    <article
      className={
        study.slug === "classniti"
          ? "section pt-12 md:pt-16 case-classniti"
          : "section pt-12 md:pt-16"
      }
    >
      <div className="shell">
        <div className="flex flex-wrap items-center gap-4">
          {study.icon ? (
            <Image
              src={study.icon.src}
              alt={study.icon.alt}
              width={56}
              height={56}
              className="rounded-[10px]"
              unoptimized={study.slug === "classniti"}
            />
          ) : null}
          <div>
            <p className={study.slug === "classniti" ? "kicker classniti-kicker" : "kicker"}>
              {study.slug === "classniti" ? "Independent" : "Case"}
            </p>
            <h1 className="h1 mt-3">{study.title}</h1>
          </div>
        </div>
        <p className="meta mt-4">
          {[study.association, study.dates].filter(Boolean).join(" · ")}
        </p>
        <PlatformRow platforms={study.platforms} />

        {study.screenshots?.length || study.visualKind === "abstract" ? (
          <section className="mt-12">
            <h2 className="h3">
              {study.visualKind === "abstract" ? "Visual" : "Screens"}
            </h2>
            <div className="mt-4">
              <CaseGallery study={study} />
            </div>
          </section>
        ) : null}

        <CaseBlock title="Overview">
          <p>{study.overview}</p>
        </CaseBlock>

        {study.problem ? (
          <CaseBlock title="Problem">
            <p>{study.problem}</p>
          </CaseBlock>
        ) : null}

        <CaseBlock title="Role">
          <p>{study.role}</p>
        </CaseBlock>

        <CaseBlock title="Features">
          <ul className="list-disc space-y-2 pl-5">
            {study.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </CaseBlock>

        <CaseBlock title="Stack">
          {study.stackSplit ? (
            <StackSplit
              application={study.stackSplit.application}
              backend={study.stackSplit.backend}
            />
          ) : (
            <ul className="mt-1 flex flex-wrap gap-2">
              {study.stack.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
          )}
        </CaseBlock>

        {study.architecture ? (
          <CaseBlock title="Architecture">
            <ArchitectureDiagram architecture={study.architecture} />
          </CaseBlock>
        ) : null}

        {study.platforms.length > 0 ? (
          <CaseBlock title="Platforms">
            <p>{study.platforms.join(", ")}</p>
          </CaseBlock>
        ) : null}

        {study.challenges && study.challenges.length > 0 ? (
          <CaseBlock title="Challenges">
            <ul className="list-disc space-y-2 pl-5">
              {study.challenges.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </CaseBlock>
        ) : null}

        <CaseBlock title="Outcome">
          <p>{study.outcome}</p>
          {study.storeNote ? (
            <p className="mt-3 text-fg-secondary">{study.storeNote}</p>
          ) : null}
          {study.closingNote ? (
            <p className="mt-4 text-fg-secondary">{study.closingNote}</p>
          ) : null}
          {study.storeLinks?.length === 1 ? (
            <p className="mt-6">
              <StoreLink
                href={study.storeLinks[0].href}
                label={study.storeLinks[0].label}
                className="btn btn-primary"
              />
            </p>
          ) : null}
        </CaseBlock>

        {study.storeLinks && study.storeLinks.length > 1 ? (
          <CaseBlock title="Available on">
            <StoreLinkList
              links={study.storeLinks}
              className="mt-1 flex flex-wrap gap-3"
            />
          </CaseBlock>
        ) : null}

        {study.relatedLinks && study.relatedLinks.length > 0 ? (
          <CaseBlock title="Related">
            <ul className="space-y-3">
              {study.relatedLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-cyan hover:text-ring"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                  </a>
                  {link.note ? (
                    <p className="mt-1 text-sm">{link.note}</p>
                  ) : null}
                </li>
              ))}
            </ul>
          </CaseBlock>
        ) : null}

        <section className="mt-16 border-t border-hairline pt-10">
          <h2 className="h3">More cases</h2>
          <ul className="mt-6 border-b border-hairline">
            {related.map((item) => (
              <li key={item.slug}>
                <Link href={caseHref(item.slug)} className="work-row">
                  <span className="work-row-title font-medium">{item.title}</span>
                  <span className="meta">
                    {[item.association, item.dates].filter(Boolean).join(" · ")}
                  </span>
                  <span className="meta text-cyan">Open</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8">
            <Link href="/#bench" className="btn btn-secondary">
              Back to the bench
            </Link>
          </p>
        </section>
      </div>
    </article>
  );
}

function CaseBlock({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-12 max-w-3xl">
      <h2 className="h3">{title}</h2>
      <div className="mt-4 text-fg-secondary">{children}</div>
    </section>
  );
}

function ArchitectureDiagram({ architecture }: { architecture: Architecture }) {
  return (
    <div>
      <p>{architecture.summary}</p>
      <div className="arch-flow mt-6" role="img" aria-label={architecture.summary}>
        {architecture.stages.map((stage, index) => (
          <span key={stage} className="contents">
            {index > 0 ? (
              <span className="arch-join" aria-hidden="true">
                ↔
              </span>
            ) : null}
            <span className="arch-node">{stage}</span>
          </span>
        ))}
      </div>
      {architecture.aside ? (
        <p className="arch-aside">Aside: {architecture.aside}</p>
      ) : null}
    </div>
  );
}
