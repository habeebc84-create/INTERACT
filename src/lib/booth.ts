export type BoothCategory = "jam" | "debate" | "story" | "pitch";

export const BOOTH_CATEGORIES: { id: BoothCategory; label: string; hint: string }[] = [
  { id: "jam", label: "Just A Minute", hint: "Speak on the topic without hesitation, repetition or deviation." },
  { id: "debate", label: "Debate", hint: "Take a clear side in the first sentence, then defend it." },
  { id: "story", label: "Storytelling", hint: "Open mid-scene. One character, one turning point, one ending line." },
  { id: "pitch", label: "60-Second Pitch", hint: "Problem, idea, who it helps, and the ask — in 30 seconds." },
];

export const BOOTH_TOPICS: Record<BoothCategory, string[]> = {
  jam: [
    "The sound a city makes at 5 AM",
    "Why pockets are the most underrated invention",
    "A colour that should not exist",
    "The last message you never sent",
    "What silence teaches that noise cannot",
    "If Mondays could talk",
    "The journey of a single rupee coin",
    "Why waiting rooms change people",
  ],
  debate: [
    "This house believes marks measure memory, not intelligence",
    "Social media has made us better communicators",
    "Every student should run a small business before graduating",
    "Failure should be a graded subject",
    "Cities should ban private cars from city centres",
    "AI tutors will replace human teachers",
    "Internships should always be paid, no exceptions",
    "Public speaking matters more than coding for a career",
  ],
  story: [
    "The train left, and that was the best thing that happened",
    "A stranger handed you a key and walked away",
    "The day the whole class went silent",
    "You found your name written somewhere it should not be",
    "The last shop on the street was about to close forever",
    "A phone call at 2 AM changed everything",
    "The trophy nobody wanted to win",
    "You had one minute to convince the guard to let you in",
  ],
  pitch: [
    "Pitch an app that kills stage fear in 30 days",
    "Pitch a campus service every hostel student would pay for",
    "Pitch a way to turn college clubs into startups",
    "Pitch a product for grandparents who hate smartphones",
    "Pitch a community that makes public speaking free for every student",
    "Pitch a tool that turns class notes into income",
    "Pitch a service that finds co-founders on campus",
    "Pitch an idea that makes your city cleaner in one year",
  ],
};

export function pickTopic(category: BoothCategory, exclude?: string): string {
  const pool = BOOTH_TOPICS[category].filter((t) => t !== exclude);
  return pool[Math.floor(Math.random() * pool.length)] ?? BOOTH_TOPICS[category][0];
}

const FILLERS = ["um", "uh", "erm", "hmm", "like", "actually", "basically", "literally"];

export interface SpeechAnalysis {
  words: number;
  fillerCount: number;
  fillerBreakdown: Record<string, number>;
  wordsPerMinute: number;
  score: number | null;
  verdict: string;
  tips: string[];
}

/**
 * Analyse a transcript honestly: if there are too few words to judge,
 * score is null instead of a fabricated number.
 */
export function analyseSpeech(transcript: string, secondsSpoken: number): SpeechAnalysis {
  const text = transcript.trim().toLowerCase();
  const tokens = text.length ? text.split(/\s+/).filter(Boolean) : [];
  const words = tokens.length;

  const fillerBreakdown: Record<string, number> = {};
  let fillerCount = 0;
  for (const filler of FILLERS) {
    const matches = text.match(new RegExp(`\\b${filler}\\b`, "g"));
    if (matches?.length) {
      fillerBreakdown[filler] = matches.length;
      fillerCount += matches.length;
    }
  }
  const youKnow = text.match(/\byou know\b/g);
  if (youKnow?.length) {
    fillerBreakdown["you know"] = youKnow.length;
    fillerCount += youKnow.length;
  }

  const minutes = Math.max(secondsSpoken, 1) / 60;
  const wordsPerMinute = words ? Math.round(words / minutes) : 0;

  if (words < 10) {
    return {
      words,
      fillerCount,
      fillerBreakdown,
      wordsPerMinute,
      score: null,
      verdict: "Not enough speech captured to score fairly.",
      tips: [
        "Aim for at least 40–60 words in 30 seconds — roughly 120 words per minute.",
        "If the microphone or transcript missed you, use the typed mode below and score that instead.",
      ],
    };
  }

  // Pace: ideal band 110–160 wpm.
  let paceScore: number;
  if (wordsPerMinute >= 110 && wordsPerMinute <= 160) paceScore = 40;
  else if (wordsPerMinute >= 90 && wordsPerMinute <= 185) paceScore = 30;
  else if (wordsPerMinute >= 70 && wordsPerMinute <= 210) paceScore = 18;
  else paceScore = 8;

  // Fillers: ratio of fillers to words.
  const fillerRatio = fillerCount / words;
  const fillerScore = Math.max(0, Math.round(35 * (1 - Math.min(fillerRatio / 0.15, 1))));

  // Completion: how much of the 30 seconds was actually used with speech.
  const completionScore = Math.round(25 * Math.min(secondsSpoken / 30, 1));

  const score = Math.min(100, paceScore + fillerScore + completionScore);

  const verdict =
    score >= 85
      ? "Stage-ready. That pace and control would hold a room."
      : score >= 70
        ? "Strong round. Small polish and you are competition-ready."
        : score >= 50
          ? "A real start. Structure will lift this fast."
          : "Every speaker starts here. Reps beat talent — go again.";

  const tips: string[] = [];
  if (wordsPerMinute < 110)
    tips.push(`Pace was ${wordsPerMinute} wpm — a touch slow. Shorten pauses and commit to the next sentence.`);
  else if (wordsPerMinute > 160)
    tips.push(`Pace was ${wordsPerMinute} wpm — fast. Land key words, then pause; silence is emphasis.`);
  else tips.push(`Pace ${wordsPerMinute} wpm sits in the sweet spot for being understood.`);
  if (fillerCount > 0)
    tips.push(
      `${fillerCount} filler${fillerCount === 1 ? "" : "s"} spotted (${Object.entries(fillerBreakdown)
        .map(([k, v]) => `${k} ×${v}`)
        .join(", ")}). Replace each with a silent breath.`,
    );
  else tips.push("Zero fillers detected. That is genuinely hard — keep that discipline.");
  if (secondsSpoken < 25)
    tips.push("You stopped early. Plan a closing line so the last five seconds land instead of trailing off.");
  tips.push("Next rep: state your point in sentence one, give one example, end with a line worth remembering.");

  return { words, fillerCount, fillerBreakdown, wordsPerMinute, score, verdict, tips };
}
