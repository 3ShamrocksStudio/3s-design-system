# 3Shamrocks Studio — Brand Book & Framework

> **Not one look forced on every product — a method.**
> The studio builds a distinct brand for each product, then generates that
> product's UI, layout and website *from* its brand. This book documents the two
> halves that make that repeatable: the **studio's own identity**, and the
> **brand→product framework** every product is built on.

**Version 2.1 · © 2026 3Shamrocks Studio. All rights reserved.**

Live: the [Playbook](index.html) · the [Studio Brand Kit](studio.html) · the [Framework](framework.html).

---

## Part 0 — The model

A 3Shamrocks product is its **own world**. Trashure-Hunters looks nothing like
Shomergency, which looks nothing like Milo or J8NIX — different color, type,
corners and motion. What they share is *underneath*: the same engineering
standard, the same component patterns, the same accessibility baseline. That
shared substrate is why they all feel like the work of one studio without
looking the same.

So this repo is two things:

1. **The 3S Studio Brand Kit** — the identity of 3Shamrocks Studio itself (for
   the studio website, profiles, credits). It is *also* one example brand built
   on the framework.
2. **The Brand → Product Framework** — the themeable token architecture and the
   documented process for spinning up a new product brand and generating its UI
   and site from it.

…and it now lives in **two synced channels** of the same source of truth: the
**code** channel (`tokens.css` / `components.css` + the live site) and the
**Figma** channel ([`figma/`](figma/) → native variables, components & a library,
built via the `use_figma` MCP). Same v3.0 tokens, brands and components in both —
design ⇄ code handoff is fluid either direction. See [`figma/README.md`](figma/README.md)
and the live [Figma page](https://3shamrocksstudio.github.io/3s-design-system/figma.html).

There is **no studio-wide palette imposed on products.** The only things shared
across all products are: the token *architecture*, the component *patterns*, the
*accessibility* baseline, and the *logo + legal* rules.

---

## Part 1 — 3S Studio Brand Kit (the studio's own identity)

### Essence
A **cosmic indigo-to-navy** world — premium, infinite, dependable — with a
**shamrock-green** heart for growth, luck and life. Every product is a different
star in that same sky.

### Personality & voice
Premium but warm. Confident, never corporate. Precise and a little playful.
- **Clear over clever.** Say the thing, then make it sing.
- **Human, not robotic.** "Nothing here yet — let's fix that," not "No records found."
- **Encouraging.** On the user's team. Celebrate wins, soften errors.
- **Tight.** Short sentences, active voice, no filler.

### Studio palette
| Role | Value |
|------|-------|
| Primary — cosmic indigo | `#5f4fcc` (ramp `--brand-50…950`) |
| Signature — shamrock green | `#52cc7a` |
| Neutrals — navy-slate | `#fff → #0d111a` |
| Gradients | Cosmic (indigo→navy), Shamrock (lime→emerald), Brand (indigo→green) |

### Studio type
**Space Grotesk** (display — echoes the logotype) · **Inter** (UI/body) ·
**Heebo** (Hebrew) · **JetBrains Mono** (code).

> The studio palette and type are *the studio's brand*. Products do **not**
> inherit them — they define their own (see Part 2).

---

## Part 2 — The Brand → Product Framework

### The architecture (4 layers)

| Layer | Scope | Contents |
|-------|-------|----------|
| **0 Primitives** | Shared | Spacing ramp, type-size scale, breakpoints, elevation formula, motion curves |
| **1 Brand** | **Per product** | Brand color ramp, neutral tint, fonts, radius personality, motion feel |
| **2 Semantic** | Shared, computed | `--bg`, `--surface`, `--text`, `--accent`, `--border`… for light & dark |
| **3 Components** | Shared patterns | Buttons, cards, forms, nav, modals… consume only Layer 0 + 2 |

Only **Layer 1** changes per product. Everything else is identical code —
different *output* because Layer 1 feeds it different values.

### A product brand is one block

```css
[data-brand="yourproduct"] {
  /* type */
  --font-display: "Your Display", sans-serif;
  --font-body:    "Your Body", sans-serif;
  --display-weight: 700;

  /* hero hue — brand ramp 50→950 + optional signature */
  --brand-500: #ef8f12;            /* …plus 50–950 */
  --signature-500: #14b8a6;
  --brand-gradient: linear-gradient(120deg, …);
  --brand-contrast: #3a2208;       /* text on the brand colour */

  /* neutral world — ONE knob tints every grey */
  --tint: #0e6b6b;  --tint-amt: 11%;

  /* feel */
  --radius-unit: 17px;             /* sharp≈4 · round≈22 */
  --dur-scale:   1.1;              /* <1 snappy · >1 soft */
}
```

From those knobs the framework derives the **full neutral ramp** (via
`color-mix` from `--tint`), **all radii** (from `--radius-unit`), **all
durations** (from `--dur-scale`), **shadows**, **semantic light/dark colors**,
and therefore **every component's appearance**. That is the entire contract.

### Example product worlds (shipped in `brands.css`)

| Product | Type | Corners / Motion | Color world |
|---------|------|------------------|-------------|
| **3S Studio** | Space Grotesk · Inter | medium · precise | cosmic indigo + green |
| **Trashure-Hunters™** | Baloo 2 · Nunito | round · bouncy | treasure gold + tropical teal, sandy neutrals |
| **Shomergency™** | Sora · Inter · Heebo | sharp · crisp | authority navy + signal gold, cool steel |
| **Milo™** | Quicksand · Nunito | pillowy · gentle | warm peach + sage, cream neutrals |
| **J8NIX™** | Oswald · Inter | razor · snappy | electric gold + crimson, charcoal |

These are deliberately different worlds — proof the framework produces variety,
not uniformity.

### Spin up a new product brand
1. **Define the brand** — audience, feeling, world; choose hue, type pairing, corner + motion feel.
2. **Author the Layer-1 block** — copy the knobs, set values, add `data-brand="x"` to the app root.
3. **Assemble the UI** — build screens from shared component patterns; they inherit the brand automatically.
4. **Generate the site** — same tokens drive the marketing site; product and site match by construction.
5. **Verify & ship** — clear the accessibility baseline; place the logo large & unboxed (color version matched to the surface); add the copyright line.

---

## Part 3 — Shared rules (every product, every brand)

### Accessibility — WCAG AA
- **Contrast:** body ≥ 4.5:1, large text & UI ≥ 3:1. Ramps built so `-600/-700` (light) / `-300/-400` (dark) meet AA.
- **Focus:** visible `--focus-ring` on every interactive element; never removed.
- **Targets:** ≥ 44×44px.
- **Beyond color:** status pairs color + dot + label; errors pair red + text; honor `prefers-reduced-motion`.
- **Semantics:** real elements (`button`, `label`, `nav`), `aria-*` for state.

### Distinct status colors
Success / warning / danger / info each own a different hue. **Never** reuse one
state's color for another, in any brand.

### Logo
1. The wordmark ships in **two real color versions** — dark-navy (`3shamrocks_black.png`) for light surfaces, light (`3shamrocks.png`) for dark. Pick the one that contrasts with the surface.
2. Use it **LARGE** and give it room — clear space ≥ half the logo height. Minimum height 24px; below that, use the monogram.
3. **Never box it.** No plate, chip, backing, badge or **circle frame** — the wordmark sits directly on the page.
4. The **monogram** (`3S_logo.png`) carries its own cosmic gradient — app icons, favicons, avatars, used large; never cropped to a circle.
5. **Never fabricate the studio logo.** The only source is the real files in `Brand-Assets/`. (Each *product* gets its own distinct logo — but the *studio* mark is a fixed asset, never AI-generated.)
6. Never recolor, stretch, rotate, or add effects.

### Legal
- Copyright, verbatim: **© 2026 3Shamrocks Studio. All rights reserved.**
- Product names take **™** on first/prominent use: Trashure-Hunters™ · Shomergency™ · Milo™ · J8NIX™ · Chore Wars™.

---

## Do's & don'ts

**Do**
- Give each product its own brand world (Layer 1); inherit the architecture beneath it.
- Build product UI from tokens + shared components — never hard-coded hex.
- Keep the studio's identity for the *studio*, not as a product default.
- Ship light **and** dark.

**Don't**
- Force the studio's indigo/green onto every product.
- Reuse one status color for two states.
- Box, shrink, circle-frame, recolor or fabricate the studio logo.
- Rewrite component CSS per product — re-theme via Layer 1 instead.

---

*Versioned in `3s-design-system`. The system, this book, and the live playbook
evolve together.*
