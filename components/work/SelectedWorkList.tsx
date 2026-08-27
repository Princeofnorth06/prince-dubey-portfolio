import Link from "next/link";
import { caseHref, selectedWork } from "@/content/cases";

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
              <Link href={caseHref(study.slug)} className="work-row">
                <span className="work-row-title h3">{study.selectedLabel}</span>
                <span className="meta">
                  {[study.association, study.dates, study.platforms.join(", ")]
                    .filter(Boolean)
                    .join(" · ")}
                </span>
                <span className="meta text-tungsten">Open</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
