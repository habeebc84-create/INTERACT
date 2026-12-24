import Nav, { Logo } from "@/components/Nav";
import Hero from "@/components/Hero";
import SpeakerBooth from "@/components/SpeakerBooth";
import PathwayFinder from "@/components/PathwayFinder";
import Audiences from "@/components/Audiences";
import Ecosystem from "@/components/Ecosystem";
import Committees from "@/components/Committees";
import JoinForm from "@/components/JoinForm";
import Faq from "@/components/Faq";
import Reveal from "@/components/Reveal";

const FOOTER_COLS: { title: string; links: [string, string][] }[] = [
  {
    title: "Experience",
    links: [
      ["30-Second Speaker Booth", "#booth"],
      ["Find your pathway", "#pathway"],
      ["The ecosystem", "#ecosystem"],
      ["FAQ", "#faq"],
    ],
  },
  {
    title: "Community",
    links: [
      ["National committees", "#committees"],
      ["Who it's for", "#audiences"],
      ["Join free", "#join"],
      ["Launch a chapter", "#join"],
    ],
  },
  {
    title: "InteractUp",
    links: [
      ["Official website", "https://interactup.in/"],
      ["University Immersion", "https://interactup.in/immersion.html"],
      ["Partner with us", "#join"],
    ],
  },
];

export default function Home() {
  return (
    <>
      <a
        href="#booth"
        className="sr-only z-[60] rounded-full bg-lime px-5 py-3 font-bold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to the Speaker Booth
      </a>
      <Nav />
      <main>
        <Hero />
        <SpeakerBooth />
        <PathwayFinder />
        <Audiences />
        <Ecosystem />
        <Committees />
        <JoinForm />
        <Faq />

        <section className="on-dark grain relative overflow-hidden bg-ink py-20 text-center text-paper sm:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/35 blur-[120px]"
          />
          <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
            <Reveal>
              <h2 className="display text-4xl font-bold leading-tight sm:text-6xl">
                Your voice is the
                <br />
                <span className="text-lime">opportunity.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-paper/75">
                One 30-second rep today. One circle this week. One stage this year. That is
                how 6,000+ members started.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <a href="#booth" className="rounded-full bg-lime px-8 py-4 font-bold text-ink transition hover:bg-paper">
                  Take the booth challenge
                </a>
                <a href="#join" className="rounded-full border border-paper/35 px-8 py-4 font-bold transition hover:border-lime hover:text-lime">
                  Join free
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="on-dark bg-ink pb-10 pt-16 text-paper">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-12 border-t border-paper/12 pt-12 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
            <div>
              <Logo />
              <p className="mt-5 max-w-sm leading-relaxed text-paper/65">
                A free global public speaking, debate and leadership community — empowering
                young people through opportunities, leadership, innovation and collaboration.
              </p>
            </div>
            {FOOTER_COLS.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-paper/50">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map(([label, href]) => (
                    <li key={label}>
                      <a
                        href={href}
                        {...(href.startsWith("http")
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="font-medium text-paper/80 transition hover:text-lime"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
          <div className="mt-12 flex flex-col gap-3 border-t border-paper/12 pt-7 text-sm text-paper/50 sm:flex-row sm:items-center sm:justify-between">
            <p>
              InteractUp Nexus — an original hackathon concept built for the InteractUp Nexus
              National Hackathon (Round 1: Website Reimagination Challenge). Community figures
              as reported by InteractUp.
            </p>
            <p className="shrink-0">Reimagine · Build · Compete</p>
          </div>
        </div>
      </footer>
    </>
  );
}
