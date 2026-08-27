import { site } from "@/content/site";

export function HeroIdentity() {
  return (
    <section className="section" aria-labelledby="identity-name">
      <div className="shell-wide">
        <p className="kicker">{site.hero.kicker}</p>
        <h1 id="identity-name" className="h1 mt-4 max-w-[18ch]">
          {site.name}
        </h1>
        <p className="lede mt-6 text-pretty">{site.hero.sentence}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {site.hero.chips.map((chip) => (
            <li key={chip} className="chip">
              {chip}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#bench" className="btn btn-primary">
            View work
          </a>
          <a
            href={site.github}
            className="btn btn-secondary"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
