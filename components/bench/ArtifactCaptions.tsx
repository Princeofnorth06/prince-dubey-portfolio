import Link from "next/link";
import { benchCases, caseHref, type BenchKind } from "@/content/cases";
import { site } from "@/content/site";

/**
 * HTML bench controls. A future BenchCanvas must mount behind
 * shouldMountBench() in lib/capability.ts and must not be imported here.
 */
export function ArtifactCaptions() {
  return (
    <section id="bench" className="section pt-0" aria-labelledby="bench-heading">
      <div className="shell-wide">
        <p className="kicker">{site.bench.kicker}</p>
        <h2 id="bench-heading" className="h2 mt-3">
          {site.bench.heading}
        </h2>
        <ul className="mt-10 grid gap-6 md:grid-cols-3 md:gap-6">
          {benchCases.map((study) => (
            <li key={study.slug}>
              <Link href={caseHref(study.slug)} className="artifact-card">
                <div className="artifact-stage" aria-hidden="true">
                  <ArtifactFigure kind={study.bench.kind} />
                </div>
                <span className="artifact-caption">{study.bench.caption}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ArtifactFigure({ kind }: { kind: BenchKind }) {
  if (kind === "pos") {
    return (
      <div className="figure-pos">
        <div className="pos-body">
          <div className="pos-screen" />
          <div className="pos-lip" />
        </div>
      </div>
    );
  }

  if (kind === "travel") {
    return (
      <div className="figure-travel">
        <div className="travel-folio">
          <div className="travel-spine" />
          <div className="travel-leaf">
            <div className="travel-screen" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="figure-console">
      <div className="console-display">
        <div className="console-screen" />
      </div>
      <div className="console-plinth" />
    </div>
  );
}
