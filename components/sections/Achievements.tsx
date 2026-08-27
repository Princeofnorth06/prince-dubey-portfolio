import { achievements } from "@/content/site";

export function Achievements() {
  return (
    <section className="section" aria-labelledby="achievements-heading">
      <div className="shell">
        <p className="kicker">Recognition</p>
        <h2 id="achievements-heading" className="h2 mt-3">
          Achievements
        </h2>
        <ul className="mt-10 border-y border-hairline">
          {achievements.map((item) => (
            <li
              key={item.title}
              className="flex flex-col gap-1 border-b border-hairline py-5 last:border-b-0 md:flex-row md:items-baseline md:justify-between"
            >
              <div>
                <p className="font-medium text-fg">{item.title}</p>
                {item.detail ? (
                  <p className="text-fg-secondary">{item.detail}</p>
                ) : null}
              </div>
              {item.dates ? <p className="meta">{item.dates}</p> : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
