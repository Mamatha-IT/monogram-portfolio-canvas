import { CalendarDays, GraduationCap, MapPin } from "lucide-react";
import { education } from "@/lib/portfolio-data";
import { Reveal, Section } from "./Reveal";

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Academic background" tone="deep">
      <div className="relative pl-10 sm:pl-14">
        <span
          aria-hidden="true"
          className="absolute left-[15px] top-2 h-full w-px bg-linear-to-b from-cyan via-primary to-transparent sm:left-[23px]"
        />
        <span
          aria-hidden="true"
          className="absolute left-0 top-1 grid size-8 place-items-center rounded-full bg-brand text-primary-foreground shadow-glow sm:size-12"
        >
          <GraduationCap className="size-4 sm:size-6" />
        </span>

        <Reveal className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-9">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <h3 className="text-xl font-semibold text-foreground sm:text-2xl">{education.degree}</h3>
              <p className="mt-2 text-base text-cyan">{education.institution}</p>
            </div>
            <p className="shrink-0 rounded-full border border-cyan/40 bg-cyan/10 px-4 py-1.5 text-sm font-semibold text-cyan">
              CGPA: {education.cgpa}
            </p>
          </div>

          <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <dt className="sr-only">Duration</dt>
              <CalendarDays className="size-4 text-cyan" aria-hidden="true" />
              <dd>{education.duration}</dd>
            </div>
            <div className="flex items-center gap-2">
              <dt className="sr-only">Location</dt>
              <MapPin className="size-4 text-cyan" aria-hidden="true" />
              <dd>{education.location}</dd>
            </div>
          </dl>

          <h4 className="mt-8 text-sm font-semibold uppercase tracking-widest text-foreground">
            Relevant Coursework
          </h4>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {education.coursework.map((course) => (
              <li
                key={course}
                className="rounded-full border border-border bg-secondary px-4 py-1.5 text-sm text-secondary-foreground transition-colors hover:border-cyan/50 hover:text-cyan"
              >
                {course}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
