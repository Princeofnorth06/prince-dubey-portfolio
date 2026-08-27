import Image from "next/image";
import type { CaseImage, CaseImageGroup, CaseStudy } from "@/content/cases";

const GROUP_LABEL: Record<CaseImageGroup, string> = {
  iphone: "App Store",
  play: "Google Play",
  windows: "Windows",
  landing: "Official landing",
};

const GROUP_ORDER: CaseImageGroup[] = ["iphone", "play", "windows", "landing"];

function isLandscape(shot: CaseImage) {
  return shot.width > shot.height;
}

function ShotGrid({ shots }: { shots: CaseImage[] }) {
  return (
    <ul className="gallery mt-4">
      {shots.map((shot) => (
        <li key={shot.src} className={isLandscape(shot) ? "gallery-wide" : undefined}>
          <figure>
            <Image
              src={shot.src}
              alt={shot.alt}
              width={shot.width}
              height={shot.height}
              sizes={
                isLandscape(shot)
                  ? "(min-width: 768px) 960px, 100vw"
                  : "(min-width: 768px) 220px, 45vw"
              }
            />
            {shot.caption ? <figcaption>{shot.caption}</figcaption> : null}
          </figure>
        </li>
      ))}
    </ul>
  );
}

export function CaseGallery({ study }: { study: CaseStudy }) {
  if (study.visualKind === "abstract") {
    return (
      <div className="abstract-stack">
        {study.icon ? (
          <figure className="brand-mark-figure">
            <Image
              src={study.icon.src}
              alt={study.icon.alt}
              width={study.icon.width}
              height={study.icon.height}
              sizes="160px"
              className="brand-mark-tile"
              unoptimized={study.slug === "classniti"}
            />
            <figcaption>Official app icon — not a product screenshot</figcaption>
          </figure>
        ) : null}
        <div
          className={
            study.slug === "classniti"
              ? "abstract-visual abstract-visual-classniti"
              : "abstract-visual"
          }
          role="img"
          aria-label="Representation — no public screenshots"
        >
          Representation — no public screenshots
        </div>
      </div>
    );
  }

  if (!study.screenshots?.length) return null;

  const grouped = study.screenshots.some((shot) => shot.group);

  if (!grouped) {
    return <ShotGrid shots={study.screenshots} />;
  }

  return (
    <div className="space-y-10">
      {GROUP_ORDER.map((group) => {
        const shots = study.screenshots?.filter((shot) => shot.group === group) ?? [];
        if (shots.length === 0) return null;
        return (
          <div key={group} className="gallery-group">
            <p className="kicker flex items-center gap-2">
              {group === "play" ? (
                <Image
                  src="/projects/billbook/play-icon.png"
                  alt=""
                  width={28}
                  height={28}
                  className="rounded-[6px]"
                />
              ) : null}
              {group === "windows" ? (
                <Image
                  src="/projects/billbook/ms-logo.png"
                  alt=""
                  width={28}
                  height={28}
                />
              ) : null}
              {GROUP_LABEL[group]}
            </p>
            <ShotGrid shots={shots} />
          </div>
        );
      })}
    </div>
  );
}
