import Image from "next/image";
import { TiltCard } from "@/components/work/TiltCard";
import { benchCases, caseHref } from "@/content/cases";
import { site } from "@/content/site";

export function ArtifactCaptions() {
  return (
    <section id="bench" className="section pt-0" aria-labelledby="bench-heading">
      <div className="shell-wide">
        <p className="kicker">{site.bench.kicker}</p>
        <h2 id="bench-heading" className="h2 mt-3">
          {site.bench.heading}
        </h2>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {benchCases.map((study) => {
            const cover =
              study.visualKind === "product" ? study.screenshots?.[0] : undefined;
            return (
              <li key={study.slug} className="[perspective:900px]">
                <TiltCard href={caseHref(study.slug)}>
                  <div
                    className={
                      study.slug === "classniti"
                        ? "artifact-stage artifact-stage-classniti"
                        : "artifact-stage"
                    }
                  >
                    {cover ? (
                      <div className="artifact-shot">
                        <Image
                          src={cover.src}
                          alt=""
                          width={cover.width}
                          height={cover.height}
                          sizes="168px"
                        />
                      </div>
                    ) : study.slug === "classniti" && study.icon ? (
                      <ClassroomConsole mark={study.icon.src} />
                    ) : (
                      <div className="abstract-visual min-h-40">
                        Representation — no public screenshots
                      </div>
                    )}
                  </div>
                  <span className="artifact-caption flex flex-col items-start gap-1">
                    <span className="flex items-center gap-3">
                      {study.icon ? (
                        <Image
                          src={study.icon.src}
                          alt=""
                          width={28}
                          height={28}
                          className="rounded-[8px]"
                        />
                      ) : null}
                      {study.bench.caption}
                    </span>
                    {study.visualKind === "abstract" ? (
                      <span>Representation — no public screenshots</span>
                    ) : null}
                  </span>
                </TiltCard>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function ClassroomConsole({ mark }: { mark: string }) {
  return (
    <div className="figure-console">
      <div className="console-display">
        <div className="console-screen">
          <Image
            src={mark}
            alt=""
            width={72}
            height={72}
            className="console-mark"
          />
        </div>
      </div>
      <div className="console-plinth" />
    </div>
  );
}
