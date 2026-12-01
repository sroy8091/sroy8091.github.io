import { describe, expect, it } from "vitest";

import { instantAnswer } from "@/components/portfolio/AskSumit";

// The chat's instant answers are keyword-matched. A named project must beat the
// generic catch-all entries ("built", "project", ...) so visitors get the real
// tech stack instead of the project list.
describe("Ask about me instant answers", () => {
  it("answers a named-project question with that project's stack", () => {
    const a = instantAnswer("What is Snipcode built with?");

    expect(a).toContain("Express");
    expect(a).toContain("PostgreSQL");
    expect(a).not.toContain("Wordwick");
  });

  it("still answers a generic project question with the project list", () => {
    const a = instantAnswer("What projects has he built?");

    expect(a).toContain("Wordwick");
    expect(a).toContain("Syrus");
  });
});
