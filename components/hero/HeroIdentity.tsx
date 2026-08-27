import { HeroBench } from "@/components/bench/HeroBench";
import { Portrait } from "@/components/identity/Portrait";
import { site } from "@/content/site";

export function HeroIdentity() {
  return (
    <section className="section" aria-labelledby="identity-name">
      <div className="shell-wide hero-grid">
        <div>
          <p className="kicker">{site.hero.kicker}</p>
          <div className="mt-4 flex items-start gap-4">
            <Portrait size="hero" />
            <h1 id="identity-name" className="h1 max-w-[18ch]">
              {site.name}
            </h1>
          </div>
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
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>
        <HeroBench />
      </div>
    </section>
  );
}
