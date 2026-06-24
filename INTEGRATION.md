# INTEGRATION GUIDE — inherit the system cleanly

How the next products (**Fairent · Ezra · SHOMER Nature**) — and any product
after — adopt the design system so they *provably* inherit it. Fifteen-minute
wire-up; the [compliance gate](COMPLIANCE.md) does the proving.

**Version 3.0 · © 2026 3Shamrocks Studio. All rights reserved.**

---

## 0 · The whole contract in four lines

```html
<link rel="stylesheet" href="tokens.css">      <!-- Layers 0+2 · never edit -->
<link rel="stylesheet" href="brands.css">       <!-- or just YOUR one block -->
<link rel="stylesheet" href="components.css">    <!-- Layer 3 · never edit -->
<html data-brand="yourproduct" data-mode="light">
```

Set `data-brand` → every component re-skins. Set `data-mode` → light/dark flips.
Build screens from the [component classes](DESIGN-SYSTEM.md#4-component-library-layer-3).
**Never hard-code a colour.** That's it.

> Single-file PWA? Inline the three CSS files into one `<style>` block — but keep
> them as distinct, labelled sections so the contract stays legible and auditable.

---

## 1 · Author your Layer-1 brand block

A complete brand is **one block**. Copy any in [`brands.css`](brands.css), rename
the selector, map **your** palette onto the roles:

```css
[data-brand="yourproduct"] {
  --font-display: "Your Display", sans-serif;
  --font-body:    "Your Body", sans-serif;
  --font-hebrew:  "Heebo", sans-serif;        /* if you ship Hebrew */

  --brand-50 … --brand-950: /* your hero hue ramp */;
  --signature-500: /* optional 2nd colour */;
  --brand-gradient: linear-gradient(120deg, …);
  --brand-contrast: #fff;     /* text colour that sits ON your brand colour */

  --tint: #…;  --tint-amt: 9%;   /* ONE knob tints every neutral */
  --radius-unit: 11px;           /* sharp≈4 · medium≈11 · round≈17 · pillowy≈22 */
  --dur-scale: 1;                /* <1 snappy · >1 soft */
  --shadow-color: 16 23 41;      /* rgb channels of the elevation tint */
}
```

**Fairent is the worked reference** — its real `.ai` palette (justice-indigo
`#312783` + fair-green `#95c11f` + gold) mapped onto the roles, Heebo/Assistant,
RTL. **Shomergency** is the second (authority-navy + signal-gold, Hebrew-ready).
Both live in [`brands.css`](brands.css) and on the
[compliance page gallery](compliance.html).

---

## 2 · Per-product playbook

### Fairent · הוגן  *(next — partly there)*
- Block already authored: `[data-brand="fairent"]`. **Action:** add `data-brand="fairent"` to the root and migrate the inline `--brand-*`/role vars to reference the shared `tokens.css` so the audit's `data-brand` + tokenisation checks go green. Already passes AA, RTL, logo, ©, focus. Add `prefers-reduced-motion`.

### Ezra (senior helper)  *(plain-Hebrew, large-type, GUIDE-ME)*
- Author `[data-brand="ezra"]`: a calm, high-legibility palette; **bump the base type scale** (seniors) — Ezra is the product that may push a larger `--text-base` and `--radius-unit`; capture any new need back into the system (Ezra is a living template, per [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md)).
- RTL + Heebo mandatory. Contrast target: exceed AA (aim AAA where feasible).

### SHOMER Nature (Forest / Beach / Wildlife verticals)
- These are **re-skins of the Shomer Core**. **Action:** they inherit `[data-brand="shomer"]` and override only the hue + imagery per vertical (forest-green, marine-teal). Do **not** fork the component layer. Each vertical = a sub-brand block (`shomer-forest`, `shomer-beach`) changing the ramp + `--tint`, nothing else.
- Carry the same RTL, logo/© footer, and accessibility baseline as Shomer.

---

## 3 · Prove it

```bash
python3 tools/ds-audit.py path/to/yourproduct.html      # score + per-check report
python3 tools/ds-audit.py --strict path/to/yourproduct.html   # CI gate: needs ≥ 90
```

Then walk the [COMPLIANCE.md](COMPLIANCE.md) checklist and file the score with the
launch. A product isn't "done" until it scores **≥ 90** and every box is ticked.

---

## 4 · The five mistakes (don't)

1. **Editing `tokens.css` / `components.css` per product.** Override via your Layer-1 block only.
2. **Raw hex in component code.** Map the colour into a role once; reference the role.
3. **Forking components** instead of theming them. Same components, different world.
4. **Faking or boxing the studio logo.** Real files, surface-matched, quiet on products ([RULES.md R2–R3](RULES.md)).
5. **Shipping Hebrew without `dir="rtl"` + logical properties.**

*The system, the products, and this guide evolve together.*
