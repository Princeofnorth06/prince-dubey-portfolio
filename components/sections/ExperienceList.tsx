import { experience } from "@/content/site";

export function ExperienceList() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-heading">
      <div className="shell">
        <p className="kicker">Experience</p>
        <h2 id="experience-heading" className="h2 mt-3">
          Roles
        </h2>
        <ol className="mt-10 space-y-12">
          {experience.map((item) => (
            <li key={item.company} className="border-t border-hairline pt-8">
              <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between">
                <h3 className="h3">{item.company}</h3>
                <p className="meta">{item.dates}</p>
              </div>
              <p className="mt-2 text-fg-secondary">
                {item.role}
                {item.location ? ` · ${item.location}` : ""}
              </p>
              <ul className="mt-5 max-w-3xl list-disc space-y-3 pl-5 text-fg-secondary">
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              {item.quietLine ? (
                <p className="mt-4 max-w-3xl text-sm text-fg-secondary">
                  {item.quietLine}
                </p>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
