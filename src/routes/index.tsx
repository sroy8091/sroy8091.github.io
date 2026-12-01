import { HumanCaptcha } from "@/components/portfolio/HumanCaptcha";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import prof from "@/assets/profile-medium.png.asset.json";
import wordwick from "@/assets/wordwick.png.asset.json";
import darwin from "@/assets/darwin.png.asset.json";
import jutsu from "@/assets/jutsu.png.asset.json";
import shortener from "@/assets/shortener.png.asset.json";
import maryo from "@/assets/maryo.jpeg.asset.json";
import snip from "@/assets/snip.png.asset.json";
import syrus from "@/assets/syrus.png.asset.json";
import askChat from "@/assets/ask-sumit-chat.png.asset.json";
import { AgentLogs } from "@/components/portfolio/AgentLogs";
import { TypoTyper } from "@/components/portfolio/TypoTyper";
import { Reveal } from "@/components/portfolio/Reveal";
import { AskSumit } from "@/components/portfolio/AskSumit";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sumit Roy — Powered by agents. Steered by me." },
      {
        name: "description",
        content:
          "Sumit Roy, a human backend engineer at Booking.com who uses AI agents but makes the calls. Projects, blog and contact.",
      },
      { property: "og:title", content: "Sumit Roy — Powered by agents. Steered by me." },
      { property: "og:description", content: "A human developer in a world full of agent developers." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Project = {
  title: string;
  img: string;
  text: string;
  bullets: string[];
  note: string;
  live?: { label: string; href: string };
  video?: string;
  repo: string;
  chat?: boolean;
};

const projects: Project[] = [
  {
    title: "This Portfolio",
    img: askChat.url,
    note: "agents drafted. I shipped.",
    text: "The site you're on a with a chatbot that answers from the visitor's own device.",
    bullets: [
      "Ask about me chat: no servers, no API keys, no model downloads",
      "Uses Chrome's built-in AI when it's already on the device, otherwise instant prepared answers",
      "5 questions per visitor, then it politely points at email",
      "Human-verification captcha, typo animations and an agent-log background",
      "Built with React 19, TanStack Start, Vite, Tailwind CSS, TypeScript",
    ],
    live: { label: "Live site", href: "https://sroy8091.github.io/" },
    chat: true,
    repo: "https://github.com/sroy8091/sroy8091.github.io",
  },
  {
    title: "Wordwick",
    img: wordwick.url,
    note: "Because words stick.",
    text: "A word-guessing hangman game for Android with streaks, XP, and power-ups.",
    bullets: [
      "Classic hangman gameplay across multiple word categories",
      "Streaks, levels, XP, and daily best tracking",
      "Power-ups: Reveal, 50/50, Life, Freeze",
      "Built for Android",
    ],
    live: { label: "Play Store", href: "https://play.google.com/store/apps/details?id=com.wordwick.game" },
    repo: "https://github.com/sroy8091/word-hangman",
  },
  {
    title: "Darwin: High-Level Design Diagram Builder",
    img: darwin.url,
    note: "Natural selection for better diagrams.",
    text: "An interactive web application for creating High-Level Design (HLD) diagrams.",
    bullets: [
      "Drag & Drop Canvas for system components",
      "Smart connectors, undo/redo, multi-select",
      "Export/import diagrams as image or JSON",
      "Responsive UI for desktop and mobile",
      "Built with React 19, Vite, Tailwind CSS, TypeScript",
    ],
    live: { label: "Live Demo", href: "https://darwin-topaz.vercel.app" },
    repo: "https://github.com/sroy8091/darwin",
  },
  {
    title: "Jutsu: Anime Character Generator",
    img: jutsu.url,
    note: "Your repos, but make it anime.",
    text: "A web app that generates anime characters based on GitHub repositories using Gemini AI. Enter a github username and get a anime character based on your github repos.",
    bullets: [
      "Generates fun analysis of github users based on their repos",
      "Uses Gemini AI for summary and mapping anime characters to github users",
      "Built with React, TypeScript, Vercel",
      "Clean, responsive UI",
    ],
    live: { label: "Live Demo", href: "https://github-repo-justsu.vercel.app" },
    repo: "https://github.com/sroy8091/github-repo-justsu",
  },
  {
    title: "Chort",
    img: shortener.url,
    note: "Small links. Big stories.",
    text: "URL shortener service",
    bullets: [
      "No login signup or payment required",
      "Shorten your links and share them",
      "Built with python, django, mysql, bootstrap, css, html",
    ],
    live: { label: "Live Demo", href: "https://urlshortener-two-blue.vercel.app/" },
    repo: "https://github.com/sroy8091/urlshortener",
  },
  {
    title: "Maryo",
    img: maryo.url,
    note: "Same vibes. New pixels.",
    text: "Final boss of Maryo. Try to beat him.",
    bullets: [
      "A game with dragon, do I need to say more?",
      "Gravity to pull you down",
      "Fireballs to avoid",
      "And a surprise after you spend 20 secs in the game",
      "Built with Pygame and some love for mario",
    ],
    video: "6zIp3jSnFd0",
    repo: "https://github.com/sroy8091/Maryo",
  },
  {
    title: "Snipcode",
    img: snip.url,
    note: "Ctrl+C, but with feelings.",
    text: "Code saving and sharing",
    bullets: [
      "User login and signup",
      "Save code snippets privately or publicly",
      "Search the code snippets available publicly",
      "User profile page with favorite languages and snippets",
      "Built with express, node.js, postgres, bootstrap, css, html",
    ],
    video: "hWaWZ3cPk8o",
    repo: "https://github.com/sroy8091/snipcode",
  },
  {
    title: "Chatbot",
    img: syrus.url,
    note: "Built an agent before it was cool.",
    text: "Self Learning Chatbot",
    bullets: [
      "A chatbot that can reply with voice, built when chatbots were alien",
      "It can learn from the user and reply accordingly",
      "Built with python, nltk, pyttsx3",
    ],
    video: "tLhd5MQm--c",
    repo: "https://github.com/sroy8091/Syrus",
  },
];

const socials = [
  { label: "LinkedIn", icon: "fa-brands fa-linkedin", href: "https://in.linkedin.com/in/sumit-roy-15a287aa" },
  { label: "GitHub", icon: "fa-brands fa-github", href: "https://github.com/sroy8091" },
  { label: "Blog", icon: "fa-solid fa-file-lines", href: "https://dev.to/sroy8091" },
];

const nav = [
  { id: "home", label: "01. home" },
  { id: "about", label: "02. about" },
  { id: "portfolio", label: "03. projects" },
  { id: "contact", label: "04. contact" },
];

const hiddenNotes = [
  { t: "psst. a human wrote this.", x: "12%", y: "22%" },
  { t: "agents draft. I decide.", x: "68%", y: "18%" },
  { t: "typos are a feature", x: "8%", y: "72%" },
  { t: "coffee > tokens", x: "78%", y: "70%" },
  { t: "ctrl+z is my co-pilot", x: "40%", y: "88%" },
];

const paperBtn =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-paper px-5 py-2.5 font-mono text-sm text-ink transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-signal focus-visible:outline-2 focus-visible:outline-signal";

function SectionHead({ n, title, aside }: { n: string; title: string; aside: string }) {
  return (
    <div className="mb-10 flex flex-wrap items-baseline justify-between gap-2 border-t border-noise/30 pt-6 font-mono text-sm uppercase tracking-wider">
      <h2 className="text-signal">
        <span className="text-noise">{n}.</span> {title}
      </h2>
      <span className="normal-case text-noise">{aside}</span>
    </div>
  );
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [video, setVideo] = useState<{ id: string; title: string } | null>(null);
  const [won, setWon] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  // Video modal: close on Escape
  useEffect(() => {
    if (!video) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setVideo(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [video]);

  // One rAF-throttled handler for spotlight + scroll fade (CSS vars only)
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    let frame = 0,
      mx = -999,
      my = -999;
    const apply = () => {
      frame = 0;
      const p = Math.min(1, Math.max(0, window.scrollY / window.innerHeight));
      hero.style.setProperty("--p", p.toFixed(3));
      hero.style.setProperty("--mx", `${mx}px`);
      hero.style.setProperty("--my", `${my}px`);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = hero.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
      queue();
    };
    window.addEventListener("scroll", queue, { passive: true });
    hero.addEventListener("pointermove", onMove);
    apply();
    return () => {
      window.removeEventListener("scroll", queue);
      hero.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Easter egg: type "human"
  useEffect(() => {
    let buf = "";
    let t: ReturnType<typeof setTimeout>;
    const onKey = (e: KeyboardEvent) => {
      if (e.key.length !== 1) return;
      buf = (buf + e.key.toLowerCase()).slice(-5);
      if (buf === "human") {
        setWon(true);
        clearTimeout(t);
        t = setTimeout(() => setWon(false), 4000);
      }
    };
    window.addEventListener("keydown", onKey);
    console.log("%cHey, fellow human 👋", "color:#f5b45a;font-size:16px;font-weight:bold");
    console.log(
      '%cThis site was built with agents and steered by Sumit. Try typing "human" on the page.',
      "color:#9bb39b",
    );
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(t);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background font-mono text-foreground">
      <nav className="fixed inset-x-0 top-0 z-40 border-b border-noise/20 bg-background/85 backdrop-blur-sm">
        <div className="flex h-14 items-center justify-between px-4 text-sm md:px-6">
          <a href="#home" className="text-signal">
            sumit@web:~$
          </a>
          <ul className="hidden gap-8 md:flex">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="text-muted-foreground transition-colors hover:text-signal">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <span className="hidden text-noise lg:inline">
            <span className="pulse-dot mr-2 inline-block h-2 w-2 rounded-full bg-success" />
            human.exe running…
          </span>
          <button
            className="rounded border border-noise/40 px-3 py-1 md:hidden"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <i className="fa-solid fa-bars" />
          </button>
        </div>
        {menuOpen && (
          <ul className="border-t border-noise/20 md:hidden">
            {nav.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-3 text-muted-foreground hover:text-signal"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </nav>

      <main>
        <section
          id="home"
          ref={heroRef}
          className="hero sticky top-0 z-0 flex h-screen min-h-[640px] items-center justify-center overflow-hidden pt-14 text-center"
        >
          <div className="hero-noise absolute inset-0">
            <AgentLogs frozen={won} />
          </div>
          <div className="hero-dim pointer-events-none absolute inset-0 z-20 bg-background" aria-hidden="true" />
          <div className="spotlight pointer-events-none absolute inset-0" aria-hidden="true">
            {hiddenNotes.map((n) => (
              <span key={n.t} className="absolute font-hand text-2xl text-signal" style={{ left: n.x, top: n.y }}>
                {n.t}
              </span>
            ))}
          </div>
          {won && (
            <div role="status" className="win-banner absolute inset-x-0 top-24 z-20 font-hand text-4xl text-signal">
              …ok fine, you win. human detected.
            </div>
          )}

          <div className="hero-content relative z-10 mx-auto w-full max-w-4xl px-4">
            <h1 className="title-tooltip relative mx-auto max-w-3xl" title="CAPTCHA passed ✔">
              <span className="sr-only">Sumit Roy</span>
              <svg viewBox="0 0 900 230" className="name-svg w-full" aria-hidden="true">
                <text x="50%" y="170" textAnchor="middle" className="name-draw">
                  Sumit Roy
                </text>
              </svg>
            </h1>
            <p className="mt-2 min-h-[2.5em] text-2xl text-foreground md:text-4xl">
              <TypoTyper />
            </p>
            <p className="mt-8 inline-block rounded-full border border-signal/70 px-5 py-2 text-sm text-signal shadow-signal md:text-base">
              Powered by agents. Steered by me.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className={paperBtn}>
                  <i className={s.icon} /> {s.label}
                </a>
              ))}
            </div>
          </div>
        </section>

        <div className="human-sheet relative z-10 bg-background">
          <section id="about" className="relative scroll-mt-14 px-4 py-24 md:px-6">
            <div className="mx-auto max-w-6xl">
              <SectionHead n="02" title="Human verification" aside="/prove you're human" />
              <div className="grid items-center gap-12 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
                <div className="min-w-0">
                  <HumanCaptcha />
                  <div className="space-y-6 text-left text-lg leading-relaxed text-muted-foreground [&_b]:font-normal [&_b]:text-signal">
                    <Reveal as="div">
                      <p>
                        I'm a Software Engineer at <b>Booking.com</b>. A backend <b>developer</b> who has worked with
                        Python/Django, Java/Spring, Javascript/Node.js and more. I use AI agents every day, but the
                        final commit is always mine. I also write technical blogs{" "}
                        <a
                          className="text-signal underline decoration-wavy underline-offset-4"
                          href="https://www.dev.to/sroy8091"
                          target="_blank"
                          rel="noreferrer"
                        >
                          here
                        </a>
                        .
                      </p>
                    </Reveal>
                    <Reveal as="div" delay={100}>
                      <p>
                        I'm a <b>Machine Learning</b> enthusiast and did the ML algorithms courses from Udacity, so I
                        know what's under the hood of the bots.
                      </p>
                    </Reveal>
                    <Reveal as="div" delay={200}>
                      <p>
                        Off the keyboard, you'll find me playing <b>cricket</b> and <b>badminton</b>. Same curiosity,{" "}
                        <span className="pen-strike-static">diffrent</span>
                        <span className="font-hand text-2xl text-signal"> different</span> arenas.
                      </p>
                    </Reveal>
                    <Reveal as="div" delay={300}>
                      <p className="text-foreground">Still human. Mostly. :)</p>
                    </Reveal>
                  </div>
                </div>
                <Reveal className="polaroid relative mx-auto w-64 rounded-sm bg-paper p-3 pb-14 shadow-paper md:w-72">
                  <img
                    src={prof.url}
                    alt="Sumit Roy"
                    loading="lazy"
                    width={288}
                    height={288}
                    className="aspect-square w-full object-cover"
                  />
                  <p className="absolute inset-x-0 bottom-3 text-center font-hand text-2xl text-ink">
                    more coffee, better code :)
                  </p>
                  <span className="absolute -right-24 top-6 hidden font-hand text-2xl text-signal md:block">
                    ← that's me
                  </span>
                </Reveal>
              </div>
            </div>
          </section>

          <section id="portfolio" className="scroll-mt-14 px-4 py-24 md:px-6">
            <div className="mx-auto max-w-6xl">
              <SectionHead n="03" title="Shipped by a human (agents helped)" aside="/real projects. actual hands." />
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {projects.map((p, i) => (
                  <Reveal
                    as="article"
                    key={p.title}
                    delay={(i % 3) * 120}
                    className="paper-card flex flex-col overflow-hidden rounded-xl bg-paper text-ink shadow-paper"
                  >
                    <div className="flex gap-1.5 px-4 py-2.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-pen/70" />
                      <span className="h-2.5 w-2.5 rounded-full bg-signal" />
                      <span className="h-2.5 w-2.5 rounded-full bg-success" />
                    </div>
                    <img
                      src={p.img}
                      alt={p.title}
                      loading="lazy"
                      width={400}
                      height={200}
                      className="mx-3 h-[190px] w-[calc(100%-1.5rem)] rounded-md border border-ink/25 object-cover"
                    />
                    <div className="flex flex-1 flex-col p-5 text-left">
                      <h3 className="mb-2 text-lg font-bold">{p.title}</h3>
                      <p className="mb-3 text-sm">{p.text}</p>
                      <ul className="mb-4 list-['›_'] pl-4 text-xs leading-relaxed text-ink/75">
                        {p.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                      <p className="mb-4 mt-auto -rotate-2 self-end font-hand text-2xl text-pen">{p.note}</p>
                      <div className="flex flex-wrap gap-2">
                        {p.live && (
                          <a href={p.live.href} target="_blank" rel="noreferrer" className="card-btn">
                            {p.live.label}
                          </a>
                        )}
                        {p.chat && (
                          <button
                            type="button"
                            onClick={() => window.dispatchEvent(new Event("ask-sumit:open"))}
                            className="card-btn"
                          >
                            Try the chatbot
                          </button>
                        )}
                        {p.video && (
                          <button
                            type="button"
                            onClick={() => setVideo({ id: p.video!, title: `${p.title} Demo Video` })}
                            className="card-btn"
                          >
                            Demo Video
                          </button>
                        )}
                        <a href={p.repo} target="_blank" rel="noreferrer" className="card-btn">
                          GitHub Repo
                        </a>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer id="contact" className="scroll-mt-14 px-4 pb-12 pt-12 md:px-6">
        <div className="mx-auto max-w-6xl">
          <SectionHead n="04" title="Talk to an actual human" aside="/no bots here" />
          <Reveal className="text-center">
            <p className="mb-8 text-lg">Let's build something cool. Or just talk coffee, cricket, or ideas.</p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="mailto:sroy8091@gmail.com"
                className="inline-flex items-center gap-2 text-foreground hover:text-signal"
              >
                <i className="fa-solid fa-envelope" /> sroy8091@gmail.com
              </a>
              <a
                href="https://ko-fi.com/A0A5WBC1"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-pen px-4 py-2 text-paper transition-transform hover:-translate-y-0.5"
              >
                <i className="fa-solid fa-mug-hot" /> Support Me on Ko-fi
              </a>
            </div>
            <p className="mt-12 text-sm text-noise">Powered by caffeine, not tokens. ☕ · Copyright © Sumit Roy</p>
          </Reveal>
        </div>
      </footer>

      <AskSumit />

      {video && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={video.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4"
          onClick={() => setVideo(null)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-xl border border-noise/30 bg-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-noise/30 px-4 py-3">
              <h5 className="text-lg">{video.title}</h5>
              <button aria-label="Close" onClick={() => setVideo(null)} className="text-2xl leading-none">
                ×
              </button>
            </div>
            <div className="aspect-video">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube.com/embed/${video.id}?autoplay=1`}
                title={video.title}
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
