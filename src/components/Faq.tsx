"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FAQS } from "@/lib/data";
import Reveal, { SectionHeading } from "./Reveal";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Questions"
          title="Asked in every first circle"
          body="Straight answers, reworded from what InteractUp publishes about itself."
        />
        <div className="mt-11 space-y-3.5">
          {FAQS.map((faq, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={faq.q} delay={i * 0.05}>
                <div className={`overflow-hidden rounded-3xl border-2 transition ${isOpen ? "border-violet bg-paper" : "border-ink/10 bg-paper"}`}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span className="display text-lg font-bold sm:text-xl">{faq.q}</span>
                      <span
                        className={`grid h-9 w-9 shrink-0 place-items-center rounded-full font-bold transition ${
                          isOpen ? "rotate-45 bg-violet text-paper" : "bg-ink/8 text-ink"
                        }`}
                        aria-hidden="true"
                      >
                        +
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={`faq-panel-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="px-6 pb-6 leading-relaxed text-ink/72">{faq.a}</p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
