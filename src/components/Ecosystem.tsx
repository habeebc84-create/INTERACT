"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ECOSYSTEM, type EcoCategory, type EcoItem } from "@/lib/data";
import Reveal, { SectionHeading } from "./Reveal";

const FILTERS: ("All" | EcoCategory)[] = ["All", "Speak", "Build", "Connect", "Lead", "Impact"];

export default function Ecosystem() {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [selected, setSelected] = useState<EcoItem>(ECOSYSTEM[1]);

  const visible = useMemo(
    () => (filter === "All" ? ECOSYSTEM : ECOSYSTEM.filter((item) => item.category === filter)),
    [filter],
  );

  return (
    <section id="ecosystem" className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="The ecosystem"
          title="Twelve rooms. One voice, many stages."
          body="Filter by what you want to do, then tap any community to see who it is for and what actually happens inside."
        />

        <Reveal delay={0.08}>
          <div
            className="mt-10 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter communities"
            data-effect="bead-filter"
          >
            {FILTERS.map((f) => {
              const isActive = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  aria-pressed={isActive}
                  className={`relative rounded-full px-5 py-2.5 font-bold transition-colors ${
                    isActive
                      ? "text-lime"
                      : "border border-ink/18 bg-cream text-ink/75 hover:border-violet hover:text-violet"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="eco-bead"
                      aria-hidden="true"
                      transition={
                        reduce
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 340, damping: 30, mass: 0.8 }
                      }
                      className="absolute inset-0 rounded-full bg-ink shadow-lg shadow-ink/25"
                    >
                      <span className="absolute left-4 top-1.5 h-2 w-8 rounded-full bg-paper/35 blur-[2px]" />
                    </motion.span>
                  ) : null}
                  <span className="relative z-10">
                    {f}
                    <span className="ml-2 text-sm opacity-60">
                      {f === "All" ? ECOSYSTEM.length : ECOSYSTEM.filter((i) => i.category === f).length}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1.5fr_1fr]">
          <motion.ul layout className="grid gap-4 sm:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {visible.map((item) => {
                const isActive = selected.name === item.name;
                return (
                  <motion.li
                    key={item.name}
                    layout
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <button
                      type="button"
                      onClick={() => setSelected(item)}
                      aria-pressed={isActive}
                      className={`h-full w-full rounded-3xl border-2 p-6 text-left transition duration-200 hover:shadow-xl hover:shadow-ink/10 ${
                        isActive
                          ? "border-violet bg-violet/6 shadow-lg shadow-violet/10"
                          : "border-ink/10 bg-cream hover:border-ink/30"
                      }`}
                    >
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
                          isActive ? "bg-violet text-paper" : "bg-ink/8 text-ink/65"
                        }`}
                      >
                        {item.category}
                      </span>
                      <span className="display mt-4 block text-xl font-bold leading-snug">
                        {item.name}
                      </span>
                      <span className="mt-1.5 block leading-relaxed text-ink/65">{item.tagline}</span>
                    </button>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </motion.ul>

          <div className="on-dark sticky top-24 min-h-[22rem] rounded-[2rem] bg-ink p-7 text-paper sm:p-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-lime">
                  {selected.category}
                </p>
                <h3 className="display mt-3 text-3xl font-bold leading-tight">{selected.name}</h3>
                <p className="mt-4 leading-relaxed text-paper/80">{selected.detail}</p>
                <p className="mt-6 rounded-2xl bg-paper/8 px-4 py-3 text-sm ring-1 ring-paper/12">
                  <span className="font-bold text-lime">Best for:</span> {selected.who}
                </p>
                <a
                  href={selected.name.includes("Booth") ? "#booth" : "#join"}
                  className="mt-7 inline-block rounded-full bg-lime px-6 py-3 font-bold text-ink transition hover:bg-paper"
                >
                  {selected.name.includes("Booth") ? "Play it now →" : "Join this room →"}
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
