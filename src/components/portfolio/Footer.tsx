import { Mail } from "lucide-react";
import { profile } from "@/lib/portfolio-data";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand font-display text-base font-bold text-primary-foreground">
              {profile.initials}
            </span>
            <div>
              <p className="font-display text-lg font-semibold text-foreground">{profile.name}</p>
              <p className="text-sm text-muted-foreground">{profile.shortTitle}</p>
            </div>
          </div>
          <ul className="flex items-center gap-3">
            <li>
              <a
                href={`mailto:${profile.email}`}
                aria-label={`Email ${profile.email}`}
                className="grid size-11 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-cyan hover:text-cyan"
              >
                <Mail className="size-4.5" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="grid size-11 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-cyan hover:text-cyan"
              >
                <LinkedinIcon className="size-4.5" />
              </a>
            </li>
            <li>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="grid size-11 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-cyan hover:text-cyan"
              >
                <GithubIcon className="size-4.5" />
              </a>
            </li>
          </ul>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>Designed and developed with passion by {profile.name}.</p>
          <p>© 2026 {profile.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
