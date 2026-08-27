import { skills } from "@/content/site";

export function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="shell">
        <p className="kicker">Stack</p>
        <h2 id="skills-heading" className="h2 mt-3">
          Skills
        </h2>
        <div className="mt-10 space-y-10">
          {skills.map((group) => (
            <div key={group.id}>
              <h3 className="kicker">{group.label}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className={group.id === "secondary" ? "chip chip-quiet" : "chip"}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
