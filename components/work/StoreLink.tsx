import type { StoreLinkItem } from "@/content/cases";

export function StoreLink({
  href,
  label,
  className,
}: {
  href: string;
  label: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
    >
      {label}
    </a>
  );
}

export function StoreLinkList({
  links,
  className,
}: {
  links: StoreLinkItem[];
  className?: string;
}) {
  return (
    <ul className={className}>
      {links.map((link) => (
        <li key={link.href}>
          <StoreLink
            href={link.href}
            label={link.label}
            className="btn btn-secondary"
          />
        </li>
      ))}
    </ul>
  );
}
