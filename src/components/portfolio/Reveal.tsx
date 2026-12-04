import { motion } from "motion/react";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string | undefined;
};

/** Fade + slide-up when scrolled into view. Reduced motion is handled by MotionConfig. */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  tone?: "base" | "deep";
  children: ReactNode;
};

export function Section({ id, eyebrow, title, intro, tone = "base", children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`scroll-mt-20 py-20 sm:py-28 ${tone === "deep" ? "bg-surface" : "bg-background"}`}
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal className="mb-12 max-w-2xl sm:mb-16">
          <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-cyan">
            <span className="h-px w-8 bg-brand" aria-hidden="true" />
            {eyebrow}
          </p>
          <h2
            id={`${id}-heading`}
            className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            {title}
          </h2>
          {intro ? <p className="mt-4 text-base text-muted-foreground">{intro}</p> : null}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
