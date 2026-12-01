import { useEffect, useRef } from "react";

const lines = [
  "[planner] decomposing goal: build something useful",
  "[agent:coder] generating 4,000 lines nobody asked for",
  "[agent:critic] reviewing changes... suggested 37 nits",
  "[agent:tester] writing unit tests for the unit tests",
  "[human] reading the diff. actually reading it.",
  "[agent:docs] updating README with 14 emojis",
  "[agent:deploy] preparing deployment... confidence 98.2%",
  "[system] still working...",
  "[agent:researcher] found 3 new ideas, all the same idea",
  "[human] deleted 375 lines. kept 37.",
  "[agent:coder] refactoring for clarity (again)",
  "[agent:tester] all tests passing ✓ (tests mocked)",
  "[human] fixed the bug the agents called a feature",
  "[agent:planner] replanning plan for the plan",
  "[system] idle (for now)",
  "[human] went for coffee. back soon.",
];

// One status per log line, so both columns stay on the same row.
const steps = ["plan ✓", "generate ✓", "review ✓", "test ✓", "human ✓", "docs ✓", "deploy …", "wait …", "ideas +3", "human ✓", "refactor ✓", "test ✓", "human ✓", "replan ↻", "idle", "coffee ☕"];

function pad(n: number) { return String(n).padStart(2, "0"); }

/** Endless agent noise. Pure CSS motion; paused when off-screen or frozen. */
export function AgentLogs({ frozen }: { frozen: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { el.dataset["paused"] = e?.isIntersecting ? "false" : "true"; });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const block = lines.map((l, i) => {
    const human = l.startsWith("[human]");
    return (
      <div key={i} className={`log-row${human ? " log-human" : ""}`}>
        <span><span className="opacity-60">10:14:{pad((i * 3) % 60)}</span> {l}</span>
        <span className="hidden lg:inline">→ {steps[i]}</span>
      </div>
    );
  });

  return (
    <div ref={ref} aria-hidden="true" data-frozen={frozen} className="agent-logs pointer-events-none absolute inset-0 overflow-hidden font-mono text-[13px] leading-7 text-noise">
      <div className="log-stream absolute inset-x-4 top-0 text-left md:inset-x-6">
        <div>{block}</div>
        <div>{block}</div>
      </div>
      <div className="signal-sweep absolute inset-0" />
    </div>
  );
}
