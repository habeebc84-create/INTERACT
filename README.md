# InteractUp Nexus — The Stage Is Yours

An original, functional reimagining of [InteractUp](https://interactup.in/) — India's free
public speaking, debate and leadership community — built for the **InteractUp Nexus National
Hackathon, Round 1: Website Reimagination Challenge** (Unstop).

**Live site:** https://habeebc84-create.github.io/INTERACT/ (GitHub Pages, served from the
`gh-pages` branch; source on `main`, static export via `npm run build`)

The idea: most redesigns are brochures. This one is a product. Within 30 seconds of landing,
a visitor can take a real impromptu speaking challenge, get an honest scorecard, and be routed
to the committee that fits them — while colleges, companies and founders each get a door built
for them.

## Live features (all working, no mock buttons)

- **30-Second Speaker Booth** — the centrepiece. Four formats (Just A Minute, Debate,
  Storytelling, 60-Second Pitch), 32 impromptu topics, a 30-second countdown ring, optional
  microphone recording with playback (MediaRecorder), live transcription where the browser
  supports the Web Speech API, and a scorecard covering pace (words per minute), filler words
  (um, uh, like, you know…) and completion — with specific tips. Honest fallbacks: microphone
  denied or transcription unsupported → timer + typed mode. Too little speech captured → **no
  score is shown** rather than a fabricated one. Audio and transcripts never leave the browser.
- **Pathway Finder** — a 4-question quiz with real scoring logic that recommends one of the
  three National Committees (Skill Development / Corporate / Startup) plus the visitor's first
  three steps, with a copyable result.
- **Audience switcher** — tailored value propositions and CTAs for the four audiences the
  challenge names: students & young professionals, colleges & institutions, companies/brands/
  partners, and startups/community.
- **Ecosystem explorer** — InteractUp's 12 real communities and programmes (Fluency Sessions,
  Connect Circles, Live Projects, InspireTalk, Theatre Group, Blueprint Syndicate, Start-Up
  Group, Mind Nutrients, Professionals, Social & International, and more), filterable by
  Speak / Build / Connect / Lead / Impact, with a detail panel per community.
- **Committees, University Immersion (New Delhi), campus chapters, competitions** — the
  institutional story, with programme facts as published by InteractUp.
- **Join / Partner / Launch-a-chapter form** — one form, three intents, full validation with
  inline errors and loading/success states. **Honest demo behaviour:** there is no backend in
  this hackathon build, so enquiries are saved only in the visitor's browser and a pre-filled
  email is composed for them to send. The page says so plainly and never claims a submission
  was transmitted.
- **FAQ accordion**, animated voice-waveform hero (canvas, mouse-reactive), scroll reveals,
  marquee, sticky nav with mobile menu.
- **Motion layer (v2)** — original implementations inspired by animated-component references
  (see disclosure): a followspot beam that rolls to the active audience tab, a prism rim-light
  travelling around the hero CTA, frosted vellum committee cards that tilt toward the pointer
  and fan their detail rows, a liquid bead indicator sliding between ecosystem filters, a
  colour-wash sweep when the Booth topic changes and when the Pathway result reveals, and a
  pointer-reactive pollen dot-field behind the hero headline (capped, pauses off-screen).
  Every effect respects `prefers-reduced-motion` and keeps full keyboard operation.

## Design & accessibility

- Distinctive identity: deep ink, electric violet and stage-light lime on warm paper;
  Space Grotesk display type with Inter body text.
- WCAG-conscious: semantic landmarks, skip link, visible focus rings, labelled controls,
  `aria-pressed`/`aria-selected`/`aria-expanded` state, keyboard-operable tabs, quiz, filters
  and accordion, contrast-checked colour pairs, and full `prefers-reduced-motion` support
  (waveform renders a still frame, marquee and transitions stop).
- Fully responsive, mobile-first; verified at 390px with zero horizontal overflow.
- SEO: title/description/keywords, Open Graph and Twitter cards, semantic heading order,
  descriptive link text, favicon, `robots` metadata.
- Privacy/security: no backend, auth, database, payments or API keys; Booth audio and
  transcripts never leave the browser; microphone access is gated by the browser permission
  prompt on HTTPS. (Custom CSP/frame headers cannot be set on GitHub Pages static hosting.)

Community figures (6,000+ members, 45+ campuses) are labelled on-page as reported by
InteractUp on interactup.in.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router) + React 19 + TypeScript |
| Styling | Tailwind CSS 4 |
| Motion | Motion (Framer Motion successor) + canvas waveform |
| Speech | Web Speech API (`SpeechRecognition`, best-effort) + MediaRecorder |
| Tests | Node's built-in test runner for the scoring logic |
| Hosting | GitHub Pages static export (`output: 'export'`, basePath `/INTERACT`), built site on `gh-pages` branch |

No database, auth, payments or API keys are needed — the Booth and quiz run entirely
client-side, which is also the privacy story.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Verify:

```bash
npm test           # Speaker Booth scoring-logic tests
npm run typecheck  # TypeScript
npm run lint       # ESLint (Next.js config)
npm run build      # production static export -> out/ (assets under /INTERACT/)
```

Note: microphone recording and speech recognition require a secure context (HTTPS or
localhost) and browser permission; the Booth degrades gracefully without them.

## Project structure

```
src/
  app/            layout (metadata/fonts), page composition, global styles, favicon
  components/     Nav, Hero (waveform), SpeakerBooth, PathwayFinder, Audiences,
                  Ecosystem, Committees, JoinForm, Faq, Reveal
  lib/            booth.ts (topics + honest scoring logic), data.ts (site content)
tests/            booth.test.mjs — unit tests for the scoring logic
```

## Tools & AI disclosure

Built with **Muse (Meta AI)** assistance for research, design, code generation, testing and
documentation, directed by the team. Stack libraries: Next.js, React, Tailwind CSS and Motion
(all open-source; see `package.json` for exact versions). All copy, topics, scoring logic and
visual design in this repository are original work created for this challenge; factual details
about InteractUp (programmes, committees, community figures) come from interactup.in and the
official Unstop listing, and are credited as reported by InteractUp where figures are shown.
No competitor or template code/design was copied. Design reference credit: the v2 motion
layer took inspiration from the animated component gallery at
[Scrolltide](https://www.scrolltide.co/components) (followspot navigation, prism/glow-ring
buttons, vellum cards, bead/enamel tab indicators, wash reveals, pointer-reactive fields).
No Scrolltide source code, prompts or assets were used — each effect was implemented from
scratch in this codebase with Motion, CSS and canvas, adapted to InteractUp's stage theme.

## Submission checklist (Round 1)

- [x] Source code — this repository
- [x] Project documentation — this README
- [x] Tools & AI disclosure — above
- [x] Live deployed link — https://habeebc84-create.github.io/INTERACT/ (GitHub Pages)
- [x] Walkthrough video — 60-second captioned walkthrough with voiceover (Drive folder)
- [x] One `.docx` compiling all links + a Google Drive folder with the video, per the Round 1 rules

## Roadmap to production

Connect the enquiry form to a real backend/CRM with email notifications, add an events CMS for
competitions, member accounts with Booth score history and streaks, and chapter pages per
campus. The component structure and content model (`src/lib/data.ts`) are ready for that step.
