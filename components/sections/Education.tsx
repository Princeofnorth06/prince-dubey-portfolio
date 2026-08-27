import { education } from "@/content/site";

export function Education() {
  return (
    <section className="section" aria-labelledby="education-heading">
      <div className="shell">
        <p className="kicker">Study</p>
        <h2 id="education-heading" className="h2 mt-3">
          Education
        </h2>
        <div className="mt-8 max-w-3xl border-t border-hairline pt-8">
          <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between">
            <h3 className="h3">
              {education.degree}, {education.field}
            </h3>
            <p className="meta">{education.dates}</p>
          </div>
          <p className="mt-2 text-fg-secondary">
            {education.institution} · {education.affiliation}
          </p>
          <p className="mt-3 text-fg-secondary">{education.detail}</p>
        </div>
      </div>
    </section>
  );
}
