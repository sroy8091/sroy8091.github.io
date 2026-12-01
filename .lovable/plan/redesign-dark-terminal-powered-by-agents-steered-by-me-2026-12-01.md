# Redesign: dark terminal, "Powered by agents. Steered by me."

Build the homepage to match the chosen terminal mockup.

## Opening screen
- Near-black screen with dim green agent logs scrolling behind; a small checklist column on the right.
- "Sumit Roy" in a warm amber handwritten font that glows.
- Typing line "I'm a human developer" that makes typos, crosses them out and fixes them.
- Tagline badge: **Powered by agents. Steered by me.**
- Cream buttons: LinkedIn, GitHub, Twitter, Blog.

## About: "Human verification"
- Joke "I'm not a robot" check: drinks chai, plays cricket and badminton.
- Your bio, with one or two typos left in and corrected by hand. Photo in a tilted polaroid frame.

## Portfolio: "Shipped by a human (agents helped)"
- The same 7 projects, links and demo videos, shown as warm cards on the dark terminal.
- Each card has a short, funny human note.

## Contact
- "Talk to an actual human", your email, Ko-fi and "Powered by caffeine, not tokens".

## Easter eggs
- Typing "human" pauses the agent logs and shows "…ok fine, you win".
- A hidden message in the developer console.

## Technical details
- Single route src/routes/index.tsx; content arrays kept.
- New oklch tokens in src/styles.css (noise, signal, paper); JetBrains Mono + Caveat via <link> in __root.tsx.
- Log stream is CSS animation; typo-typer is a scripted keystroke sequence; both respect prefers-reduced-motion.
- Old background images dropped from the page.

## Animations (light on CPU, no extra libraries)
Animations only move position and fade, which the browser draws on the graphics card. They pause when off screen or in a background tab, and turn off for visitors who ask for less motion.
- **Signal sweep:** a soft amber light passes across the agent logs every few seconds, briefly lighting up the "[human]" lines.
- **Handwritten name:** "Sumit Roy" draws itself stroke by stroke once, as if written by hand, then glows softly.
- **Typo typer:** types, gets a letter wrong, pauses as if noticing, deletes it and fixes it. A red pen line strikes the typo.
- **Logs give way:** as you scroll, the agent text fades and drifts aside so your content comes through clearly.
- **Cursor spotlight:** on desktop, a faint warm glow follows the mouse over the dark background and shows your hidden notes in the logs.
- **Cards that slide in:** project cards slide up one after another and tilt slightly when hovered, like paper notes.
- **CAPTCHA tick:** the "I'm not a robot" box ticks itself with a hand-drawn check when it scrolls into view.
- **"human" easter egg:** typing it freezes the logs, which then scramble into "…ok fine, you win".

Technical: CSS keyframes plus a single requestAnimationFrame loop, SVG stroke animation for the name, IntersectionObserver to start and pause effects; transform and opacity only; under 3 KB of extra script.
