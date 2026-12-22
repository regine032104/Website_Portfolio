"use client";

import { AlertCircle, ArrowRight, CheckCircle2, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { contact, profile } from "@/content/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import { validateContact, type ContactErrors, type ContactInput } from "@/lib/contact-validation";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "success"; message: string } | { kind: "error"; message: string };

const empty: ContactInput = { fullName: "", email: "", subject: "", message: "" };

export function Contact() {
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactInput, boolean>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const startedAt = useRef<number>(0);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  function update<K extends keyof ContactInput>(key: K, value: string) {
    const next = { ...values, [key]: value };
    setValues(next);
    if (touched[key]) setErrors(validateContact(next));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const errs = validateContact(values);
    setErrors(errs);
    setTouched({ fullName: true, email: true, subject: true, message: true });
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          website: (form.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "",
          elapsedMs: Date.now() - startedAt.current,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; errors?: ContactErrors };
      if (res.ok && data.ok) {
        setStatus({ kind: "success", message: data.message ?? "Thank you! Your message has been received." });
        setValues(empty);
        setTouched({});
        setErrors({});
      } else {
        if (data.errors) setErrors(data.errors);
        setStatus({ kind: "error", message: data.message ?? "Your message could not be sent. Please try again." });
      }
    } catch {
      setStatus({ kind: "error", message: "Network error — your message was not sent. Check your connection and try again." });
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  const field =
    "peer w-full rounded-xl border bg-transparent px-4 pb-2.5 pt-6 text-[0.95rem] text-fg outline-none transition-colors placeholder:text-transparent focus:border-signal disabled:opacity-60";
  const label =
    "pointer-events-none absolute left-4 top-4 origin-left font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted transition-all peer-focus:top-2 peer-focus:text-[0.6rem] peer-focus:text-signal peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[0.6rem]";

  const sending = status.kind === "sending";

  function Field({ name, labelText, type = "text", autoComplete, textarea = false, max }: { name: keyof ContactInput; labelText: string; type?: string; autoComplete?: string; textarea?: boolean; max: number }) {
    const err = touched[name] ? errors[name] : undefined;
    const common = {
      id: `contact-${name}`,
      name,
      value: values[name],
      placeholder: labelText,
      disabled: sending,
      maxLength: max,
      required: true,
      "aria-invalid": err ? true : undefined,
      "aria-describedby": err ? `contact-${name}-error` : undefined,
      onBlur: () => {
        setTouched((t) => ({ ...t, [name]: true }));
        setErrors(validateContact(values));
      },
      className: cn(field, err ? "border-accent" : "border-line-strong", textarea && "min-h-40 resize-y"),
    };
    return (
      <div className="relative">
        {textarea ? (
          <textarea {...common} rows={6} onChange={(e) => update(name, e.target.value)} />
        ) : (
          <input {...common} type={type} autoComplete={autoComplete} onChange={(e) => update(name, e.target.value)} />
        )}
        <label htmlFor={`contact-${name}`} className={label}>
          {labelText}
        </label>
        {err ? (
          <p id={`contact-${name}-error`} className="mt-1.5 flex items-center gap-1.5 text-xs text-accent-ink">
            <AlertCircle className="size-3.5" aria-hidden /> {err}
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="liquid-bg noise relative isolate overflow-hidden section-screen">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-bg via-bg/40 to-bg" aria-hidden />
      <div className="container-x relative grid items-center gap-8 lg:gap-14 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <p className="eyebrow mb-3">
            <span className="text-signal">09</span> / Contact
          </p>
          <h2 id="contact-title" className="display text-[clamp(2.5rem,min(6vw,9svh),5.5rem)] font-light">
            Let&apos;s work <br className="hidden sm:block" />
            together<span className="text-accent">.</span>
          </h2>
          <div className="mt-6 max-w-md space-y-3 text-muted">
            {contact.description.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <ul className="mt-6 space-y-3">
            <li>
              <a href={`mailto:${profile.email}`} className="group inline-flex items-center gap-4">
                <span className="grid size-11 place-items-center rounded-full border border-line-strong transition-colors group-hover:border-signal group-hover:text-signal">
                  <Mail className="size-4" strokeWidth={1.6} aria-hidden />
                </span>
                <span>
                  <span className="eyebrow block">Email</span>
                  <span className="text-fg group-hover:text-signal">{profile.email}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={profile.phone.href} className="group inline-flex items-center gap-4">
                <span className="grid size-11 place-items-center rounded-full border border-line-strong transition-colors group-hover:border-signal group-hover:text-signal">
                  <Phone className="size-4" strokeWidth={1.6} aria-hidden />
                </span>
                <span>
                  <span className="eyebrow block">Phone</span>
                  <span className="text-fg group-hover:text-signal">{profile.phone.display}</span>
                </span>
              </a>
            </li>
            <li className="inline-flex items-center gap-4">
              <span className="grid size-11 place-items-center rounded-full border border-line-strong">
                <MapPin className="size-4" strokeWidth={1.6} aria-hidden />
              </span>
              <span>
                <span className="eyebrow block">Location</span>
                <span className="text-fg">{profile.location}</span>
              </span>
            </li>
          </ul>
          <div className="mt-6 flex gap-3">
            <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2.5 font-mono text-[0.68rem] uppercase tracking-[0.14em] transition-colors hover:border-signal hover:text-signal">
              <GitHubIcon className="size-4" /> GitHub
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2.5 font-mono text-[0.68rem] uppercase tracking-[0.14em] transition-colors hover:border-signal hover:text-signal">
              <LinkedInIcon className="size-4" /> LinkedIn
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} noValidate className="glass rounded-[26px] p-5 sm:p-7" aria-labelledby="contact-form-title">
            <h3 id="contact-form-title" className="font-display text-xl uppercase tracking-tight">Send a message</h3>
            <p className="mt-1 text-sm text-muted">All fields are required.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {Field({ name: "fullName", labelText: "Full name", autoComplete: "name", max: 100 })}
              {Field({ name: "email", labelText: "Email address", type: "email", autoComplete: "email", max: 254 })}
            </div>
            <div className="mt-4 grid gap-4">
              {Field({ name: "subject", labelText: "Subject", max: 150 })}
              {Field({ name: "message", labelText: "Message", textarea: true, max: 5000 })}
            </div>

            {/* Honeypot: hidden from people and assistive tech; bots tend to fill it */}
            <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div ref={statusRef} tabIndex={-1} aria-live="polite" className="outline-none">
              {status.kind === "success" ? (
                <p className="mt-5 flex items-start gap-2 rounded-xl border border-signal/50 bg-signal-soft px-4 py-3 text-sm text-fg" role="status">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-signal" aria-hidden /> {status.message}
                </p>
              ) : null}
              {status.kind === "error" ? (
                <p className="mt-5 flex items-start gap-2 rounded-xl border border-accent/50 bg-accent/10 px-4 py-3 text-sm text-fg" role="alert">
                  <AlertCircle className="mt-0.5 size-4 shrink-0 text-accent-ink" aria-hidden />
                  <span>
                    {status.message} You can also email me at{" "}
                    <a className="underline underline-offset-4" href={`mailto:${profile.email}`}>
                      {profile.email}
                    </a>
                    .
                  </span>
                </p>
              ) : null}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="max-w-xs text-xs text-muted">Your details are used only to reply to your message.</p>
              <button
                type="submit"
                disabled={sending}
                className="group inline-flex items-center gap-3 rounded-full bg-accent py-3 pl-6 pr-3 font-mono text-[0.7rem] font-medium uppercase tracking-[0.16em] text-accent-fg shadow-[0_10px_40px_-10px_var(--accent)] transition-all hover:brightness-110 disabled:cursor-wait disabled:opacity-70"
              >
                {sending ? "Sending…" : "Send message"}
                <span className="grid size-7 place-items-center rounded-full bg-black/15">
                  {sending ? <Loader2 className="size-3.5 animate-spin" aria-hidden /> : <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />}
                </span>
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
