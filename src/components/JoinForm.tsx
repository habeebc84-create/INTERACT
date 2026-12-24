"use client";

import { useState } from "react";
import Reveal, { SectionHeading } from "./Reveal";

type Intent = "join" | "partner" | "chapter";

const INTENTS: { id: Intent; label: string; blurb: string }[] = [
  { id: "join", label: "Join as a member", blurb: "Free for students. Tell us where you are and what you want to build." },
  { id: "partner", label: "Partner / sponsor", blurb: "Challenges, workshops, talent access — tell us what your brand wants to do." },
  { id: "chapter", label: "Launch a chapter", blurb: "Bring InteractUp to your campus or plan a University Immersion cohort." },
];

interface FormState {
  name: string;
  email: string;
  organisation: string;
  city: string;
  interest: string;
  message: string;
}

const EMPTY: FormState = { name: "", email: "", organisation: "", city: "", interest: "", message: "" };

export default function JoinForm() {
  const [intent, setIntent] = useState<Intent>("join");
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  const set = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = "Please enter a valid email address.";
    if (intent !== "join" && form.organisation.trim().length < 2)
      next.organisation = "Please enter your organisation or institution.";
    if (form.city.trim().length < 2) next.city = "Please enter your city.";
    if (!form.interest) next.interest = "Please choose what you are interested in.";
    if (form.message.trim().length > 0 && form.message.trim().length < 10)
      next.message = "Add a little more detail (10+ characters), or leave it blank.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const summary = () => {
    const intentLabel = INTENTS.find((i) => i.id === intent)?.label;
    return [
      `InteractUp Nexus — ${intentLabel}`,
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.organisation ? `Organisation: ${form.organisation}` : null,
      `City: ${form.city}`,
      `Interest: ${form.interest}`,
      form.message ? `Message: ${form.message}` : null,
    ]
      .filter(Boolean)
      .join("\n");
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    window.setTimeout(() => {
      try {
        const key = "interactup-nexus-enquiries";
        const existing = JSON.parse(localStorage.getItem(key) ?? "[]") as unknown[];
        existing.push({ intent, ...form, savedAt: new Date().toISOString() });
        localStorage.setItem(key, JSON.stringify(existing));
      } catch {
        /* storage unavailable — summary below still works */
      }
      setStatus("done");
    }, 650);
  };

  const reset = () => {
    setForm(EMPTY);
    setErrors({});
    setStatus("idle");
  };

  const inputClass = (hasError?: string) =>
    `w-full rounded-2xl border-2 bg-cream px-4 py-3 font-medium placeholder:font-normal placeholder:text-ink/40 focus:outline-none focus:ring-2 focus:ring-violet/40 ${
      hasError ? "border-red-500" : "border-ink/15 focus:border-violet"
    }`;

  return (
    <section id="join" className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <SectionHeading
              eyebrow="Your move"
              title="Join. Partner. Launch."
              body="One form, three doors. Pick yours — membership is free for students, and every enquiry gets a human reply from the relevant committee."
            />
            <Reveal delay={0.12}>
              <ul className="mt-9 space-y-4">
                {[
                  ["Free forever for students", "No membership fee stands between you and the stage."],
                  ["Replies from real committees", "Skill Development, Corporate or Startup — routed by your intent."],
                  ["Your data stays yours", "This demo stores your enquiry only in your browser until a live backend is connected."],
                ].map(([title, body]) => (
                  <li key={title} className="flex gap-4">
                    <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-lime font-bold text-ink" aria-hidden="true">
                      ✓
                    </span>
                    <span>
                      <strong className="block">{title}</strong>
                      <span className="text-ink/68">{body}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <div className="rounded-[2rem] border border-ink/10 bg-cream p-6 shadow-xl shadow-ink/8 sm:p-9">
              <div className="grid grid-cols-3 gap-2" role="group" aria-label="What do you want to do?">
                {INTENTS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setIntent(item.id);
                      setStatus("idle");
                    }}
                    aria-pressed={intent === item.id}
                    className={`rounded-2xl px-3 py-3.5 text-sm font-bold transition sm:text-base ${
                      intent === item.id
                        ? "bg-ink text-lime"
                        : "bg-ink/6 text-ink/70 hover:bg-ink/12 hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <p className="mt-4 text-ink/68">{INTENTS.find((i) => i.id === intent)?.blurb}</p>

              {status === "done" ? (
                <div className="mt-8 rounded-3xl bg-lime/25 p-6 ring-1 ring-lime-deep/30" role="status">
                  <h3 className="display text-2xl font-bold">Saved — one last step</h3>
                  <p className="mt-2.5 leading-relaxed text-ink/78">
                    This hackathon build has no live backend yet, so nothing was sent to
                    InteractUp. Your enquiry is saved in this browser, and the button below
                    opens your email app with everything pre-filled so you can send it for real.
                  </p>
                  <pre className="mt-5 overflow-x-auto whitespace-pre-wrap rounded-2xl bg-cream p-4 text-sm leading-relaxed ring-1 ring-ink/10">
                    {summary()}
                  </pre>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={`mailto:?subject=${encodeURIComponent(
                        `InteractUp Nexus — ${INTENTS.find((i) => i.id === intent)?.label}`,
                      )}&body=${encodeURIComponent(summary())}`}
                      className="rounded-full bg-ink px-6 py-3 font-bold text-paper transition hover:bg-violet"
                    >
                      Open in my email app
                    </a>
                    <button
                      type="button"
                      onClick={reset}
                      className="rounded-full border-2 border-ink/15 px-6 py-3 font-bold transition hover:border-violet hover:text-violet"
                    >
                      Write another
                    </button>
                  </div>
                </div>
              ) : (
                <form className="mt-7 grid gap-5 sm:grid-cols-2" onSubmit={submit} noValidate>
                  <div>
                    <label htmlFor="join-name" className="mb-1.5 block font-bold">Your name *</label>
                    <input id="join-name" value={form.name} onChange={set("name")} placeholder="e.g. Aarav Sharma" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "err-name" : undefined} className={inputClass(errors.name)} />
                    {errors.name ? <p id="err-name" className="mt-1.5 text-sm font-medium text-red-700">{errors.name}</p> : null}
                  </div>
                  <div>
                    <label htmlFor="join-email" className="mb-1.5 block font-bold">Email *</label>
                    <input id="join-email" type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? "err-email" : undefined} className={inputClass(errors.email)} />
                    {errors.email ? <p id="err-email" className="mt-1.5 text-sm font-medium text-red-700">{errors.email}</p> : null}
                  </div>
                  <div>
                    <label htmlFor="join-org" className="mb-1.5 block font-bold">
                      {intent === "join" ? "College / company" : "Organisation / institution *"}
                    </label>
                    <input id="join-org" value={form.organisation} onChange={set("organisation")} placeholder={intent === "chapter" ? "Your college name" : "Where you study or work"} autoComplete="organization" aria-invalid={!!errors.organisation} aria-describedby={errors.organisation ? "err-org" : undefined} className={inputClass(errors.organisation)} />
                    {errors.organisation ? <p id="err-org" className="mt-1.5 text-sm font-medium text-red-700">{errors.organisation}</p> : null}
                  </div>
                  <div>
                    <label htmlFor="join-city" className="mb-1.5 block font-bold">City *</label>
                    <input id="join-city" value={form.city} onChange={set("city")} placeholder="e.g. Chennai" autoComplete="address-level2" aria-invalid={!!errors.city} aria-describedby={errors.city ? "err-city" : undefined} className={inputClass(errors.city)} />
                    {errors.city ? <p id="err-city" className="mt-1.5 text-sm font-medium text-red-700">{errors.city}</p> : null}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="join-interest" className="mb-1.5 block font-bold">I&apos;m interested in *</label>
                    <select id="join-interest" value={form.interest} onChange={set("interest")} aria-invalid={!!errors.interest} aria-describedby={errors.interest ? "err-interest" : undefined} className={inputClass(errors.interest)}>
                      <option value="">Choose one…</option>
                      <option>Public speaking &amp; debate</option>
                      <option>Leadership &amp; competitions</option>
                      <option>Internships &amp; live projects</option>
                      <option>Startups &amp; pitching</option>
                      <option>Corporate networking</option>
                      <option>Campus chapter / immersion</option>
                      <option>Sponsorship / partnership</option>
                    </select>
                    {errors.interest ? <p id="err-interest" className="mt-1.5 text-sm font-medium text-red-700">{errors.interest}</p> : null}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="join-message" className="mb-1.5 block font-bold">
                      Anything we should know? <span className="font-medium text-ink/50">(optional)</span>
                    </label>
                    <textarea id="join-message" value={form.message} onChange={set("message")} rows={4} placeholder="Your goal, your campus, your idea — two lines is plenty." aria-invalid={!!errors.message} aria-describedby={errors.message ? "err-message" : undefined} className={inputClass(errors.message)} />
                    {errors.message ? <p id="err-message" className="mt-1.5 text-sm font-medium text-red-700">{errors.message}</p> : null}
                  </div>
                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="w-full rounded-full bg-ink py-4 text-lg font-bold text-paper transition hover:bg-violet disabled:cursor-wait disabled:opacity-60 sm:w-auto sm:px-10"
                    >
                      {status === "sending" ? "Saving…" : "Save my enquiry"}
                    </button>
                    <p className="mt-3 text-sm text-ink/55">
                      Demo form: saved locally in your browser, with a pre-filled email ready to
                      send. Nothing is transmitted to InteractUp from this page.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
