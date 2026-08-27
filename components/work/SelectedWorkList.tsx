import Link from "next/link";
import { caseHref, selectedWork } from "@/content/cases";
import { StoreLink } from "@/components/work/StoreLink";

function WorkMeta({
  association,
  dates,
  platforms,
}: {
  association?: string;
  dates?: string;
  platforms: string[];
}) {
  return (
    <span className="meta">
      {[association, dates, platforms.join(", ")].filter(Boolean).join(" · ")}
    </span>
  );
}

export function SelectedWorkList() {
  return (
    <section id="work" className="section" aria-labelledby="work-heading">
      <div className="shell">
        <p className="kicker">Selected work</p>
        <h2 id="work-heading" className="h2 mt-3">
          Four cases
        </h2>
        <ul className="mt-8 border-b border-hairline">
          {selectedWork.map((study) => (
            <li key={study.slug}>
              {study.storeLinks?.length === 1 ? (
                <div className="work-row">
                  <Link
                    href={caseHref(study.slug)}
                    className="work-row-title h3 inline-flex min-h-11 items-center"
                  >
                    {study.selectedLabel}
                  </Link>
                  <WorkMeta
                    association={study.association}
                    dates={study.dates}
                    platforms={study.platforms}
                  />
                  <StoreLink
                    href={study.storeLinks[0].href}
                    label={study.storeLinks[0].label}
                    className="meta inline-flex min-h-11 items-center text-tungsten hover:text-tungsten-hover"
                  />
                </div>
              ) : (
                <Link href={caseHref(study.slug)} className="work-row">
                  <span className="work-row-title h3">{study.selectedLabel}</span>
                  <WorkMeta
                    association={study.association}
                    dates={study.dates}
                    platforms={study.platforms}
                  />
                  <span className="meta text-tungsten">Open</span>
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
