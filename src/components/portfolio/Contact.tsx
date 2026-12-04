import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";
import { profile } from "@/lib/portfolio-data";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { Reveal, Section } from "./Reveal";

type Status = "idle" | "sent" | "failed";

const fieldClass =
  "h-12 border-input bg-surface/60 text-foreground placeholder:text-muted-foreground/70 focus-visible:ring-ring";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  const onSubmit = async (values: ContactInput) => {
    setStatus("idle");
    try {
      const { error } = await supabase.from("contact_messages").insert(values);
      if (error) throw error;
      reset();
      setStatus("sent");
    } catch (error) {
      console.error("Contact form submission failed", error);
      setStatus("failed");
    }
  };

  const details = [
    { Icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { Icon: Phone, label: "Phone", value: profile.phone, href: profile.phoneHref },
    { Icon: MapPin, label: "Location", value: profile.location, href: null },
  ] as const;

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's Connect and Build Something Great!"
      intro="I'm open to entry-level Web Developer opportunities. Send me a message and I'll get back to you."
    >
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
        <Reveal className="space-y-4">
          <ul className="space-y-4">
            {details.map(({ Icon, label, value, href }) => (
              <li
                key={label}
                className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-card transition-colors hover:border-cyan/50"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary/20 text-cyan">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    {label}
                  </p>
                  {href ? (
                    <a
                      href={href}
                      className="mt-1 block break-words text-sm font-medium text-foreground transition-colors hover:text-cyan sm:text-base"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm font-medium text-foreground sm:text-base">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-input px-5 text-sm font-semibold text-foreground transition-colors hover:border-cyan hover:text-cyan"
            >
              <LinkedinIcon className="size-4" />
              LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-input px-5 text-sm font-semibold text-foreground transition-colors hover:border-cyan hover:text-cyan"
            >
              <GithubIcon className="size-4" />
              GitHub
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            aria-label="Contact form"
            className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-9"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="contact-name">Name</Label>
                <Input
                  id="contact-name"
                  autoComplete="name"
                  placeholder="Your name"
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  className={fieldClass}
                  {...register("name")}
                />
                {errors.name ? (
                  <p id="contact-name-error" role="alert" className="text-sm text-destructive">
                    {errors.name.message}
                  </p>
                ) : null}
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-email">Email</Label>
                <Input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  className={fieldClass}
                  {...register("email")}
                />
                {errors.email ? (
                  <p id="contact-email-error" role="alert" className="text-sm text-destructive">
                    {errors.email.message}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="mt-5 space-y-2">
              <Label htmlFor="contact-subject">Subject</Label>
              <Input
                id="contact-subject"
                placeholder="What is this about?"
                aria-invalid={errors.subject ? true : undefined}
                aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                className={fieldClass}
                {...register("subject")}
              />
              {errors.subject ? (
                <p id="contact-subject-error" role="alert" className="text-sm text-destructive">
                  {errors.subject.message}
                </p>
              ) : null}
            </div>

            <div className="mt-5 space-y-2">
              <Label htmlFor="contact-message">Message</Label>
              <Textarea
                id="contact-message"
                rows={6}
                placeholder="Write your message here…"
                aria-invalid={errors.message ? true : undefined}
                aria-describedby={errors.message ? "contact-message-error" : undefined}
                className={`${fieldClass} h-auto min-h-36 py-3`}
                {...register("message")}
              />
              {errors.message ? (
                <p id="contact-message-error" role="alert" className="text-sm text-destructive">
                  {errors.message.message}
                </p>
              ) : null}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand px-7 text-sm font-semibold text-primary-foreground shadow-glow transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 sm:w-auto"
            >
              {isSubmitting ? (
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              ) : (
                <Send className="size-4" aria-hidden="true" />
              )}
              {isSubmitting ? "Sending…" : "Send Message"}
            </button>

            {status === "sent" ? (
              <p
                role="status"
                className="mt-5 flex items-start gap-3 rounded-xl border border-cyan/40 bg-cyan/10 p-4 text-sm text-foreground"
              >
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-cyan" aria-hidden="true" />
                Thank you! Your message has been sent successfully.
              </p>
            ) : null}
            {status === "failed" ? (
              <p
                role="alert"
                className="mt-5 flex items-start gap-3 rounded-xl border border-destructive/50 bg-destructive/10 p-4 text-sm text-foreground"
              >
                <AlertCircle className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden="true" />
                <span>
                  Sorry, your message could not be sent. Please try again, or email me directly at{" "}
                  <a href={`mailto:${profile.email}`} className="font-medium text-cyan underline">
                    {profile.email}
                  </a>
                  .
                </span>
              </p>
            ) : null}
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
