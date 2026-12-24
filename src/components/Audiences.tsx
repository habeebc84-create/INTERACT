"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { AUDIENCES, type AudienceId } from "@/lib/data";
import Reveal, { SectionHeading } from "./Reveal";

const ORDER: AudienceId[] = ["students", "colleges", "partners", "startups"];

export default function Audiences() {
  const [active, setActive] = useState<AudienceId>("students");
  const audience = AUDIENCES[active];

  return (
    <section id="audiences" className="on-dark relative overflow-hidden bg-ink py-20 text-paper sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-violet/30 blur-[110px]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          dark
          eyebrow="One community, four doors"
          title="Whoever you are, there's a room for you"
          body="InteractUp serves students, institutions, companies and builders — each door opens onto its own value, not a generic brochure."
        />

        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-wrap gap-2" role="tablist" aria-label="Choose your audience">
            {ORDER.map((id) => (
              <button
                key={id}
                type="button"
                role="tab"
                id={`tab-${id}`}
                aria-selected={active === id}
                aria-controls={`panel-${id}`}
                onClick={() => setActive(id)}
                className={`rounded-full px-5 py-3 font-bold transition ${
                  active === id
                    ? "bg-lime text-ink"
                    : "bg-paper/10 text-paper/80 hover:bg-paper/20 hover:text-paper"
                }`}
              >
                {AUDIENCES[id].label}
              </button>
            ))}
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            id={`panel-${active}`}
            role="tabpanel"
            aria-labelledby={`tab-${active}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.38 }}
            className="mt-8 grid gap-10 rounded-[2rem] bg-ink-2 p-7 ring-1 ring-paper/12 sm:p-11 lg:grid-cols-2"
          >
            <div>
              <h3 className="display text-3xl font-bold leading-tight sm:text-4xl">
                {audience.headline}
              </h3>
              <p className="mt-4 text-lg leading-relaxed text-paper/75">{audience.body}</p>
              <a
                href={audience.href}
                className="mt-8 inline-block rounded-full bg-lime px-7 py-3.5 font-bold text-ink transition hover:bg-paper"
              >
                {audience.cta} →
              </a>
            </div>
            <ul className="space-y-3.5 self-center">
              {audience.points.map((point, i) => (
                <li
                  key={point}
                  className="flex gap-4 rounded-2xl bg-paper/6 px-5 py-4 ring-1 ring-paper/10"
                >
                  <span className="display font-bold text-lime" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <span className="leading-relaxed text-paper/88">{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
