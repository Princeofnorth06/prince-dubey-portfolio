import { Portrait } from "@/components/identity/Portrait";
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
        <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-start md:gap-12">
          <Portrait size="contact" />
          <div>
            <p>
              <a href={mailto} className="btn btn-primary">
                Email {site.email}
              </a>
            </p>
            <ul className="mt-8 space-y-1 text-fg-secondary">
              <li>
                <a
                  href={site.phone.href}
                  className="inline-flex min-h-11 items-center hover:text-cyan"
                >
                  {site.phone.display}
                </a>
              </li>
              <li>
                <a
                  href={site.linkedin}
                  className="inline-flex min-h-11 items-center hover:text-cyan"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={site.github}
                  className="inline-flex min-h-11 items-center hover:text-cyan"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </li>
              <li className="flex min-h-11 items-center">{site.location.label}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
