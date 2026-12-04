import { CheckCircle2, ExternalLink } from "lucide-react";
import { projects, type Project } from "@/lib/portfolio-data";
import { GithubIcon } from "./BrandIcons";
import { Reveal, Section } from "./Reveal";

const buttonBase =
  "inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-all duration-300";

function ProjectLink({
  url,
  label,
  pendingLabel,
  primary,
  icon,
}: {
  url: string | null;
  label: string;
  pendingLabel: string;
  primary: boolean;
  icon: React.ReactNode;
}) {
  if (!url) {
    // No real URL yet: show an honest, non-clickable state rather than a broken link.
    return (
      <span
        className={`${buttonBase} cursor-not-allowed border border-dashed border-input text-muted-foreground`}
      >
        {icon}
        {pendingLabel}
      </span>
    );
  }
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`${buttonBase} hover:-translate-y-0.5 ${
        primary
          ? "bg-brand text-primary-foreground shadow-glow"
          : "border border-input text-foreground hover:border-cyan hover:text-cyan"
      }`}
    >
      {icon}
      {label}
    </a>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal delay={index * 0.1}>
      <article className="group relative overflow-hidden rounded-3xl border border-border bg-card shadow-card transition-all duration-500 hover:scale-[1.012] hover:border-cyan/50">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-primary/25 blur-3xl transition-opacity duration-500 group-hover:opacity-100 sm:opacity-60"
        />
        <div className="relative grid gap-8 p-6 sm:p-10 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
          <div>
            <p className="font-display text-sm font-semibold text-cyan">
              Project {String(index + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-2 text-2xl font-semibold text-foreground sm:text-3xl">{project.title}</h3>
            <p className="mt-1 text-base text-muted-foreground">{project.subtitle}</p>

            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 text-xs font-semibold text-cyan"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <div className="mt-6 space-y-4 text-[0.95rem] leading-7 text-muted-foreground">
              {project.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {project.showLiveDemo ? (
                <ProjectLink
                  url={project.demoUrl}
                  label="Live Demo"
                  pendingLabel="Live Demo – coming soon"
                  primary
                  icon={<ExternalLink className="size-4" aria-hidden="true" />}
                />
              ) : null}
              <ProjectLink
                url={project.repoUrl}
                label="GitHub Repository"
                pendingLabel="GitHub Repository – coming soon"
                primary={false}
                icon={<GithubIcon className="size-4" />}
              />
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface/70 p-6">
            <h4 className="text-sm font-semibold uppercase tracking-widest text-foreground">
              Key Features
            </h4>
            <ul className="mt-5 space-y-3.5">
              {project.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-cyan" aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Things I've built"
      intro="Academic and personal projects where I put my web development and Python skills into practice."
      tone="deep"
    >
      <div className="grid gap-8">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </Section>
  );
}
