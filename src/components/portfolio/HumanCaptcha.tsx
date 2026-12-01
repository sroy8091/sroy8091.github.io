import { useCallback, useEffect, useRef, useState } from "react";

type Phase = "idle" | "checking" | "done";

const checks = ["counting typos… plenty", "measuring coffee intake… high", "who wrote the final commit? a human"];
const doneMsgs = ["verified: human at the keyboard ✔", "still human. agents only assist ✔", "yep, typos and all — human ✔"];
const STEP_MS = 1600; // each check stays on screen long enough to read
const HOLD_MS = 700;  // brief pause before the verdict

/** reCAPTCHA-style box: verifies on scroll into view, and again whenever clicked. */
export function HumanCaptcha() {
  const ref = useRef<HTMLButtonElement>(null);
  const timers = useRef<number[]>([]);
  const runs = useRef(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(0);

  const verify = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    const n = runs.current++;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setDone(n % doneMsgs.length); setPhase("done"); return; }
    setPhase("checking"); setStep(0);
    checks.forEach((_, i) => { if (i) timers.current.push(window.setTimeout(() => setStep(i), i * STEP_MS)); });
    timers.current.push(window.setTimeout(() => { setDone(n % doneMsgs.length); setPhase("done"); }, checks.length * STEP_MS + HOLD_MS));
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      io.disconnect();
      timers.current.push(window.setTimeout(verify, 400));
    }, { threshold: 0.7 });
    io.observe(el);
    return () => { io.disconnect(); timers.current.forEach(clearTimeout); };
  }, [verify]);

  return (
    <button type="button" ref={ref} onClick={() => phase !== "checking" && verify()} data-phase={phase} aria-label="I'm not a robot — click to verify again" className="captcha-box w-full cursor-pointer text-left transition-transform active:scale-[.99] hover:border-signal/60 mb-10 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-md border border-noise/50 bg-card p-4 shadow-lg sm:p-5">
      <div className="flex min-w-0 items-center gap-4">
        <div className="relative h-9 w-9 shrink-0" data-testid="captcha-check" data-checked={phase === "done"}>
          <span className="cb-box absolute inset-0 rounded-[3px] border-2 border-noise bg-background" />
          <span className="cb-spin absolute inset-0 rounded-full border-[3px] border-signal/25 border-t-signal" />
          <svg viewBox="0 0 40 40" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <path d="M8 21 L16 29 L33 9" className="cb-tick fill-none stroke-success" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="min-w-0 text-left">
          <p className="text-lg">I'm not a robot</p>
          <p key={phase === "checking" ? step : phase} className="cb-status cb-line font-mono text-xs text-muted-foreground" aria-live="polite">
            {phase === "idle" ? "tap to prove you're human, like me" : phase === "checking" ? checks[step] : `${doneMsgs[done]} · tap to re-check`}
          </p>
          <p className="font-hand text-2xl text-signal">drinks coffee, plays cricket &amp; badminton</p>
        </div>
      </div>
      <div className="shrink-0 text-center font-mono text-[10px] leading-tight text-muted-foreground">
        <div className="mb-1 text-2xl text-signal"><i className="fa-solid fa-fingerprint" aria-hidden="true" /></div>
        humanCAPTCHA<br />no bots · no cookies
      </div>
    </button>
  );
}
