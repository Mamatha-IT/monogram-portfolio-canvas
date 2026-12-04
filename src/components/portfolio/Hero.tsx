import { motion } from "motion/react";
import { ArrowRight, Braces, Code2, Database, GitBranch, Globe, Mail, MapPin, Terminal } from "lucide-react";
import { profile } from "@/lib/portfolio-data";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

const floating = [
  { Icon: Code2, className: "left-[2%] top-[6%]", delay: "0s" },
  { Icon: Braces, className: "right-[0%] top-[14%]", delay: "1.2s" },
  { Icon: Database, className: "left-[-4%] bottom-[22%]", delay: "2.1s" },
  { Icon: GitBranch, className: "right-[-3%] bottom-[12%]", delay: "0.6s" },
  { Icon: Terminal, className: "left-[30%] top-[-7%]", delay: "3s" },
  { Icon: Globe, className: "right-[28%] bottom-[-7%]", delay: "1.8s" },
] as const;

const enter = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="home-heading"
      className="relative isolate overflow-hidden bg-surface pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid" />
        <div className="animate-drift absolute -left-32 top-10 size-[28rem] rounded-full bg-primary/30 blur-[120px]" />
        <div className="animate-drift absolute -right-24 bottom-0 size-[24rem] rounded-full bg-cyan/20 blur-[120px] [animation-delay:-6s]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-b from-transparent to-background" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.p
            {...enter(0)}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-4 py-1.5 text-xs font-medium text-cyan"
          >
            <MapPin className="size-3.5" aria-hidden="true" />
            {profile.location}
          </motion.p>

          <motion.h1
            id="home-heading"
            {...enter(0.08)}
            className="text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            Hi, I'm <span className="text-gradient">Mamatha</span>
            <br />
            Gangadharuni
          </motion.h1>

          <motion.p {...enter(0.16)} className="mt-5 text-base font-medium text-cyan sm:text-lg">
            {profile.title}
          </motion.p>

          <motion.p
            {...enter(0.24)}
            className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl"
          >
            {profile.tagline}
          </motion.p>

          <motion.div {...enter(0.32)} className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-brand px-7 text-sm font-semibold text-primary-foreground shadow-glow transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              View My Projects
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
            <a
              href="#contact"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-input bg-background/40 px-7 text-sm font-semibold text-foreground backdrop-blur transition-colors duration-300 hover:border-cyan hover:text-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <Mail className="size-4" aria-hidden="true" />
              Contact Me
            </a>
          </motion.div>

          <motion.div {...enter(0.4)} className="mt-9 flex items-center gap-3">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="grid size-11 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-cyan hover:text-cyan"
            >
              <LinkedinIcon className="size-4.5" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="grid size-11 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-cyan hover:text-cyan"
            >
              <GithubIcon className="size-4.5" />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto aspect-square w-full max-w-[19rem] sm:max-w-sm"
        >
          <div className="absolute inset-0 rounded-full bg-brand opacity-30 blur-3xl" aria-hidden="true" />
          <div className="relative size-full rounded-full bg-brand p-[3px] shadow-glow">
            <div
              role="img"
              aria-label="Profile picture placeholder for Mamatha Gangadharuni"
              className="grid size-full place-items-center rounded-full bg-linear-to-br from-card to-surface"
            >
              <div className="text-center">
                <span className="text-gradient font-display text-7xl font-bold sm:text-8xl">
                  {profile.initials}
                </span>
                <p className="mt-2 text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  Profile photo
                </p>
              </div>
            </div>
          </div>
          {floating.map(({ Icon, className, delay }) => (
            <span
              key={className}
              aria-hidden="true"
              style={{ animationDelay: delay }}
              className={`animate-float absolute grid size-12 place-items-center rounded-2xl border border-border bg-card/90 text-cyan shadow-card backdrop-blur ${className}`}
            >
              <Icon className="size-5" />
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
