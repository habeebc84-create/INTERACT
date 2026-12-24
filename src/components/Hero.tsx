"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { STATS } from "@/lib/data";

function Waveform() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef(0.5);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const bars = Math.max(28, Math.floor(width / 22));
      const gap = width / bars;
      const mid = height / 2;
      for (let i = 0; i < bars; i++) {
        const x = i * gap + gap / 2;
        const p = i / bars;
        const mouseBoost = Math.exp(-Math.pow((p - mouseRef.current) * 4, 2)) * 0.9;
        const wave =
          Math.abs(Math.sin(p * 9 + time / 650)) * 0.55 +
          Math.abs(Math.sin(p * 23 - time / 420)) * 0.3 +
          mouseBoost;
        const h = Math.max(6, wave * height * 0.42);
        const lime = i % 5 === 2 || mouseBoost > 0.45;
        ctx.fillStyle = lime ? "rgba(200,245,66,0.95)" : "rgba(139,92,246,0.75)";
        const w = Math.max(3, gap * 0.42);
        ctx.beginPath();
        ctx.roundRect(x - w / 2, mid - h / 2, w, h, w / 2);
        ctx.fill();
      }
    };

    if (reduced) {
      draw(1200);
    } else {
      const loop = (t: number) => {
        draw(t);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="h-36 w-full sm:h-44"
      role="img"
      aria-label="Animated voice waveform — the sound of a community finding its voice"
    />
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 34 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id="top" className="on-dark grain relative overflow-hidden bg-ink text-paper">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[34rem] w-[54rem] -translate-x-1/2 rounded-full bg-violet/35 blur-[130px]"
      />
      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-32 sm:px-6 sm:pt-40">
        <motion.p {...rise(0)} className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-lime">
          <span className="inline-flex items-center gap-2 rounded-full border border-lime/40 px-3 py-1.5">
            <span className="h-2 w-2 rounded-full bg-lime" aria-hidden="true" />
            Free · Global · Pan-India
          </span>
          <span className="text-paper/60">Public speaking · Debate · Leadership</span>
        </motion.p>

        <motion.h1 {...rise(0.08)} className="display mt-7 max-w-5xl text-[2.9rem] font-bold leading-[0.98] sm:text-7xl lg:text-8xl">
          The stage
          <br />
          is <span className="text-lime">yours.</span>{" "}
          <span className="text-outline">Take it.</span>
        </motion.h1>

        <motion.p {...rise(0.16)} className="mt-7 max-w-2xl text-lg leading-relaxed text-paper/78 sm:text-xl">
          InteractUp is a free community where students, professionals and founders conquer
          stage fear, master impromptu speaking, execute live projects — and get heard by
          the people who can open doors.
        </motion.p>

        <motion.div {...rise(0.24)} className="mt-9 flex flex-wrap gap-3">
          <a
            href="#booth"
            className="pulse-ring rounded-full bg-lime px-7 py-3.5 font-bold text-ink transition hover:bg-paper"
          >
            Try the 30-Second Speaker Booth
          </a>
          <a
            href="#pathway"
            className="rounded-full border border-paper/35 px-7 py-3.5 font-bold text-paper transition hover:border-lime hover:text-lime"
          >
            Find your pathway
          </a>
          <a href="#join" className="rounded-full px-7 py-3.5 font-bold text-paper/85 underline decoration-lime decoration-2 underline-offset-8 transition hover:text-paper">
            Partner with us
          </a>
        </motion.div>

        <motion.div {...rise(0.32)} className="mt-12">
          <Waveform />
        </motion.div>

        <motion.dl
          {...rise(0.4)}
          className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-paper/12 ring-1 ring-paper/15 lg:grid-cols-4"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col bg-ink-2/90 px-6 py-5">
              <dt className="order-2 mt-1 block text-sm text-paper/65">{stat.label}</dt>
              <dd className="display order-1 text-3xl font-bold text-paper">{stat.value}</dd>
            </div>
          ))}
        </motion.dl>
        <p className="mt-3 text-xs text-paper/45">
          Community figures as reported by InteractUp on interactup.in.
        </p>
      </div>

      <div className="relative overflow-hidden border-t border-paper/12 py-4" aria-hidden="true">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap pr-10">
          {[0, 1].map((copy) => (
            <span key={copy} className="display flex gap-10 text-sm font-bold uppercase tracking-[0.3em] text-paper/55">
              {["Speak", "Debate", "Lead", "Build", "Connect", "Pitch", "Compete", "Grow"].map((word) => (
                <span key={word} className="flex items-center gap-10">
                  {word} <span className="text-lime">✦</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
