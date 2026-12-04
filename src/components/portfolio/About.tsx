import { Award, Code2, GraduationCap, Terminal } from "lucide-react";
import { highlights, profile } from "@/lib/portfolio-data";
import { Reveal, Section } from "./Reveal";

const icons = [GraduationCap, Award, Code2, Terminal] as const;

export function About() {
  return (
    <Section id="about" eyebrow="About Me" title="A developer in the making">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
        <Reveal>
          <p className="text-base leading-8 text-muted-foreground sm:text-lg sm:leading-9">
            {profile.about}
          </p>
        </Reveal>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {highlights.map((item, index) => {
            const Icon = icons[index] ?? Code2;
            return (
              <li key={item}>
                <Reveal
                  delay={index * 0.08}
                  className="group h-full rounded-2xl border border-border bg-card p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-cyan/50"
                >
                  <span className="mb-4 grid size-11 place-items-center rounded-xl bg-primary/20 text-cyan transition-colors group-hover:bg-primary/35">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <p className="font-display text-sm font-semibold text-foreground">{item}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
