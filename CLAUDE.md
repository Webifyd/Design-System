# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

## What This Repo Is

A **static design system** for Webifyd Technology LLC (Dubai, UAE). There is no build step, no package manager, and no test suite. The repo contains:

- `colors_and_type.css` — the canonical design token stylesheet and base component classes; link this in any new HTML file
- `DESIGN.md` — the authoritative design specification; always consult it for brand decisions
- `typeface/` — local TTF font files; the CSS references them via relative `url("fonts/...")` paths
- `HTTML Templates/` — social media HTML templates (Instagram, LinkedIn, Twitter, Stories)
- `artifacts/` — standalone JSX interactive design canvases (not part of a build pipeline; open directly in a browser that supports JSX via CDN)
- Root-level `.html` files — self-contained showcases and tools

## Working with HTML Files

Each HTML file is self-contained. To preview, open it directly in a browser — no server required.

When creating a new HTML file:
1. Link `colors_and_type.css` for all tokens and base classes.
2. Use the Google Fonts import for CDN delivery (already in DESIGN.md), **or** reference local fonts via the `typeface/` directory using the `@font-face` pattern from `colors_and_type.css`.
3. Do not introduce external CSS frameworks (Bootstrap, Tailwind, etc.).

## Design Rules (Non-Negotiable)

These are hard constraints — never violate them:

- **No `border-radius`. Ever.** Sharp corners on everything.
- **Hard offset shadows only.** `box-shadow: Xpx Xpx 0px #0A0A0A` — no blur, no spread, no colour.
- **`--border: 3px solid #0A0A0A`** on all cards, inputs, buttons, badges.
- **All animation via `transform` and `opacity` only** — never animate `width`, `height`, `top`, or `left`.
- **UI interaction transitions ≤ 200ms** (`--dur-ui`). Decorative loops use `--dur-deco` (1200ms).
- **Spacing is always a multiple of 8px** — use the `--space-*` tokens.
- **No new colours** unless a role is explicitly defined. Use only the 8 tokens in `:root`.

## Typography Rules

| Font | CSS Token | Role |
|---|---|---|
| Bricolage Grotesque | `--font-display` | Headlines (weight 800), buttons, UI labels |
| Space Mono | `--font-mono` | Body copy, data, labels, tags — **default body font** |
| Instrument Serif | `--font-serif` | **Italic only** — taglines, pull quotes, `<em>` in headlines |

- Body copy: always Space Mono, `font-size: 13–15px`, `line-height: 1.7` minimum.
- ALL CAPS: labels and tags only — never headlines or body text.
- Large display type: negative letter-spacing (`--ls-hero: -3px`, `--ls-h2: -2px`).
- ALL CAPS labels: positive letter-spacing (`--ls-label: 4px`, `--ls-tag: 2px`).

## Component CSS Classes (from `colors_and_type.css`)

| Class | Purpose |
|---|---|
| `.btn` + `.btn-primary/cyan/danger/ghost/dark` | Buttons with built-in hover/active states |
| `.badge` + `.badge-orange/cyan/deep-orange/...` | Tags and status pills |
| `.card` + `.card-accent-cyan/orange` | Content cards with top accent bar |
| `.input` / `.input-label` | Form inputs and their labels |
| `.reveal` / `.reveal.visible` | Scroll-triggered fade-in (add `.visible` via JS IntersectionObserver at 8% threshold) |
| `.t-hero/h2/serif/card/body/label/tag` | Typography utility classes |
| `.anim-bounce/pulse/shake/slide` | Named animation classes |

## Colour Palette

```
--orange:       #F4622A   Primary — hero, CTAs
--cyan:         #00C8F0   Signal — live states, accents
--black:        #0A0A0A   Structure — all borders, shadows, type
--white:        #F7F7F7   Canvas — page bg, card bg
--grey:         #4A5568   Neutral — secondary text
--deep-orange:  #E8391D   Alert / destructive
--deep-cyan:    #00A8CC   Trust / informational
--light-orange: #FF8C5A   Tints / hover states
```

Orange leads. Cyan signals. Black structures. Grey supports. Do not use Webifyd Orange as a background tint — it is a full-saturation hero fill.

## Brand Voice

When writing any copy (UI text, labels, microcopy): direct sentences, no jargon, humour in marketing contexts only. Never use "leverage", "synergy", "seamless", or "cutting-edge" without irony. Error messages that affect money or data are never humorous.

## Scroll Reveal JS Pattern

```js
const observer = new IntersectionObserver(
  entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } }),
  { threshold: 0.08 }
);
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
```
