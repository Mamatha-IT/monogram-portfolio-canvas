import { Award, Languages as LanguagesIcon } from "lucide-react";
import { certifications, languages } from "@/lib/portfolio-data";
import { Reveal, Section } from "./Reveal";

export function Certifications() {
  return (
    <Section id="certifications" eyebrow="Certifications" title="Certified learning" tone="deep">
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((name, index) => (
          <li key={name}>
            <Reveal
              delay={index * 0.08}
              className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan/50"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100"
              />
              <span className="grid size-14 place-items-center rounded-2xl bg-brand text-primary-foreground shadow-glow transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
                <Award className="size-7" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-semibold leading-snug text-foreground">{name}</h3>
              <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-cyan">
                Certification
              </p>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal className="mt-14 rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
          <h3 className="flex items-center gap-3 text-lg font-semibold text-foreground">
            <span className="grid size-10 place-items-center rounded-xl bg-primary/20 text-cyan">
              <LanguagesIcon className="size-5" aria-hidden="true" />
            </span>
            Languages
          </h3>
          <ul className="flex flex-wrap gap-3">
            {languages.map((language) => (
              <li
                key={language}
                className="rounded-full border border-border bg-secondary px-5 py-2 text-sm font-medium text-secondary-foreground"
              >
                {language}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
