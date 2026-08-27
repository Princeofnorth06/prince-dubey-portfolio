import { HeroScene } from "@/components/hero/HeroScene";
import { site } from "@/content/site";

export function HeroIdentity() {
  return (
    <section className="hero-section" aria-labelledby="identity-name">
      <div className="shell-wide hero-grid">
        <div className="hero-copy">
          <p className="kicker reveal">{site.hero.kicker}</p>
          <h1 id="identity-name" className="display hero-name reveal">
            {site.name}
          </h1>
          <p className="lede mt-5 text-pretty reveal reveal-delay-1">
            {site.hero.sentence}
          </p>
          <ul className="mt-6 flex flex-wrap gap-2 reveal reveal-delay-2">
            {site.hero.chips.map((chip) => (
              <li key={chip} className="chip">
                {chip}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3 reveal reveal-delay-3">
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
        <HeroScene />
      </div>
      <p className="sr-only">
        Spatial composition of Prince Dubey at a desk coding, a YoTrip product
        shot, and the original ClassNiti mark at different depths.
      </p>
    </section>
  );
}
