"use client";

import { useRef, useState, type PointerEvent } from "react";
import { COMMITTEES } from "@/lib/data";
import Reveal, { SectionHeading } from "./Reveal";

type Committee = (typeof COMMITTEES)[number];

/**
 * Vellum card: frosted-glass sheen follows the pointer, the card tilts a few
 * degrees toward it, and the detail rows fan out on hover / tap / keyboard.
 * Original implementation inspired by frosted-folder card references.
 */
function CommitteeCard({ committee, index }: { committee: Committee; index: number }) {
  const [fanned, setFanned] = useState(false);
  const ref = useRef<HTMLElement>(null);

  const onMove = (e: PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    el.style.setProperty("--tilt-y", `${(px - 0.5) * 9}deg`);
    el.style.setProperty("--tilt-x", `${(0.5 - py) * 7}deg`);
    el.style.setProperty("--sheen-x", `${px * 100}%`);
    el.style.setProperty("--sheen-y", `${py * 100}%`);
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--tilt-x", "0deg");
    el.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <article
      ref={ref}
      data-effect="vellum-card"
      data-fanned={fanned}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="vellum-card group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-ink/10 bg-paper/80 p-8 shadow-sm backdrop-blur-sm hover:shadow-2xl hover:shadow-violet/15"
    >
      <span
        className="display relative text-5xl font-bold text-violet/25 transition group-hover:text-violet/60"
        aria-hidden="true"
      >
        0{index + 1}
      </span>
      <h3 className="display relative mt-5 text-2xl font-bold leading-snug">{committee.name}</h3>
      <p className="relative mt-1.5 font-bold text-lime-deep">{committee.verb}</p>
      <p className="relative mt-4 flex-1 leading-relaxed text-ink/70">{committee.body}</p>
      <ul className="vellum-fan relative mt-6 space-y-2 border-t border-ink/10 pt-5 text-sm font-medium text-ink/75">
        {committee.points.map((point) => (
          <li
            key={point}
            className="flex gap-2.5 rounded-xl bg-cream/90 px-3 py-2 ring-1 ring-ink/8"
          >
            <span className="text-violet" aria-hidden="true">✦</span> {point}
          </li>
        ))}
      </ul>
      <button
        type="button"
        aria-expanded={fanned}
        onClick={() => setFanned((v) => !v)}
        className="relative mt-6 self-start rounded-full border border-violet/35 px-4 py-2 text-sm font-bold text-violet transition hover:bg-violet hover:text-paper"
      >
        {fanned ? "Fold details" : "Fan details"}
      </button>
    </article>
  );
}

export default function Committees() {
  return (
    <>
      <section id="committees" className="bg-cream py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="National committees"
            title="Led by students. Backed by a national network."
            body="Three committees run the ecosystem — each with a clear verb, a real mandate, and leadership seats students actually hold."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {COMMITTEES.map((committee, i) => (
              <Reveal key={committee.name} delay={i * 0.1} className="h-full">
                <CommitteeCard committee={committee} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="on-dark relative overflow-hidden bg-ink py-20 text-paper sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-violet/30 blur-[110px]"
        />
        <div className="relative mx-auto grid max-w-7xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <SectionHeading
              dark
              eyebrow="For institutions"
              title="University Immersion, New Delhi"
              body="Multi-day experiential programmes combining live market challenges, strategy games and structured behavioural observation — calibrated for management, engineering, law and liberal arts cohorts."
            />
            <Reveal delay={0.12}>
              <dl className="mt-9 grid grid-cols-3 gap-3">
                {[
                  { k: "Duration", v: "2–7 days" },
                  { k: "Cohort", v: "20+ students" },
                  { k: "Location", v: "New Delhi" },
                ].map((item) => (
                  <div key={item.k} className="rounded-2xl bg-paper/8 px-4 py-4 ring-1 ring-paper/12">
                    <dd className="display text-lg font-bold sm:text-xl">{item.v}</dd>
                    <dt className="mt-0.5 text-xs uppercase tracking-wider text-paper/55">{item.k}</dt>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-sm text-paper/55">
                Programme details as published by InteractUp; final quotes are tailored per
                institution.
              </p>
              <a
                href="#join"
                className="mt-8 inline-block rounded-full bg-lime px-7 py-3.5 font-bold text-ink transition hover:bg-paper"
              >
                Plan an immersion →
              </a>
            </Reveal>
          </div>

          <div className="space-y-5">
            {[
              {
                title: "Launch a campus chapter",
                body: "Bring verified campus visibility, competitions, live projects and international delegation pathways to your institution — run by your students, supported nationally.",
              },
              {
                title: "National competitions & case leagues",
                body: "Speaking, debate and case competitions where performance is the portfolio. Winners earn recognition, internships and rooms they could not have entered alone.",
              },
              {
                title: "International youth summits",
                body: "Monthly international conferences and summit editions uniting delegates across countries for global dialogue and cross-border exchange.",
              },
            ].map((card, i) => (
              <Reveal key={card.title} delay={i * 0.1}>
                <article className="rounded-[1.75rem] bg-ink-2 p-7 ring-1 ring-paper/12 transition hover:ring-lime/50">
                  <h3 className="display text-2xl font-bold">{card.title}</h3>
                  <p className="mt-2.5 leading-relaxed text-paper/75">{card.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
