import Image from "next/image";
import type { CaseStudy } from "@/content/cases";

export function CaseGallery({ study }: { study: CaseStudy }) {
  if (study.visualKind === "abstract") {
    return (
      <div className="abstract-visual" role="img" aria-label="Representation — no public screenshots">
        Representation — no public screenshots
      </div>
    );
  }

  if (!study.screenshots?.length) return null;

  return (
    <ul className="gallery">
      {study.screenshots.map((shot) => (
        <li
          key={shot.src}
          className={shot.width >= 1000 && shot.height < 900 ? "gallery-wide" : undefined}
        >
          <figure>
            <Image
              src={shot.src}
              alt={shot.alt}
              width={shot.width}
              height={shot.height}
              sizes={
                shot.width >= 1000 && shot.height < 900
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
