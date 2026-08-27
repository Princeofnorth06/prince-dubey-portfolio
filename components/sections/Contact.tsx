import { mailto, site } from "@/content/site";

export function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="shell">
        <p className="kicker">Reach</p>
        <h2 id="contact-heading" className="h2 mt-3">
          Contact
        </h2>
        <p className="lede mt-6">
          Email is the primary line. No form — write directly.
        </p>
        <p className="mt-8">
          <a href={mailto} className="btn btn-primary">
            Email {site.email}
          </a>
        </p>
        <ul className="mt-8 space-y-3 text-fg-secondary">
          <li>
            <a href={site.phone.href} className="hover:text-tungsten-hover">
              {site.phone.display}
            </a>
          </li>
          <li>
            <a
              href={site.linkedin}
              className="hover:text-tungsten-hover"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a
              href={site.github}
              className="hover:text-tungsten-hover"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </li>
          <li>{site.location.label}</li>
        </ul>
      </div>
    </section>
  );
}
