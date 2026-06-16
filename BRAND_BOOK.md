# 3Shamrocks Studio — Brand Book

> The written guidelines that sit alongside the code. The system **is** the
> tokens and components; this book explains the *why* and the *rules* so every
> 3S product looks like it came from the same world-class studio.

**Version 1.0 · © 2026 3Shamrocks Studio. All rights reserved.**

---

## 1. Brand essence

3Shamrocks Studio builds focused, premium products — games, utilities, and
tools — that feel handcrafted yet cohesive. The identity is drawn directly from
the logo: a **cosmic indigo-to-navy world** (the icon background) with a living
**shamrock-green mark** at its heart.

- **Cosmic navy** = the studio. Deep, premium, infinite, dependable.
- **Shamrock green** = the spark. Growth, luck, life, momentum.

Every product is a different star in the same indigo sky. It keeps the studio's
structure — neutrals, type, spacing, components — and expresses its own
personality through **one accent color**.

### Personality
Premium but warm. Confident, never corporate. Precise, a little playful. We
sweat the details so the product feels effortless.

### Voice
- **Clear over clever.** Say the thing. Then, if there's room, make it sing.
- **Human, not robotic.** "Nothing here yet — let's fix that" beats "No records found."
- **Encouraging.** We're on the user's team. Celebrate wins (`+120 XP`), soften errors.
- **Tight.** Short sentences. Active voice. No filler, no jargon.

---

## 2. Color

### The system in one breath
A **navy-tinted neutral ramp** grounds everything. **Cosmic indigo** is the
primary brand color; **shamrock green** is the signature. Four **distinct
semantic hues** carry meaning and never overlap. Each product swaps only its
**accent** ramp.

### Core palette

| Role | Token | Light value | Meaning / psychology |
|------|-------|-------------|----------------------|
| Primary brand | `--indigo-500` | `#5f4fcc` | Premium, trust, the "cosmic" world |
| Signature | `--shamrock-400` | `#52cc7a` | Growth, life, luck, momentum |
| Neutrals | `--slate-0…1000` | `#fff → #0a0f1c` | Navy-tinted greys for cohesion |
| Success | `--green-500` | `#16a34a` | Growth, completion, "go" |
| Warning | `--amber-500` | `#f59e0b` | Caution, attention — without alarm |
| Danger | `--red-500` | `#e5484d` | Stop, destructive, error |
| Info | `--blue-500` | `#3b82f6` | Neutral information, links, in-progress |

**Rule — distinct states, distinct colors.** Success, warning, danger and info
each own a different hue. Never reuse one state's color for another state.

### Semantic tokens (use these in product code)
Never hard-code hex. Build on meaning-based tokens so light/dark and theming
"just work":

`--bg`, `--bg-subtle`, `--surface`, `--surface-raised`, `--surface-sunken`,
`--overlay`, `--text`, `--text-secondary`, `--text-muted`, `--border`,
`--border-strong`, `--field-bg`, `--accent-500`, `--accent-gradient`, plus
`--success / --warning / --danger / --info` and their `-bg` / `-fg` pairs.

### Gradients
- `--grad-cosmic` — indigo → navy. The brand "sky." Heroes, splash, app icons.
- `--grad-shamrock` — lime → emerald. The mark. Use sparingly, as a jewel.
- `--grad-brand` — indigo → green. Energetic CTAs, marketing moments.

### Color usage do's & don'ts
- ✅ Use neutrals for 90% of any screen; accent for the 10% that should be tapped.
- ✅ Keep one accent hue per surface.
- ❌ Don't tint large areas with a semantic color (a whole red panel reads as "everything's broken").
- ❌ Don't mix two product accents in one UI.

---

## 3. Per-product accent themes

Each product applies `data-theme="…"` on its root. It inherits **everything**
and overrides **only** the `--accent-*` ramp + `--accent-gradient`.

| Product | `data-theme` | Accent | Why this color |
|---------|--------------|--------|----------------|
| **3S House** | `3s` | Cosmic indigo `#5f4fcc` | The studio default — indigo + green DNA |
| **Trashure-Hunters™** | `th` | Treasure orange `#f97316` | Playful, adventurous, high-energy treasure hunt |
| **Shomergency™** | `shomer` | Signal gold `#d4af37` | Trusted, alert, civic & dependable (navy + gold) |
| **Tend™** | `tend` | Warm clay `#c5765a` + sage | Soft, caring, calm, human |
| **J8NIX™** | `j8nix` | Premium gold `#e6b33a` | Bold, high-stakes, premium on cosmic navy |

```html
<!-- The product wraps its app; the whole system retheme is one attribute. -->
<html data-theme="th" data-mode="dark"> … </html>
```

To add a new product: copy one `[data-theme]` block in `tokens.css`, set its
seven `--accent-*` values + gradient, and ship. Nothing else changes.

---

## 4. Typography

| Use | Family | Notes |
|-----|--------|-------|
| Display / headings | **Space Grotesk** | Geometric, echoes the 3S logotype |
| UI & body | **Inter** | The clarity workhorse for product UI |
| Hebrew + Latin | **Heebo** | Full Hebrew coverage, pairs with Inter |
| Code / tokens | **JetBrains Mono** | Monospace for values & code |

- **Scale:** 1.250 (major third), 16px base. `--text-xs … --text-6xl`.
- **Weights:** 400 / 500 / 600 / 700 only. Display headings at 600–700.
- **Line height:** `--leading-tight` for headings, `--leading-normal` (1.55) for body.
- **Hebrew / RTL:** set `dir="rtl"` and `font-family: var(--font-hebrew)`. The
  spacing, color and component system is direction-agnostic.

---

## 5. Spacing, radii, elevation & motion

- **Spacing:** 4px base ramp (`--space-1 … --space-10`). Compose layouts from
  the ramp only — no magic numbers.
- **Radii:** `xs 4 · sm 8 · md 12 · lg 16 · xl 24 · 2xl 32 · full`. Buttons/inputs
  use `sm`; cards `lg`; sheets/modals `xl`.
- **Elevation:** five shadow steps tuned for navy surfaces (`--shadow-xs … xl`).
  Higher elevation = more important / more transient (toasts, modals).
- **Motion:** `--ease-standard` for most, `--ease-spring` for playful affordances
  (switches, chips). Durations `fast 120 · base 200 · slow 320`. Always honor
  `prefers-reduced-motion`.

---

## 6. Logo & branding rules

1. **Dark-grey backing, always.** The 3Shamrocks logo PNG sits on
   `--slate-800` (`#1f2c3e`). Never on plain white, photos, or accent colors.
2. **Clear space** around the logo ≥ half the logo's height.
3. **Minimum height** 24px (digital). Below that, use the `ƎS` monogram icon.
4. **The monogram** (`3S_logo.png`) is for app icons, favicons, avatars — it
   already carries the cosmic gradient and needs no backing.
5. **Don't** recolor, stretch, rotate, add shadows to, or crop the logo.
6. **Product names** take a trademark mark on first/prominent use:
   `Trashure-Hunters™`, `Shomergency™`, `Tend™`, `J8NIX™`, `Chore Wars™`.
7. **Copyright line**, verbatim:
   > © 2026 3Shamrocks Studio. All rights reserved.

---

## 7. Accessibility (WCAG AA)

- **Contrast:** body text ≥ 4.5:1, large text & UI components ≥ 3:1. The neutral
  and accent ramps are built so `-600/-700` on light and `-300/-400` on dark
  meet AA. Verify any custom pairing.
- **Focus:** every interactive element shows a visible `--focus-ring`. Never
  remove focus styles.
- **Targets:** interactive controls ≥ 44×44px (buttons, inputs, tabs ship at 44).
- **Color is never the only signal:** status chips pair color with a dot + label;
  errors pair red with text.
- **Motion:** respect `prefers-reduced-motion`; nothing critical depends on animation.
- **Semantics:** use real elements (`button`, `label`, `nav`), `aria-*` for state.

---

## 8. Do's & don'ts (quick reference)

**Do**
- Build product UI from tokens + components — never hard-coded hex.
- Keep one accent per product; inherit everything else.
- Use the right semantic color for the right state.
- Ship light **and** dark; both are first-class.

**Don't**
- Invent bespoke component styles per product.
- Reuse one status color for two states.
- Place the logo without its dark backing.
- Mix more than one accent hue in a single UI.

---

## 9. How a product adopts the system

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components.css">
<html data-theme="shomer" data-mode="dark">
  <button class="btn">Inherits Shomer gold, dark mode, AA contrast</button>
</html>
```

That's the whole contract. Two stylesheets, one `data-theme`, one `data-mode`.
The product gets the studio's look for free — and the studio stays cohesive.

---

*This brand book is versioned alongside the code in `3s-design-system`. When the
system evolves, this document and the live style guide evolve with it.*
