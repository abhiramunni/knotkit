# KnotKit — Twelve Knots Worth Knowing

A free, single-file web app for learning the twelve knots that cover almost every everyday rope job: loops, hitches, bends and stoppers, with a plain-language knot finder, step-by-step tying drawer, rope strength lab and practice quiz.

**Live:** https://abhiramunni.github.io/knotkit/

## What it does

- **Knot finder** — answer two plain questions (“What is the job?” then one detail) and KnotKit names the right knot, with a direct link into its tying steps.
- **The twelve** — Bowline, Figure-Eight Loop, Alpine Butterfly, Clove Hitch, Round Turn & Two Half Hitches, Taut-Line Hitch, Trucker's Hitch, Sheet Bend, Double Fisherman's Bend, Zeppelin Bend, Figure-Eight Stopper and Stevedore Stopper.
- **Family filters and search** — filter by Loops, Hitches, Bends, Stoppers or Adjustable, or search by knot name or job word such as “tarp”, “join” or “post”.
- **Step-by-step drawer** — every knot has four calm steps, an animated rope diagram with a step marker, a memory hook, and a plain-words warning.
- **Strength lab** — pick a knot, rope material and thickness to estimate the rope's breaking strength, how much strength the knot keeps, and a sensible safe working load using a 5-to-1 safety margin.
- **Practice bench** — an 8-situation quiz with explanations, score, streak and saved best score.
- **Progress log** — learned count with progress ring, practice count, saved knots, copyable progress summary and two-tap erase.
- **Plain-language guides** — dressing and setting, tail length, wet rope, why knots weaken rope, coiling, and when not to trust a knot.

## Hand-checked example

Default strength lab: Bowline in 10 mm polyester rope.

- Polyester base strength at 10 mm: **2,400 kg**
- Bowline keeps about 65%: 2,400 × 0.65 = **1,560 kg** estimated breaking point
- Safe working load at a 5-to-1 margin: 1,560 ÷ 5 = **312 kg**

Thickness scaling check: 16 mm polyester is 2,400 × (16² ÷ 10²) = **6,144 kg** before the knot; with a Bowline the safe working load is **799 kg** after rounding.

## Safety

KnotKit is a learning companion for everyday rope work. Strength figures are rough estimates only — age, sunlight, abrasion and poor dressing all reduce real strength. For climbing, rescue, towing or lifting people, use certified equipment and qualified instruction.

## Design

Warm editorial palette (ivory paper, espresso ink, bronze/amber/terracotta), Fraunces + Inter type, a full-screen cinematic rope-draw intro (tap to skip, quick on return visits), AI-generated warm photography with slow Ken Burns drift, and a “rope loft / field plates” layout: numbered plates, knot gallery, strength-lab split panel and practice bench. No plain violet/green/blue themes, no emoji icons — inline SVG only.

## Tech

One self-contained `index.html` plus two photos. No backend, no signup, no tracking. Learned knots, saved knots, practice count and quiz best live in `localStorage` only (`knotkit-v1`).

## Files

- `index.html` — the whole app
- `knotkit-hero.webp`, `knotkit-flatlay.webp` — AI-generated photography
- `qa-test.js` — headless jsdom QA suite
- `favicon.svg`, `404.html`, `robots.txt`, `sitemap.xml`, `.nojekyll`, `LICENSE`, `MANIFEST.txt`, `CHANGELOG.md`

## QA

92/92 headless jsdom assertions cover intro skip, coach tour, finder paths, drawer steps, learned/practice/saved persistence, family filters, search, strength-lab maths (hand-checked above), the full quiz including replay and wrong-answer feedback, guides, copy and two-tap erase. `node --check` passes and there are zero uncaught JS errors.

## Licence

MIT — see `LICENSE`.
