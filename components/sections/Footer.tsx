import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-hairline py-10">
      <div className="shell flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between">
        <p className="font-display text-lg text-fg">{site.name}</p>
        <p className="meta">
          {site.jobTitle} · {site.location.label}
        </p>
      </div>
    </footer>
  );
}
