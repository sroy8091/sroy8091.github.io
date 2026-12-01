import { useEffect, useRef, useState } from "react";

/**
 * "Ask Sumit" chat that runs fully in the visitor's browser.
 * 1) Chrome's built-in model (Gemini Nano, window.LanguageModel) when available.
 * 2) Otherwise instant prepared answers. Nothing is downloaded by this site.
 * No API keys, no server. Capped at MAX_Q questions per browser.
 */
const MAX_Q = 5;
const KEY = "ask-sumit-count";

const PROFILE = `You are "Sumit's assistant" on Sumit Roy's portfolio. Answer ONLY about Sumit using the facts below, in 1-3 short, friendly, slightly witty sentences. If the answer is not in the facts, say you don't know and suggest emailing sroy8091@gmail.com. Never invent facts.
Facts:
- Name: Sumit Roy. A human software developer who uses AI agents daily but makes the final call ("Powered by agents. Steered by me.").
- Job: Software Engineer at Booking.com. Backend developer: Python/Django, Java/Spring, JavaScript/Node.js and more.
- Machine Learning enthusiast; did Udacity ML algorithms courses.
- Writes technical blogs on dev.to (dev.to/sroy8091).
- Hobbies: cricket and badminton. Drinks coffee (not chai).
- Projects: Wordwick (Android hangman word game with streaks, XP, power-ups, on Play Store); Darwin (HLD system-design diagram builder, React 19 + Vite + Tailwind + TypeScript); Jutsu (generates an anime character from a GitHub user's repos with Gemini AI); Chort (URL shortener, Python/Django/MySQL); Maryo (Pygame dragon boss game); Snipcode (code snippet saving/sharing, Express/Node/Postgres); Syrus (self-learning voice chatbot, Python/NLTK).
- Links: GitHub github.com/sroy8091, LinkedIn in.linkedin.com/in/sumit-roy-15a287aa, Ko-fi ko-fi.com/A0A5WBC1.
- Contact: sroy8091@gmail.com.`;

type Msg = { role: "user" | "assistant"; content: string };
type Engine = { ask: (history: Msg[]) => AsyncGenerator<string> };

// Minimal typing for Chrome's Prompt API
type LMSession = { promptStreaming: (t: string) => AsyncIterable<string> };
type LMStatic = {
  availability: () => Promise<string>;
  create: (o: unknown) => Promise<LMSession>;
};

const FAQ: { k: string[]; a: string }[] = [
  { k: ["work", "job", "company", "booking", "employ", "role", "do for"], a: "Sumit is a Software Engineer at Booking.com — a backend developer who uses AI agents daily but makes the final call." },
  { k: ["skill", "stack", "language", "tech", "python", "java", "node", "django", "spring", "backend"], a: "Backend mostly: Python/Django, Java/Spring and JavaScript/Node.js, plus a healthy interest in machine learning (Udacity ML courses)." },
  { k: ["project", "built", "build", "portfolio", "app", "game"], a: "A few: Wordwick (Android word game), Darwin (system-design diagram builder), Jutsu (anime character from your GitHub repos), Chort (URL shortener), Maryo (Pygame boss fight), Snipcode (snippet sharing) and Syrus (voice chatbot)." },
  { k: ["wordwick", "hangman"], a: "Wordwick is a hangman word game for Android with streaks, XP and power-ups — it's on the Play Store." },
  { k: ["darwin", "diagram", "hld", "design"], a: "Darwin is a drag-and-drop high-level design diagram builder, built with React 19, Vite, Tailwind and TypeScript." },
  { k: ["jutsu", "anime"], a: "Jutsu reads a GitHub user's repos and maps them to an anime character using Gemini AI." },
  { k: ["hobby", "hobbies", "free time", "fun", "cricket", "badminton", "sport", "coffee", "chai"], a: "Off the keyboard: cricket and badminton. Fuelled by coffee (not chai)." },
  { k: ["ai", "agent", "llm", "human", "robot", "bot"], a: "Powered by agents, steered by Sumit: agents help draft, a human writes the final commit." },
  { k: ["ml", "machine learning"], a: "He's a machine learning enthusiast and did Udacity's ML algorithms courses." },
  { k: ["blog", "write", "article", "dev.to"], a: "He writes technical blogs at dev.to/sroy8091." },
  { k: ["contact", "email", "reach", "hire", "mail", "talk"], a: "Email sroy8091@gmail.com — an actual human replies. Also on LinkedIn and GitHub (sroy8091)." },
  { k: ["github", "linkedin", "social", "link"], a: "GitHub: github.com/sroy8091 · LinkedIn: in.linkedin.com/in/sumit-roy-15a287aa · Blog: dev.to/sroy8091." },
];

function instantAnswer(q: string): string {
  const t = q.toLowerCase();
  let best = { score: 0, a: "" };
  for (const f of FAQ) {
    const score = f.k.filter((k) => new RegExp(`\\b${k}`).test(t)).length;
    if (score > best.score) best = { score, a: f.a };
  }
  return best.a || "Hmm, I don't have that one. Try asking about his work, projects, skills or hobbies — or email sroy8091@gmail.com.";
}

/** Chrome's built-in model only when already on the device; null means use instant answers. */
async function loadEngine(): Promise<Engine | null> {
  const LM = (globalThis as unknown as { LanguageModel?: LMStatic }).LanguageModel;
  if (!LM || (await LM.availability().catch(() => "unavailable")) !== "available") return null;
  const session = await LM.create({ initialPrompts: [{ role: "system", content: PROFILE }] });
  return {
    async *ask(history) {
      let prev = "";
      for await (const chunk of session.promptStreaming(history[history.length - 1]!.content)) {
        // Older Chrome builds stream the full text so far; newer ones stream deltas.
        if (prev && chunk.startsWith(prev)) { yield chunk.slice(prev.length); prev = chunk; }
        else { yield chunk; prev += chunk; }
      }
    },
  };
}

export function AskSumit() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [used, setUsed] = useState(0);
  const engine = useRef<Promise<Engine | null> | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setUsed(Number(localStorage.getItem(KEY) ?? 0)); }, []);
  useEffect(() => { if (open) inputRef.current?.focus(); }, [open, busy]);
  useEffect(() => { endRef.current?.scrollIntoView({ block: "end" }); }, [msgs, status]);

  const left = MAX_Q - used;

  async function send(e: React.FormEvent) {
    e.preventDefault();
    const q = input.trim();
    if (!q || busy || left <= 0) return;
    const history: Msg[] = [...msgs, { role: "user", content: q }];
    setMsgs([...history, { role: "assistant", content: "" }]);
    setInput(""); setBusy(true);
    try {
      engine.current ??= loadEngine().catch(() => null);
      const eng = await engine.current;
      if (!eng) {
        setMsgs([...history, { role: "assistant", content: instantAnswer(q) }]);
      } else {
        setStatus("thinking like a human…");
        let out = "";
        for await (const d of eng.ask(history)) {
          out += d; setStatus("");
          setMsgs([...history, { role: "assistant", content: out }]);
        }
      }
      const n = used + 1; setUsed(n); localStorage.setItem(KEY, String(n));
    } catch (err) {
      engine.current = null;
      setMsgs([...history, { role: "assistant", content: instantAnswer(q) }]);
    } finally { setBusy(false); setStatus(""); }
  }

  return (
    <>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open}
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-paper px-4 py-3 font-mono text-sm text-ink shadow-paper transition-transform hover:-translate-y-0.5">
        <i className="fa-solid fa-comment-dots" /> {open ? "Close" : "Ask about me"}
      </button>
      {open && (
        <div role="dialog" aria-label="Ask about Sumit"
          className="fixed bottom-20 right-5 z-50 flex h-[min(520px,70vh)] w-[min(380px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-xl border border-noise/30 bg-card font-mono text-sm shadow-paper">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 border-b border-noise/30 px-4 py-3">
            <p className="truncate text-signal">sumit-bot <span className="text-noise">· runs in your browser</span></p>
            <span className="shrink-0 text-xs text-noise">{Math.max(0, left)}/{MAX_Q} left</span>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            <p className="text-muted-foreground">Hi! I run entirely on your device — no servers, no downloads, no tokens billed. Ask me about Sumit's work, projects or hobbies.</p>
            {msgs.map((m, i) => (
              <div key={i} className={m.role === "user" ? "ml-8 rounded-lg bg-paper px-3 py-2 text-ink" : "mr-4 whitespace-pre-wrap text-foreground"}>
                {m.content || (status ? null : "…")}
              </div>
            ))}
            {status && <p className="text-xs text-noise">{status}</p>}
            <div ref={endRef} />
          </div>
          <form onSubmit={send} className="flex gap-2 border-t border-noise/30 p-3">
            <input ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} disabled={busy || left <= 0}
              placeholder={left <= 0 ? "That's 5 — email me for more :)" : "Ask something about Sumit…"} aria-label="Your question"
              className="min-w-0 flex-1 rounded-md border border-noise/40 bg-background px-3 py-2 text-foreground outline-hidden focus:border-signal" />
            <button type="submit" disabled={busy || left <= 0 || !input.trim()} className="shrink-0 rounded-md bg-signal px-3 py-2 text-ink disabled:opacity-40">Send</button>
          </form>
        </div>
      )}
    </>
  );
}
