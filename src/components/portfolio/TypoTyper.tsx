import { useEffect, useState } from "react";

type Step = { type: string } | { del: number } | { pause: number };

// Type the introduction, notice "devloper", backspace to "dev", then correct it.
const script: Step[] = [
  { type: "(human) software devl" }, { pause: 120 }, { type: "oper" }, { pause: 800 }, { del: 5 }, { pause: 350 }, { type: "eloper" },
];

/** Types like a person: makes a typo, notices, backspaces over it, retypes it correctly. */
export function TypoTyper() {
  const [text, setText] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText("(human) software developer"); setDone(true); return;
    }
    let cancelled = false;
    let t: ReturnType<typeof setTimeout>;
    let s = "";
    const wait = (ms: number) => new Promise<void>((r) => { t = setTimeout(r, ms); });
    (async () => {
      await wait(900);
      for (const step of script) {
        if (cancelled) return;
        if ("pause" in step) await wait(step.pause);
        else if ("del" in step) {
          for (let i = 0; i < step.del; i++) {
            if (cancelled) return;
            s = s.slice(0, -1); setText(s);
            await wait(55);
          }
        } else {
          for (const ch of step.type) {
            if (cancelled) return;
            s += ch; setText(s);
            await wait(70 + ((ch.charCodeAt(0) * 37) % 90));
          }
        }
      }
      setDone(true);
    })();
    return () => { cancelled = true; clearTimeout(t); };
  }, []);

  return (
    <span aria-label="I am a (human) software developer">
      <span aria-hidden="true">
        I am a {text}
        <span className={done ? "caret caret-idle" : "caret"} />
      </span>
    </span>
  );
}
