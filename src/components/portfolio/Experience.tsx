import { BarChart3, BookOpen, ShieldCheck } from "lucide-react";
import { experiences } from "@/lib/portfolio-data";
import { Reveal, Section } from "./Reveal";

const icons = [BarChart3, BookOpen, ShieldCheck] as const;

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Internships & Experience"
      title="Learning by doing"
      intro="Internships, learning programs and job simulations I have completed alongside my degree."
    >
      <ol className="relative space-y-8 pl-10 sm:pl-14">
        <span
          aria-hidden="true"
          className="absolute left-[15px] top-2 h-full w-px bg-linear-to-b from-cyan via-primary to-transparent sm:left-[23px]"
        />
        {experiences.map((item, index) => {
          const Icon = icons[index] ?? BookOpen;
          return (
            <li key={item.title} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-10 top-5 grid size-8 place-items-center rounded-full border border-cyan/50 bg-surface text-cyan sm:-left-14 sm:size-12"
              >
                <Icon className="size-4 sm:size-5" />
              </span>
              <Reveal
                delay={index * 0.08}
                className="rounded-2xl border border-border bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-cyan/50 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="min-w-0 text-lg font-semibold text-foreground sm:text-xl">
                    {item.title}
                  </h3>
                  <span className="shrink-0 rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 text-xs font-semibold text-cyan">
                    {item.type}
                  </span>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {item.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
