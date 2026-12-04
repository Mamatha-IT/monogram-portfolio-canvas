import { Code2, Globe, Network, Users, Wrench } from "lucide-react";
import { skillGroups } from "@/lib/portfolio-data";
import { Reveal, Section } from "./Reveal";

const icons = { languages: Code2, web: Globe, concepts: Network, tools: Wrench, soft: Users } as const;

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Technical Skills"
      title="What I work with"
      intro="The languages, tools and concepts I have learned and practiced through projects and coursework."
    >
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
        {skillGroups.map((group, index) => {
          const Icon = icons[group.key];
          return (
            <li key={group.key} className={index < 3 ? "lg:col-span-2" : "lg:col-span-3"}>
              <Reveal
                delay={index * 0.07}
                className="group h-full rounded-2xl border border-border bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-cyan/50"
              >
                <div className="mb-5 flex items-center gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/20 text-cyan transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary/35">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-semibold text-foreground">{group.title}</h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-border bg-secondary px-3 py-1.5 text-sm text-secondary-foreground transition-colors duration-200 hover:border-cyan/60 hover:bg-cyan/10 hover:text-cyan"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
