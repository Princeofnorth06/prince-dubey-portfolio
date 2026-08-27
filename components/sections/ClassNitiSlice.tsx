import Image from "next/image";
import Link from "next/link";
import { caseHref, getCase } from "@/content/cases";
import { site } from "@/content/site";

export function ClassNitiSlice() {
  const slice = site.classnitiSlice;
  const study = getCase("classniti");

  return (
    <section className="section classniti-slice" aria-labelledby="classniti-heading">
      <div className="shell">
        <div className="flex flex-wrap items-center gap-4">
          {study?.icon ? (
            <Image
              src={study.icon.src}
              alt={study.icon.alt}
              width={56}
              height={56}
              className="rounded-[12px]"
              unoptimized
            />
          ) : null}
          <div>
            <p className="kicker classniti-kicker">{slice.kicker}</p>
            <h2 id="classniti-heading" className="h2 mt-3">
              {slice.title}
            </h2>
            <p className="meta mt-2">{slice.status}</p>
          </div>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 md:gap-8">
          <div className="rounded-card border border-hairline bg-surface p-6">
            <p className="kicker">{slice.applicationLabel}</p>
            <p className="mt-4 text-fg-secondary">{slice.applicationLine}</p>
          </div>
          <div className="rounded-card border border-hairline bg-surface p-6">
            <p className="kicker">{slice.backendLabel}</p>
            <p className="mt-4 text-fg-secondary">{slice.backendLine}</p>
          </div>
        </div>
        <p className="mt-8">
          <Link href={caseHref("classniti")} className="btn btn-primary">
            Read the ClassNiti case
          </Link>
        </p>
      </div>
    </section>
  );
}
