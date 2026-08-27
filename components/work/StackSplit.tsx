import type { StackSplit as StackSplitData } from "@/content/cases";

export function StackSplit({ application, backend }: StackSplitData) {
  return (
    <div className="mt-4 grid gap-6 md:grid-cols-2 md:gap-8">
      <StackColumn label="Application" items={application} />
      <StackColumn label="Backend" items={backend} />
    </div>
  );
}

function StackColumn({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="rounded-card border border-hairline bg-surface p-5">
      <p className="kicker">{label}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item} className="chip">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
