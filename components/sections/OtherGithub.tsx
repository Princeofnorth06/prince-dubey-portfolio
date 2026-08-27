import { otherGithub } from "@/content/site";

export function OtherGithub() {
  return (
    <section id="other-github" className="section" aria-labelledby="other-github-heading">
      <div className="shell">
        <p className="kicker">GitHub</p>
        <h2 id="other-github-heading" className="h2 mt-3">
          Other public repos
        </h2>
        <p className="lede mt-4">
          Additional Flutter repositories. Stock READMEs — not shipped case
          studies, and not product screenshots.
        </p>
        <ul className="mt-8 border-b border-hairline">
          {otherGithub.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="work-row"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="work-row-title font-medium">{item.label}</span>
                <span className="meta">{item.note}</span>
                <span className="meta text-cyan">GitHub</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
