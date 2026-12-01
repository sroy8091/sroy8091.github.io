<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Portfolio
- Static single-page portfolio migrated from GitHub Pages; content lives in src/routes/index.tsx arrays. Why: no backend needed.
- Font Awesome icons load via CDN link in __root head. Why: brand icons not in lucide.
- Portfolio images are committed as binaries in src/assets and imported directly, not loaded through Lovable asset pointers. Why: the site must serve its images independently when deployed from the repository; unused legacy pointers remain only to preserve older deployments.

## Portfolio design
- Animations use CSS transform/opacity only, driven by CSS vars from one rAF-throttled listener and IntersectionObserver; no animation libraries. Why: user asked for stunning visuals with very low CPU/loading overhead.
- Every animation must respect prefers-reduced-motion. Why: accessibility.
- Animated pieces live in src/components/portfolio/; page content stays in src/routes/index.tsx arrays. Why: keeps content edits simple.

## Ask-about-me chat
- AskSumit runs fully in-browser: Chrome built-in Prompt API only when already "available", else keyword FAQ answers; no model downloads (user rejected 800MB WebLLM); facts live in its PROFILE prompt; 5-question cap in localStorage. Why: user wants free, no API keys, static-hostable.
