# 3S DESIGN SYSTEM — the PoC engine

The technical source of truth for the foundation **every 3Shamrocks product
inherits**. It is *not* one look forced on every product — it is a **themeable
token architecture** plus a shared **component library**, so each product gets
its **own distinct brand world** while sharing the studio's engineering and
accessibility standard underneath.

- **Live style guide:** <https://3shamrocksstudio.github.io/3s-design-system/> · returns `200` ✓
- **Repo:** `github.com/3ShamrocksStudio/3s-design-system`
- **Companion docs:** [BRAND_BOOK.md](BRAND_BOOK.md) (brand & voice) · [GROK-PIPELINE.md](GROK-PIPELINE.md) (asset generation)
- **Figma channel (v3.0):** [figma/](figma/) — the *same* tokens, brands & components rebuilt as native Figma variables, components & a published library (built via the `use_figma` MCP tool). See [figma/README.md](figma/README.md) · [figma/FIGMA-SETUP.md](figma/FIGMA-SETUP.md) · live [Figma page](https://3shamrocksstudio.github.io/3s-design-system/figma.html)
- **Enforcement set (v3.0):** [RULES.md](RULES.md) (hard rules) · [COMPLIANCE.md](COMPLIANCE.md) (the gate) · [INTEGRATION.md](INTEGRATION.md) (adopt it) · [`tools/ds-audit.py`](tools/ds-audit.py) (auditor) · [compliance.html](https://3shamrocksstudio.github.io/3s-design-system/compliance.html) (live) · [SHOMER-AUDIT.md](SHOMER-AUDIT.md) · [CHANGELOG.md](CHANGELOG.md)
- **Version:** 3.0 · LOCKED CANONICAL · © 2026 3Shamrocks Studio. All rights reserved.

> **Status — locked & enforced (v3.0).** The token architecture, components, and
> rules are now a **versioned, provably-inherited source of truth**: every product
> passes the [compliance gate](COMPLIANCE.md) (run [`ds-audit.py`](tools/ds-audit.py))
> before it's "done." This stays a **method, not one imposed look** — each product
> still themes the system into its own world. The system keeps **growing from shipped
> products** (Ezra, the next template), but additions are now tracked in
> [CHANGELOG.md](CHANGELOG.md), not improvised.

---

## 0. Two channels, one source of truth

The 3SDS is one system rendered in **two synced channels**, versioned together (v3.0):

| Channel | Where | Holds |
|---------|-------|-------|
| **Code** (primary) | `tokens.css` · `brands.css` · `components.css` + the live DS site | Layers 0–3, the `data-brand`/`data-mode` contract, the compliance gate |
| **Figma** | [`figma/`](figma/) → `figma/scripts/*.js` build the variables/components/library | the *same* semantic tokens, six brand worlds & components, native in Figma |

Neither is a copy — both render the **same** semantic tokens, so design↔code handoff is fluid in
both directions. The Figma channel is built by handing `figma/scripts/01–04.js` to Figma's
`use_figma` Plugin-API tool; it resolves the CSS `color-mix()`/`calc()` math to concrete Figma
values so the worlds match. **Keep them in lockstep:** when the CSS changes, re-run the Figma
scripts; when Figma changes first, port the values back to the CSS. Full guide:
[figma/FIGMA-WORKFLOW.md](figma/FIGMA-WORKFLOW.md).

---

## 1. How to consume it in a product

A product ships **three shared files unchanged** + **one Layer-1 brand block**:

```html
<link rel="stylesheet" href="tokens.css">      <!-- Layers 0 + 2: never edit -->
<link rel="stylesheet" href="brands.css">       <!-- or just your own block -->
<link rel="stylesheet" href="components.css">    <!-- Layer 3: never edit -->
<html data-brand="yourproduct" data-mode="light"> <!-- one attribute themes all -->
```

Set `data-brand` to re-skin every component; set `data-mode="light|dark"` to flip
the scheme. **That is the entire integration.** Build screens from the component
classes in §4 — never hard-code a hex value.

---

## 2. Token architecture (4 layers)

| Layer | File | Scope | What it holds |
|-------|------|-------|---------------|
| **0 Primitives** | `tokens.css :root` | Shared, universal | Type-size scale, spacing ramp, breakpoints, container, weights, leading/tracking |
| **1 Brand** | `brands.css` (per `[data-brand]`) | **Per product** | Brand color ramp, signature, `--tint`, fonts, `--radius-unit`, motion, shadow |
| **2 Semantic** | `tokens.css` (derived) | Shared, computed | `--bg`, `--surface`, `--text*`, `--accent*`, `--border*`, status colors — for light & dark |
| **3 Components** | `components.css` | Shared patterns | Buttons, cards, forms, nav, modals… consume **only** Layer 0 + 2 |

Only **Layer 1** changes per product. Everything downstream re-generates from it.

### The clever part — one knob drives a whole subsystem

- **`--tint` + `--tint-amt`** → the entire neutral ramp `--n-0 … --n-950` via
  `color-mix`. A product tints all its greys toward its brand by editing one color.
- **`--radius-unit`** → every radius (`--radius-xs … --radius-2xl`) by ratio.
  `4px` = razor-sharp, `22px` = pillowy.
- **`--dur-scale`** → every duration (`--dur-fast/base/slow`). `<1` snappy, `>1` soft.
- **`--shadow-color` + `--shadow-strength`** → the whole elevation set (`--shadow-xs … xl`).
- **Brand ramp 50→950 + `--brand-contrast`** → accents, gradients, focus rings.

### Scales (Layer 0 — shared)

- **Type** — 1.250 major-third, 16px base: `--text-xs .75rem` → `--text-7xl 4.768rem`.
- **Spacing** — 4px base: `--space-1 .25rem` → `--space-10 6rem`.
- **Weights / leading / tracking** — `--weight-regular…bold`, `--leading-tight…relaxed`, `--tracking-tight…caps`.
- **Container** — `1180px`. **Breakpoints** — 960px / 600px (in `styleguide.css`).

### Semantic tokens (Layer 2 — reference these in product code)

`--bg --bg-subtle --surface --surface-raised --surface-sunken --overlay`
`--text --text-secondary --text-muted --text-on-accent --text-inverse`
`--border --border-strong --border-subtle --field-bg --field-border`
`--accent --accent-hover --accent-soft --accent-text --accent-gradient`
`--success --warning --danger --info` (+ `-bg` / `-fg` pairs) · `--focus-ring`

Each is remapped automatically for `[data-mode="dark"]`.

---

## 3. A product brand is one block (Layer 1)

```css
[data-brand="yourproduct"] {
  /* type — personality of the words */
  --font-display: "Your Display", sans-serif;
  --font-body:    "Your Body", sans-serif;
  --display-weight: 700;

  /* hero hue — brand ramp 50→950 (+ optional signature accent) */
  --brand-500: #ef8f12;            /* …plus 50–950 */
  --signature-500: #14b8a6;
  --brand-gradient: linear-gradient(120deg, #ffc14d, #ef8f12, #0d9488);
  --brand-contrast: #3a2208;       /* text colour that sits on the brand colour */

  /* neutral world — ONE knob tints every grey */
  --tint: #0e6b6b;  --tint-amt: 11%;

  /* feel — corners & motion */
  --radius-unit: 17px;             /* sharp≈4 · medium≈11 · round≈22 */
  --dur-scale:   1.1;              /* <1 snappy · >1 soft */
  --shadow-color: 23 56 56;        /* rgb channels of the elevation tint */
}
```

### Shipped example worlds (proof of range)

| Product | Type | Corners · Motion | Color world |
|---------|------|------------------|-------------|
| **3S Studio** (house) | Space Grotesk · Inter | medium · precise | cosmic indigo + shamrock green |
| **Trashure-Hunters™** | Baloo 2 · Nunito | round · bouncy | treasure-gold + tropical-teal, sandy neutrals |
| **Shomergency™** | Sora · Inter · Heebo | sharp · crisp | authority-navy + signal-gold, cool steel |
| **Milo™** | Quicksand · Nunito | pillowy · gentle | warm peach + sage, cream neutrals |
| **J8NIX™** | Oswald · Inter | razor · snappy | electric gold + crimson, charcoal |
| **Fairent · הוגן** | Heebo · Assistant | rounded · calm | justice-indigo + fair-green + gold, RTL (real `.ai` colours) |

Same `components.css`, six unmistakably different worlds. Toggle them live on the
[Framework page](https://3shamrocksstudio.github.io/3s-design-system/framework.html).
**Fairent** and **Shomergency** are the two worked examples mapping a real product
palette onto the semantic roles (see [INTEGRATION.md](INTEGRATION.md)).

---

## 4. Component library (Layer 3)

All token-driven, light/dark aware, in `components.css`:

- **Buttons** — `.btn` + `--secondary` `--ghost` `--danger` `--accent-fill`; sizes `--sm` `--lg`; `--icon` `--block`. 44px default target.
- **Cards** — `.card`, `--interactive`, `--accent`; `.card__media` `__title` `__body`.
- **Forms** — `.input` `.textarea` `.select` `.label` `.field` (+ `__hint` `__error`); `.checkbox` `.radio` `.switch`; `--error` state.
- **Badges / chips** — `.badge--neutral|accent|success|warning|danger|info` (color **+ dot + label**); `.chip`, `--selected`.
- **Nav** — `.navbar`, `.nav-link`; `.tabbar` `.tab`; `.segmented`.
- **Overlays** — `.modal` + `.modal-scrim`; `.sheet` + `__grabber`. `--overlay` token.
- **Feedback** — `.toast` (+ state variants); `.progress` / `.progress-ring`; `.empty` state.
- **Data** — `.list` / `.list-row`; `.avatar` (+ `--sm` `--lg` `--ring`, `.avatar-stack`); `kbd`, `.divider`.

Product code uses these classes and the Layer-2 tokens — nothing else.

---

## 5. Brand & logo rules (baked in)

Full detail in [BRAND_BOOK.md](BRAND_BOOK.md). The non-negotiables:

- **Logos LARGE and never boxed.** No plate, chip, backing, badge or **circle
  frame** — the wordmark sits directly on the page. The wordmark ships in **two
  real color versions** — dark-navy (`3shamrocks_black.png`) for light surfaces,
  light (`3shamrocks.png`) for dark; the live header swaps them by `data-mode`.
- **The studio logo is a fixed asset — NEVER fabricated.** Only the real files in
  `Brand-Assets/` (mirrored in `assets/`). Never AI-generate the studio mark.
- **Each product gets its own distinct brand** within the system (its own Layer-1
  world, and its own product logo — product logos *may* use the [Grok pipeline](GROK-PIPELINE.md)).
- **The monogram** (`3S_logo.png`) is its own app-icon artwork — used large for
  icons/favicons/avatars; never cropped to a circle.
- **Legal:** `© 2026 3Shamrocks Studio. All rights reserved.` Product names take ™.

---

## 6. Accessibility — WCAG AA, measured

The baseline is shared and non-negotiable. Contrast was **computed from the actual
token formulas** (house brand), not assumed:

| Pairing | Light | Dark |
|---------|-------|------|
| Body text on bg | **14.6:1** | **14.6:1** |
| Secondary text on bg | **7.5:1** | **8.0:1** |
| Muted text on surface | **5.6:1** | **5.3:1** ¹ |
| Text on accent button | **7.6:1** | **4.3:1** ² |

¹ Dark muted was lifted from `--n-400` (measured 4.17:1 — *failed*) to a 50/50
`--n-400`/`--n-300` mix (≥5.3:1 on every dark surface) in this version.
² ≥3:1 required for large text / UI components; passes.

Other guarantees: visible `--focus-ring` on every interactive element (never
removed) · controls ≥ **44×44px** · status conveyed by **color + dot + label**,
never color alone · `prefers-reduced-motion` collapses `--dur-scale` · real
semantic elements (`button`, `label`, `nav`) + `aria-*` state.

**Per-product check:** brand ramps are built so `-600/-700` (light) and
`-300/-400` (dark) hit AA. When authoring a new brand, re-run the contrast check
on its ramp before shipping.

---

## 7. File map

```
Design-System/
├── tokens.css        Layer 0 primitives + Layer 2 semantic (light/dark)
├── brands.css        Layer 1 example worlds (3s · trashure · shomer · milo · j8nix)
├── components.css    Layer 3 shared component patterns
├── styleguide.css    docs-site chrome only (NOT shipped to products)
├── index.html        Playbook (the live style guide home)
├── studio.html       3S Studio brand kit
├── framework.html    the method + live brand playground
├── figma.html        Figma channel page (the two-channel model, setup, scripts)
├── app.js            playbook behaviour (mode toggle, brand switch, ramps)
├── assets/           real logo files (3S_logo, 3shamrocks, 3shamrocks_black)
├── figma/            ← FIGMA CHANNEL (same v3.0, native in Figma)
│   ├── README.md         channel overview + connect steps
│   ├── FIGMA-SETUP.md    connect Figma's MCP (seat/cost answer, official links)
│   ├── FIGMA-WORKFLOW.md working across both channels (design ⇄ code)
│   └── scripts/          00-RUN-ORDER.md + 01-variables · 02-type-styles · 03-components · 04-starter-library (use_figma payloads)
├── tools/
│   └── grok-asset.py reusable Grok asset generator (see GROK-PIPELINE.md)
├── DESIGN-SYSTEM.md  ← this file
├── GROK-PIPELINE.md  asset generation workflow
└── BRAND_BOOK.md     brand, voice, logo & legal
```

---

## 8. Spin up a new product (recap)

1. **Define the brand** — audience, feeling, world; pick hue, type pairing, corner + motion feel.
2. **Author the Layer-1 block** — copy §3, set values, add `data-brand="x"`.
3. **Assemble the UI** — build from §4 components; they inherit the brand automatically.
4. **Generate the site** — same tokens drive the marketing site; product & site match by construction.
5. **Assets** — generate product imagery via the [Grok pipeline](GROK-PIPELINE.md); use the real studio logo.
6. **Verify & ship** — re-run the AA check on the brand ramp; logo large & unboxed; add the copyright line.

---

*The 3S build standard. The system, this doc, and the live style guide evolve together.*
