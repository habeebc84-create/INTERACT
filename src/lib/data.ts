export const STATS = [
  { value: "6,000+", label: "community members" },
  { value: "45+", label: "campus chapters & reach" },
  { value: "100% free", label: "for students to join" },
  { value: "National", label: "competitions & case leagues" },
];

export type AudienceId = "students" | "colleges" | "partners" | "startups";

export const AUDIENCES: Record<
  AudienceId,
  { label: string; headline: string; body: string; points: string[]; cta: string; href: string }
> = {
  students: {
    label: "Students & young professionals",
    headline: "Beat stage fear. Build proof of work. Get seen.",
    body: "Weekly speaking practice, live industry projects, internships and freelancing pathways — inside a peer community that claps for the attempt, not just the result.",
    points: [
      "Fluency & weekend speaking sessions with structured feedback",
      "Live projects: field audits, market research, real client briefs",
      "CV building, interview preparation and LinkedIn personal branding",
      "National competitions where your voice becomes your portfolio",
    ],
    cta: "Find your pathway",
    href: "#pathway",
  },
  colleges: {
    label: "Colleges & institutions",
    headline: "A campus chapter that runs itself — with national backing.",
    body: "Launch an official InteractUp chapter, run campus competitions, and send cohorts to the University Immersion Program in New Delhi for experiential leadership training.",
    points: [
      "Verified campus visibility across a 45+ campus network",
      "Student-support R&D, curated internships and live projects",
      "Multi-day immersion programmes built for deans, IQAC & placement cells",
      "International delegation pathways for your best students",
    ],
    cta: "Launch a chapter",
    href: "#join",
  },
  partners: {
    label: "Companies, brands & partners",
    headline: "Meet early-career talent before the market does.",
    body: "Sponsor a national challenge, run a workshop with members, or scout speakers and builders who have already performed under pressure.",
    points: [
      "Brand presence across national competitions and summits",
      "Workshops, speaker sessions and campus activations",
      "A pipeline of articulate, project-tested young professionals",
      "Corporate Committee connects CXOs and founders with the community",
    ],
    cta: "Partner with us",
    href: "#join",
  },
  startups: {
    label: "Startups, builders & community",
    headline: "Pitch sharper. Find co-founders. Test in public.",
    body: "The Start-Up Group, Blueprint Syndicate and Connect Circles give founders a room to pitch, get honest feedback, and meet collaborators across disciplines.",
    points: [
      "Pitch practice with structured, kind-but-honest critique",
      "Co-founder and team matching across campuses",
      "Funding-readiness conversations and summit exposure",
      "A global testing ground through InteractUp International",
    ],
    cta: "Join the builders",
    href: "#join",
  },
};

export type EcoCategory = "Speak" | "Build" | "Connect" | "Lead" | "Impact";

export interface EcoItem {
  name: string;
  category: EcoCategory;
  tagline: string;
  detail: string;
  who: string;
}

export const ECOSYSTEM: EcoItem[] = [
  { name: "Fluency & Weekend Sessions", category: "Speak", tagline: "Weekly reps until speaking stops being scary", detail: "Structured weekend practice: impromptu topics, debates and feedback circles designed to turn stage fear into stage presence, one rep at a time.", who: "Students & beginners" },
  { name: "30-Second Speaker Booth", category: "Speak", tagline: "One topic. Thirty seconds. No hiding.", detail: "InteractUp's signature impromptu challenge — now playable right on this page with a live timer, recording and an honest scorecard.", who: "Everyone" },
  { name: "Theatre Group", category: "Speak", tagline: "Voice, body, presence", detail: "Performance training that builds expression, timing and confidence you can carry into interviews, pitches and classrooms.", who: "Performers & speakers" },
  { name: "Live Projects", category: "Build", tagline: "Real briefs, real deadlines", detail: "Field audits, market research and industry projects that turn community membership into portfolio-grade proof of work.", who: "Students & professionals" },
  { name: "Start-Up Group", category: "Build", tagline: "From idea to first pitch", detail: "Founder circles, pitch practice and startup support for students building ventures alongside their degrees.", who: "Founders & builders" },
  { name: "Blueprint Syndicate", category: "Build", tagline: "Strategy, dissected together", detail: "Case-style sessions where members break down business models, markets and decisions like a boardroom would.", who: "Analysts & strategists" },
  { name: "Connect Circles", category: "Connect", tagline: "Small rooms, strong networks", detail: "Curated small-group circles across disciplines — engineering, medicine, law, management, commerce, arts and sciences.", who: "All members" },
  { name: "InteractUp Professionals", category: "Connect", tagline: "Careers beyond the campus gate", detail: "Cross-industry networking meetups where working professionals and leaders share openings, referrals and hard-won lessons.", who: "Working professionals" },
  { name: "InspireTalk", category: "Lead", tagline: "Playbooks from people who did it", detail: "Exclusive sessions with industry leaders, VPs and founders sharing candid execution playbooks and career lessons.", who: "Aspiring leaders" },
  { name: "LinkedIn Personal Branding", category: "Lead", tagline: "Be findable for the right reasons", detail: "Practical guidance to build a credible public profile that recruiters and collaborators actually respond to.", who: "Students & professionals" },
  { name: "Mind Nutrients", category: "Impact", tagline: "Mental wellness, taken seriously", detail: "Sessions and circles focused on mindset, resilience and the inner game behind confident communication.", who: "All members" },
  { name: "InteractUp Social & International", category: "Impact", tagline: "Impact at home, dialogue abroad", detail: "Grassroots social drives in schools and communities, plus monthly international youth conferences uniting delegates across countries.", who: "Changemakers" },
];

export const COMMITTEES = [
  {
    name: "Skill Development Committee",
    verb: "Learn · Compete · Grow",
    body: "Runs monthly national competitions in communication, critical thinking and leadership — the engine room of InteractUp's speaking culture.",
    points: ["National speaking & debate leagues", "Competition design and judging", "Member skill pathways"],
  },
  {
    name: "Corporate Committee",
    verb: "Connect · Collaborate · Grow",
    body: "Builds bridges to CXOs, founders and industry leaders through podcasts, town halls, panel discussions and partnership programmes.",
    points: ["Industry partnerships", "Speaker & mentor network", "Internship and project pipelines"],
  },
  {
    name: "Startup Committee",
    verb: "Innovate · Connect · Scale",
    body: "Supports student founders with pitch arenas, co-founder matching and the confidence to present an idea like it matters — because it does.",
    points: ["Pitch events and demo days", "Founder community", "Summit and funding exposure"],
  },
];

export const FAQS = [
  {
    q: "Is InteractUp really free to join?",
    a: "Yes. InteractUp describes itself as a 100% free public speaking and leadership community for students. Community sessions, circles and competitions are built to remove the price barrier that keeps students off stages.",
  },
  {
    q: "Who can join — only engineering students?",
    a: "No. The community spans engineering, medical, law, management, commerce, arts and sciences, plus working professionals and founders. If you want to communicate better, there is a circle for you.",
  },
  {
    q: "I have stage fear. Will I be forced to perform?",
    a: "No one is thrown on stage. The pathway is gradual: listen in circles, take 30-second booth reps, join fluency sessions, and step up when you are ready — with peers who cheer the attempt.",
  },
  {
    q: "How does a college start an InteractUp chapter?",
    a: "Colleges partner with the national committees to launch an official chapter, run campus competitions, and access live projects, internships and immersion programmes. Use the chapter form on this page to start the conversation.",
  },
  {
    q: "What is the University Immersion Program?",
    a: "A multi-day experiential programme in New Delhi combining live market challenges, strategy games and structured behavioural observation — designed for deans, IQAC and placement cells. Cohorts of 20+ students, flexible 2–7 day formats.",
  },
  {
    q: "Can companies partner or sponsor challenges?",
    a: "Yes — brands sponsor national challenges, run workshops with members, and meet early-career talent. The Corporate Committee handles partnerships; the partner form on this page is the fastest route in.",
  },
];
