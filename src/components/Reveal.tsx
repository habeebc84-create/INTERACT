"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export default function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 34, scale: 0.985, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  dark?: boolean;
}) {
  return (
    <Reveal>
      <p
        className={`text-xs font-bold uppercase tracking-[0.25em] ${
          dark ? "text-lime" : "text-violet"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`display mt-3 max-w-3xl text-4xl font-bold leading-[1.05] sm:text-5xl ${
          dark ? "text-paper" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {body ? (
        <p className={`mt-4 max-w-2xl text-lg leading-relaxed ${dark ? "text-paper/75" : "text-ink/70"}`}>
          {body}
        </p>
      ) : null}
    </Reveal>
  );
}
