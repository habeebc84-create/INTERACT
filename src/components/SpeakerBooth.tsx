"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  BOOTH_CATEGORIES,
  BOOTH_TOPICS,
  analyseSpeech,
  pickTopic,
  type BoothCategory,
  type SpeechAnalysis,
} from "@/lib/booth";
import Reveal, { SectionHeading } from "./Reveal";

type Phase = "idle" | "speaking" | "done";

interface RecognitionLike {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  onresult: ((event: SpeechResultEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
}
interface SpeechResultEventLike {
  resultIndex: number;
  results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }>;
}

function getRecognitionCtor(): (new () => RecognitionLike) | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as Record<string, unknown>;
  const ctor = (w.SpeechRecognition ?? w.webkitSpeechRecognition) as
    | (new () => RecognitionLike)
    | undefined;
  return ctor ?? null;
}

const DURATION = 30;

export default function SpeakerBooth() {
  const reduce = useReducedMotion();
  const [category, setCategory] = useState<BoothCategory>("jam");
  const [topic, setTopic] = useState<string>(BOOTH_TOPICS.jam[4]);
  const [phase, setPhase] = useState<Phase>("idle");
  const [timeLeft, setTimeLeft] = useState(DURATION);
  const [transcript, setTranscript] = useState("");
  const [manualText, setManualText] = useState("");
  const [analysis, setAnalysis] = useState<SpeechAnalysis | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [useMic, setUseMic] = useState(true);
  const [notice, setNotice] = useState<string | null>(null);
  const [speechSupported, setSpeechSupported] = useState<boolean | null>(null);
  const [recording, setRecording] = useState(false);

  const streamRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const recognitionRef = useRef<RecognitionLike | null>(null);
  const timerRef = useRef<number | null>(null);
  const startRef = useRef(0);
  const finalTranscriptRef = useRef("");
  const phaseRef = useRef<Phase>("idle");
  phaseRef.current = phase;

  useEffect(() => {
    setSpeechSupported(getRecognitionCtor() !== null);
    setTopic(pickTopic("jam"));
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      streamRef.current?.getTracks().forEach((t) => t.stop());
      try {
        recognitionRef.current?.stop();
      } catch {
        /* already stopped */
      }
    };
  }, []);

  const stopCapture = useCallback(() => {
    if (recorderRef.current && recorderRef.current.state !== "inactive") {
      recorderRef.current.stop();
    }
    try {
      recognitionRef.current?.stop();
    } catch {
      /* already stopped */
    }
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setRecording(false);
  }, []);

  const finish = useCallback(() => {
    if (phaseRef.current !== "speaking") return;
    if (timerRef.current) window.clearInterval(timerRef.current);
    const elapsed = Math.min(DURATION, Math.max(1, (Date.now() - startRef.current) / 1000));
    stopCapture();
    setPhase("done");
    setTimeLeft(0);
    const spoken = finalTranscriptRef.current.trim();
    setAnalysis(analyseSpeech(spoken, elapsed));
    if (!spoken) {
      setNotice(
        "No transcript was captured, so there is no score yet — type what you said below and score the typed version instead. We never invent a score.",
      );
    }
  }, [stopCapture]);

  const startCapture = useCallback(async () => {
    if (!useMic) {
      setNotice("Microphone off — timer-only mode. Type what you said afterwards to get a scorecard.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (phaseRef.current !== "speaking") {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      streamRef.current = stream;
      chunksRef.current = [];
      const recorder = new MediaRecorder(stream);
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        if (chunksRef.current.length) {
          const blob = new Blob(chunksRef.current, { type: recorder.mimeType || "audio/webm" });
          setAudioUrl((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return URL.createObjectURL(blob);
          });
        }
      };
      recorderRef.current = recorder;
      recorder.start();
      setRecording(true);

      const Ctor = getRecognitionCtor();
      if (Ctor) {
        const recognition = new Ctor();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = "en-IN";
        recognition.onresult = (event) => {
          let interim = "";
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const result = event.results[i];
            if (result.isFinal) finalTranscriptRef.current += result[0].transcript + " ";
            else interim += result[0].transcript;
          }
          setTranscript((finalTranscriptRef.current + interim).trim());
        };
        recognition.onerror = () => {
          /* transcript is best-effort; recording still works */
        };
        recognitionRef.current = recognition;
        try {
          recognition.start();
        } catch {
          /* already running */
        }
      } else {
        setNotice(
          "Recording works, but live transcription is not supported in this browser. Type what you said afterwards to get a scorecard.",
        );
      }
    } catch {
      setNotice(
        "Microphone permission was denied or unavailable — no problem. The timer still runs; type what you said afterwards to score it.",
      );
    }
  }, [useMic]);

  const start = () => {
    finalTranscriptRef.current = "";
    setTranscript("");
    setManualText("");
    setAnalysis(null);
    setNotice(null);
    setAudioUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
    setPhase("speaking");
    phaseRef.current = "speaking";
    setTimeLeft(DURATION);
    startRef.current = Date.now();
    void startCapture();
    timerRef.current = window.setInterval(() => {
      const elapsed = (Date.now() - startRef.current) / 1000;
      const left = Math.max(0, DURATION - elapsed);
      setTimeLeft(left);
      if (left <= 0) finish();
    }, 100);
  };

  const shuffle = (nextCategory?: BoothCategory) => {
    const cat = nextCategory ?? category;
    if (nextCategory) setCategory(nextCategory);
    setTopic((prev) => pickTopic(cat, prev));
    if (phase === "done") {
      setPhase("idle");
      setAnalysis(null);
      setTimeLeft(DURATION);
    }
  };

  const scoreManual = () => {
    setAnalysis(analyseSpeech(manualText, DURATION));
    setNotice(null);
  };

  const progress = phase === "speaking" ? timeLeft / DURATION : phase === "done" ? 0 : 1;
  const activeHint = BOOTH_CATEGORIES.find((c) => c.id === category)?.hint;

  return (
    <section id="booth" className="relative overflow-hidden bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="The centrepiece · Try it now"
          title="30-Second Speaker Booth"
          body="InteractUp's signature impromptu challenge, rebuilt as a real tool. Pick a format, take a topic, speak for 30 seconds — get an honest scorecard on pace, fillers and completion."
        />

        <Reveal delay={0.1} className="mt-12">
          <div className="overflow-hidden rounded-[2rem] bg-ink text-paper shadow-2xl shadow-ink/30">
            <div className="grid lg:grid-cols-[1.25fr_1fr]">
              {/* Left: stage */}
              <div className="on-dark relative p-6 sm:p-10">
                <div className="flex flex-wrap gap-2" role="group" aria-label="Booth format">
                  {BOOTH_CATEGORIES.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      disabled={phase === "speaking"}
                      onClick={() => shuffle(c.id)}
                      aria-pressed={category === c.id}
                      className={`rounded-full px-4 py-2 text-sm font-bold transition disabled:opacity-50 ${
                        category === c.id
                          ? "bg-lime text-ink"
                          : "bg-paper/10 text-paper/80 hover:bg-paper/20 hover:text-paper"
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
                <p className="mt-3 text-sm text-paper/60">{activeHint}</p>

                <div className="relative mt-8 min-h-36 overflow-hidden rounded-3xl" data-effect="topic-wash">
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-violet-bright">
                    Your topic
                  </p>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={topic}
                      initial={reduce ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="relative"
                    >
                      {!reduce ? (
                        <motion.span
                          aria-hidden="true"
                          initial={{ x: "-115%" }}
                          animate={{ x: "115%" }}
                          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                          className="wash-sweep pointer-events-none absolute inset-y-0 left-0 z-10 w-full"
                        />
                      ) : null}
                      <motion.p
                        initial={reduce ? false : { opacity: 0, y: 16, clipPath: "inset(0 100% 0 0)" }}
                        animate={{ opacity: 1, y: 0, clipPath: "inset(0 0% 0 0)" }}
                        transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                        className="display mt-3 text-3xl font-bold leading-tight sm:text-4xl"
                      >
                        “{topic}”
                      </motion.p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <div
                    className="relative grid h-24 w-24 shrink-0 place-items-center rounded-full"
                    role="timer"
                    aria-label={`${Math.ceil(timeLeft)} seconds remaining`}
                  >
                    <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90" aria-hidden="true">
                      <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(247,243,234,0.15)" strokeWidth="8" />
                      <circle
                        cx="50"
                        cy="50"
                        r="44"
                        fill="none"
                        stroke={timeLeft <= 5 && phase === "speaking" ? "#f87171" : "#c8f542"}
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={2 * Math.PI * 44}
                        strokeDashoffset={2 * Math.PI * 44 * (1 - progress)}
                        style={{ transition: "stroke-dashoffset 120ms linear" }}
                      />
                    </svg>
                    <span className="display text-3xl font-bold tabular-nums">
                      {Math.ceil(timeLeft)}
                      <span className="text-sm text-paper/60">s</span>
                    </span>
                  </div>

                  <div className="flex flex-col gap-3">
                    {phase !== "speaking" ? (
                      <button
                        type="button"
                        onClick={start}
                        className="rounded-full bg-lime px-8 py-4 text-lg font-bold text-ink transition hover:bg-paper"
                      >
                        {phase === "done" ? "Go again" : "Start speaking"}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={finish}
                        className="rounded-full bg-red-400 px-8 py-4 text-lg font-bold text-ink transition hover:bg-red-300"
                      >
                        Finish early
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={phase === "speaking"}
                      onClick={() => shuffle()}
                      className="rounded-full border border-paper/30 px-6 py-2.5 font-bold text-paper/90 transition hover:border-lime hover:text-lime disabled:opacity-50"
                    >
                      ↻ New topic
                    </button>
                  </div>

                  <label className="flex cursor-pointer items-center gap-2.5 text-sm text-paper/80">
                    <input
                      type="checkbox"
                      checked={useMic}
                      disabled={phase === "speaking"}
                      onChange={(e) => setUseMic(e.target.checked)}
                      className="h-5 w-5 accent-[#c8f542]"
                    />
                    Use microphone (record + transcribe)
                  </label>
                </div>

                {recording ? (
                  <p className="mt-5 flex items-center gap-2 font-bold text-red-300" aria-live="polite">
                    <span className="h-3 w-3 animate-pulse rounded-full bg-red-400" aria-hidden="true" />
                    Recording… speak now.
                  </p>
                ) : null}
                {speechSupported === false && useMic ? (
                  <p className="mt-5 text-sm text-paper/60">
                    Note: this browser does not support live transcription. Recording and the
                    typed scorecard still work fully.
                  </p>
                ) : null}
                {notice ? (
                  <p className="mt-5 rounded-2xl bg-paper/10 px-4 py-3 text-sm leading-relaxed text-paper/85" role="status">
                    {notice}
                  </p>
                ) : null}

                {transcript ? (
                  <div className="mt-6 rounded-2xl bg-paper/8 p-4 ring-1 ring-paper/12">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-paper/50">
                      Live transcript
                    </p>
                    <p className="mt-2 leading-relaxed text-paper/90">{transcript}</p>
                  </div>
                ) : null}

                {audioUrl ? (
                  <div className="mt-6">
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-paper/50">
                      Hear yourself back
                    </p>
                    <audio controls src={audioUrl} className="w-full" />
                  </div>
                ) : null}
              </div>

              {/* Right: scorecard */}
              <div className="border-t border-paper/12 bg-ink-2 p-6 sm:p-10 lg:border-l lg:border-t-0">
                <h3 className="display text-xl font-bold">Your scorecard</h3>
                {phase !== "done" || !analysis ? (
                  <div className="mt-6 space-y-4 text-paper/65">
                    <p className="leading-relaxed">
                      Finish a round and this panel scores what you actually said — pace in
                      words per minute, filler words, and how fully you used the 30 seconds.
                    </p>
                    <ul className="space-y-2.5 text-sm">
                      <li className="flex gap-2.5"><span className="text-lime" aria-hidden="true">✦</span> Ideal pace: 110–160 words per minute</li>
                      <li className="flex gap-2.5"><span className="text-lime" aria-hidden="true">✦</span> Fillers tracked: um, uh, like, you know…</li>
                      <li className="flex gap-2.5"><span className="text-lime" aria-hidden="true">✦</span> Too little speech? No score — never a fake one</li>
                    </ul>
                    <p className="rounded-2xl bg-paper/8 px-4 py-3 text-sm ring-1 ring-paper/12">
                      Privacy: audio and transcripts stay in your browser. Nothing is uploaded.
                    </p>
                  </div>
                ) : (
                  <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
                    {analysis.score !== null ? (
                      <div className="mt-5 flex items-end gap-3">
                        <span className="display text-7xl font-bold leading-none text-lime">
                          {analysis.score}
                        </span>
                        <span className="pb-1.5 font-bold text-paper/60">/ 100</span>
                      </div>
                    ) : (
                      <p className="display mt-5 text-2xl font-bold text-paper">No score yet</p>
                    )}
                    <p className="mt-3 leading-relaxed text-paper/85">{analysis.verdict}</p>

                    <dl className="mt-6 grid grid-cols-3 gap-3 text-center">
                      {[
                        { k: "Words", v: String(analysis.words) },
                        { k: "Pace", v: analysis.words ? `${analysis.wordsPerMinute} wpm` : "—" },
                        { k: "Fillers", v: String(analysis.fillerCount) },
                      ].map((item) => (
                        <div key={item.k} className="rounded-2xl bg-paper/8 px-2 py-3.5 ring-1 ring-paper/12">
                          <dd className="display text-xl font-bold">{item.v}</dd>
                          <dt className="mt-0.5 text-xs uppercase tracking-wider text-paper/55">{item.k}</dt>
                        </div>
                      ))}
                    </dl>

                    <ul className="mt-6 space-y-2.5 text-sm leading-relaxed text-paper/80">
                      {analysis.tips.map((tip) => (
                        <li key={tip} className="flex gap-2.5">
                          <span className="mt-0.5 text-lime" aria-hidden="true">→</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}

                {phase === "done" ? (
                  <div className="mt-8 border-t border-paper/12 pt-6">
                    <label htmlFor="manual-text" className="font-bold">
                      Typed mode
                    </label>
                    <p className="mt-1 text-sm text-paper/60">
                      Type (or paste) what you said and score that version instead.
                    </p>
                    <textarea
                      id="manual-text"
                      value={manualText}
                      onChange={(e) => setManualText(e.target.value)}
                      rows={4}
                      placeholder="Good evening everyone, today I want to talk about…"
                      className="mt-3 w-full rounded-2xl bg-paper/10 px-4 py-3 text-paper placeholder:text-paper/40 ring-1 ring-paper/20 focus:outline-none focus:ring-2 focus:ring-lime"
                    />
                    <button
                      type="button"
                      onClick={scoreManual}
                      disabled={manualText.trim().length === 0}
                      className="mt-3 rounded-full bg-paper px-6 py-3 font-bold text-ink transition hover:bg-lime disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Score my typed version
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
