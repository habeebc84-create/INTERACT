"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { STATS } from "@/lib/data";

function Waveform() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef(0.5);
  const smoothRef = useRef(0.5);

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
      // Ease the pointer position so bars swell smoothly, never jump.
      smoothRef.current += (mouseRef.current - smoothRef.current) * 0.06;
      ctx.clearRect(0, 0, width, height);
      const bars = Math.max(28, Math.floor(width / 22));
      const gap = width / bars;
      const mid = height / 2;
      for (let i = 0; i < bars; i++) {
        const x = i * gap + gap / 2;
        const p = i / bars;
        const mouseBoost = Math.exp(-Math.pow((p - smoothRef.current) * 4, 2)) * 0.55;
        const wave =
          Math.abs(Math.sin(p * 9 + time / 900)) * 0.5 +
          Math.abs(Math.sin(p * 23 - time / 650)) * 0.25 +
          mouseBoost;
        const h = Math.max(6, wave * height * 0.42);
        const lime = i % 5 === 2 || mouseBoost > 0.45;
        ctx.fillStyle = lime ? "rgba(200,245,66,0.9)" : "rgba(139,92,246,0.62)";
        const w = Math.max(3, gap * 0.42);
        ctx.beginPath();
        ctx.roundRect(x - w / 2, mid - h / 2, w, h, w / 2);
        ctx.fill();
      }
    };

    let visible = true;
    if (reduced) {
      draw(1200);
    } else {
      const loop = (t: number) => {
        if (visible) draw(t);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 },
    );
    io.observe(canvas);

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="h-28 w-full sm:h-36"
      role="img"
      aria-label="Animated voice waveform — the sound of a community finding its voice"
    />
  );
}

/**
 * Pollen field: a capped dot grid behind the headline that glows and parts
 * under the pointer. Pauses off-screen; still frame for reduced motion.
 * Original implementation inspired by pointer-reactive particle references.
 */
function PollenField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -9999, y: -9999 };
    let raf = 0;
    let visible = true;
    let width = 0;
    let height = 0;
    type Dot = { x: number; y: number; r: number; phase: number };
    let dots: Dot[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width));
      canvas.height = Math.max(1, Math.floor(height));
      // Gap sized from area so the capped grid covers the full hero evenly
      // instead of bunching into the top rows on wide screens.
      const gap = Math.max(36, Math.sqrt((width * height) / 380));
      dots = [];
      for (let y = gap / 2; y < height; y += gap) {
        for (let x = gap / 2; x < width; x += gap) {
          dots.push({ x, y, r: 1.2, phase: (x * 7 + y * 13) % 6.28 });
        }
      }
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      for (const dot of dots) {
        const dx = dot.x - pointer.x;
        const dy = dot.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        const near = Math.max(0, 1 - dist / 150);
        const drift = reduced ? 0 : Math.sin(time / 1400 + dot.phase) * 3;
        const push = near * near * 10;
        const px = dot.x + (dist > 0 ? (dx / dist) * push : 0);
        const py = dot.y + drift + (dist > 0 ? (dy / dist) * push : 0);
        ctx.beginPath();
        ctx.arc(px, py, dot.r + near * 1.6, 0, Math.PI * 2);
        ctx.fillStyle =
          near > 0.25
            ? `rgba(200,245,66,${0.18 + near * 0.45})`
            : "rgba(247,243,234,0.09)";
        ctx.fill();
      }
    };

    if (reduced) {
      draw(0);
    } else {
      const loop = (t: number) => {
        if (visible) draw(t);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 },
    );
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-effect="pollen-field"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id="top" className="on-dark grain relative overflow-hidden bg-ink text-paper">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[34rem] w-[54rem] -translate-x-1/2 rounded-full bg-violet/35 blur-[130px]"
      />
      <PollenField />
      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-32 sm:px-6 sm:pt-40">
        <motion.p {...rise(0)} className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-lime">
          <span className="inline-flex items-center gap-2 rounded-full border border-lime/40 px-3 py-1.5">
            <span className="h-2 w-2 rounded-full bg-lime" aria-hidden="true" />
            Free · Global · Pan-India
          </span>
          <span className="text-paper/60">Public speaking · Debate · Leadership</span>
        </motion.p>

        <motion.h1 {...rise(0.06)} className="display mt-7 max-w-5xl text-[2.9rem] font-bold leading-[0.98] sm:text-7xl lg:text-8xl">
          The stage
          <br />
          is <span className="text-lime">yours.</span>{" "}
          <span className="text-outline">Take it.</span>
        </motion.h1>

        <motion.p {...rise(0.12)} className="mt-7 max-w-2xl text-lg leading-relaxed text-paper/85 sm:text-xl">
          InteractUp is a free community where students, professionals and founders conquer
          stage fear, master impromptu speaking, execute live projects — and get heard by
          the people who can open doors.
        </motion.p>

        <motion.div {...rise(0.18)} className="mt-9 flex flex-wrap gap-3">
          <a
            href="#booth"
            data-effect="prism-cta"
            className="prism-btn rounded-full bg-lime px-7 py-3.5 font-bold text-ink hover:bg-paper"
          >
            <span className="relative z-10">Try the 30-Second Speaker Booth</span>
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

        <motion.div {...rise(0.24)} className="mt-10">
          <Waveform />
        </motion.div>

        <motion.dl
          {...rise(0.3)}
          className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-paper/12 ring-1 ring-paper/15 lg:grid-cols-4"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col bg-ink-2/90 px-6 py-5">
              <dt className="order-2 mt-1 block text-sm text-paper/65">{stat.label}</dt>
              <dd className="display order-1 text-3xl font-bold text-paper">{stat.value}</dd>
            </div>
          ))}
        </motion.dl>
        <p className="mt-3 text-xs text-paper/55">
          Community figures as reported by InteractUp on interactup.in.
        </p>
      </div>

      <div className="relative overflow-hidden border-t border-paper/12 py-4" aria-hidden="true">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap pr-10">
          {[0, 1].map((copy) => (
            <span key={copy} className="display flex gap-10 text-sm font-bold uppercase tracking-[0.3em] text-paper/65">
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
