import { skills } from "@/content/site";

export function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="shell">
        <p className="kicker">Stack</p>
        <h2 id="skills-heading" className="h2 mt-3">
          Skills
        </h2>
        <p className="lede mt-4">
          Flutter on the application side. Local stores and, on ClassNiti, a Node
          backend. Practice is how that work is reviewed and released.
        </p>
        <div className="ecosystem mt-10">
          {skills.map((group) => (
            <div key={group.id} className="eco-node">
              <h3 className="kicker">{group.label}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className={
                      group.id === "secondary" ? "chip chip-quiet" : "chip"
                    }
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
