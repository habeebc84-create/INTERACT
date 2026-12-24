"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import Reveal, { SectionHeading } from "./Reveal";

type CommitteeId = "skill" | "corporate" | "startup";

const COMMITTEE_INFO: Record<
  CommitteeId,
  { name: string; verb: string; why: string; steps: string[] }
> = {
  skill: {
    name: "Skill Development Committee",
    verb: "Learn · Compete · Grow",
    why: "Your answers point to confidence and craft first. This committee runs the speaking leagues and fluency pathways that turn reps into results.",
    steps: [
      "Take three Speaker Booth reps this week and track your filler count.",
      "Join a Fluency & Weekend Session and speak in a small circle.",
      "Enter your first national speaking or debate competition.",
    ],
  },
  corporate: {
    name: "Corporate Committee",
    verb: "Connect · Collaborate · Grow",
    why: "You are here for doors: mentors, internships, industry rooms. This committee builds the bridges to CXOs, founders and partner organisations.",
    steps: [
      "Attend an InspireTalk and ask one question out loud.",
      "Join InteractUp Professionals or a domain Connect Circle.",
      "Apply for a live project or internship pathway through the committee.",
    ],
  },
  startup: {
    name: "Startup Committee",
    verb: "Innovate · Connect · Scale",
    why: "You think in ideas and ventures. This committee gives founders pitch arenas, co-founder matching and summit exposure.",
    steps: [
      "Pitch your idea in the booth's 60-Second Pitch format until it lands in 30.",
      "Join the Start-Up Group and get structured pitch feedback.",
      "Present at a pitch event and meet potential co-founders.",
    ],
  },
};

interface Option {
  label: string;
  scores: Partial<Record<CommitteeId, number>>;
}

const QUESTIONS: { id: string; question: string; options: Option[] }[] = [
  {
    id: "who",
    question: "Who are you, right now?",
    options: [
      { label: "A student finding my voice", scores: { skill: 2 } },
      { label: "A student chasing internships & exposure", scores: { corporate: 2 } },
      { label: "A builder with an idea (or three)", scores: { startup: 2 } },
      { label: "A working professional", scores: { corporate: 2, skill: 1 } },
    ],
  },
  {
    id: "goal",
    question: "What would success look like in 6 months?",
    options: [
      { label: "Speaking on stage without my hands shaking", scores: { skill: 3 } },
      { label: "A mentor, an internship, a real project on my CV", scores: { corporate: 3 } },
      { label: "A pitch that makes a room lean in", scores: { startup: 3 } },
      { label: "A network across colleges and cities", scores: { corporate: 2, skill: 1 } },
    ],
  },
  {
    id: "confidence",
    question: "Honestly — how is your speaking confidence today?",
    options: [
      { label: "Stage fear is real. Small steps, please.", scores: { skill: 2 } },
      { label: "Fine in class, nervous with strangers", scores: { skill: 1, corporate: 1 } },
      { label: "Confident — I want bigger rooms", scores: { corporate: 1, startup: 1 } },
      { label: "I present often; I want sharper feedback", scores: { startup: 1, skill: 1 } },
    ],
  },
  {
    id: "interest",
    question: "Pick the room you'd walk into first:",
    options: [
      { label: "A debate final with a live audience", scores: { skill: 3 } },
      { label: "A town hall with founders and CXOs", scores: { corporate: 3 } },
      { label: "A demo day of student startups", scores: { startup: 3 } },
      { label: "A theatre workshop on voice & presence", scores: { skill: 2 } },
    ],
  },
];

export default function PathwayFinder() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Option[]>([]);
  const [copied, setCopied] = useState(false);
  const done = step >= QUESTIONS.length;

  const result = useMemo<CommitteeId | null>(() => {
    if (!done) return null;
    const totals: Record<CommitteeId, number> = { skill: 0, corporate: 0, startup: 0 };
    for (const answer of answers) {
      for (const [key, value] of Object.entries(answer.scores)) {
        totals[key as CommitteeId] += value ?? 0;
      }
    }
    return (Object.entries(totals).sort((a, b) => b[1] - a[1])[0]?.[0] as CommitteeId) ?? "skill";
  }, [answers, done]);

  const choose = (option: Option) => {
    setAnswers((prev) => [...prev.slice(0, step), option]);
    setStep((s) => s + 1);
    setCopied(false);
  };

  const restart = () => {
    setStep(0);
    setAnswers([]);
    setCopied(false);
  };

  const copyResult = async () => {
    if (!result) return;
    const info = COMMITTEE_INFO[result];
    const text = `My InteractUp pathway: ${info.name} (${info.verb}). First steps: ${info.steps.join(" ")}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="pathway" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <SectionHeading
              eyebrow="60-second quiz"
              title="Find your pathway"
              body="Four honest questions. One committee that fits you, and your first three steps — no email required to see your result."
            />
            <Reveal delay={0.12}>
              <div className="mt-8 flex flex-wrap gap-2" aria-label="The three national committees">
                {Object.values(COMMITTEE_INFO).map((c) => (
                  <span
                    key={c.name}
                    className="rounded-full border border-ink/15 bg-paper px-4 py-2 text-sm font-bold"
                  >
                    {c.name.replace(" Committee", "")}
                    <span className="ml-2 font-medium text-ink/55">{c.verb}</span>
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <div className="rounded-[2rem] border border-ink/10 bg-paper p-6 shadow-xl shadow-ink/8 sm:p-9">
              {!done ? (
                <>
                  <div className="flex items-center justify-between text-sm font-bold text-ink/55">
                    <span>
                      Question {step + 1} of {QUESTIONS.length}
                    </span>
                    <span>{Math.round((step / QUESTIONS.length) * 100)}%</span>
                  </div>
                  <div
                    className="mt-2.5 h-2 overflow-hidden rounded-full bg-ink/10"
                    role="progressbar"
                    aria-valuenow={step}
                    aria-valuemin={0}
                    aria-valuemax={QUESTIONS.length}
                    aria-label="Quiz progress"
                  >
                    <div
                      className="h-full rounded-full bg-violet transition-all duration-500"
                      style={{ width: `${(step / QUESTIONS.length) * 100}%` }}
                    />
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={QUESTIONS[step].id}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -28 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <h3 className="display mt-7 text-2xl font-bold sm:text-3xl">
                        {QUESTIONS[step].question}
                      </h3>
                      <div className="mt-6 grid gap-3">
                        {QUESTIONS[step].options.map((option) => (
                          <button
                            key={option.label}
                            type="button"
                            onClick={() => choose(option)}
                            className="group rounded-2xl border-2 border-ink/12 bg-cream px-5 py-4 text-left font-semibold transition hover:border-violet hover:bg-violet/5"
                          >
                            {option.label}
                            <span className="float-right text-violet opacity-0 transition group-hover:opacity-100" aria-hidden="true">
                              →
                            </span>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {step > 0 ? (
                    <button
                      type="button"
                      onClick={() => setStep((s) => Math.max(0, s - 1))}
                      className="mt-6 font-bold text-violet underline underline-offset-4"
                    >
                      ← Back
                    </button>
                  ) : null}
                </>
              ) : result ? (
                <motion.div
                  data-effect="result-wash"
                  className="relative overflow-hidden rounded-3xl"
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                >
                  {!reduce ? (
                    <motion.span
                      aria-hidden="true"
                      initial={{ x: "-115%" }}
                      animate={{ x: "115%" }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                      className="wash-sweep pointer-events-none absolute inset-y-0 left-0 z-10 w-full"
                    />
                  ) : null}
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-violet">
                    Your pathway
                  </p>
                  <h3 className="display mt-3 text-3xl font-bold leading-tight sm:text-4xl">
                    {COMMITTEE_INFO[result].name}
                  </h3>
                  <p className="mt-1.5 font-bold text-lime-deep">{COMMITTEE_INFO[result].verb}</p>
                  <p className="mt-4 leading-relaxed text-ink/72">{COMMITTEE_INFO[result].why}</p>

                  <h4 className="mt-7 font-bold">Your first three steps</h4>
                  <ol className="mt-3 space-y-3">
                    {COMMITTEE_INFO[result].steps.map((s, i) => (
                      <motion.li
                        key={s}
                        initial={reduce ? false : { opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.34, delay: 0.12 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                        className="flex gap-3.5"
                      >
                        <span className="display grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink font-bold text-lime">
                          {i + 1}
                        </span>
                        <span className="pt-1 leading-relaxed text-ink/80">{s}</span>
                      </motion.li>
                    ))}
                  </ol>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href="#join"
                      className="rounded-full bg-ink px-6 py-3 font-bold text-paper transition hover:bg-violet"
                    >
                      Join this pathway — free
                    </a>
                    <button
                      type="button"
                      onClick={copyResult}
                      className="rounded-full border-2 border-ink/15 px-6 py-3 font-bold transition hover:border-violet hover:text-violet"
                    >
                      {copied ? "Copied ✓" : "Copy my result"}
                    </button>
                    <button
                      type="button"
                      onClick={restart}
                      className="rounded-full px-4 py-3 font-bold text-ink/60 underline underline-offset-4 hover:text-ink"
                    >
                      Retake
                    </button>
                  </div>
                </motion.div>
              ) : null}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
