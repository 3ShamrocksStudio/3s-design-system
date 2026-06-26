# Changelog — 3Shamrocks Studio Design System

Semantic-ish versioning. **Minor** = additive (new token, new brand block, new
component). **Major** = a breaking change to a Layer-2 semantic token name (forces
every product to update). The tokens contract is **locked**; changes go here.

© 2026 3Shamrocks Studio. All rights reserved.

---

## 3.1.0 — 2026-06-26 · "Chore Royale brand"

Additive: a new product world joins the framework. No Layer-0/2 token values changed.

**Added**
- **`[data-brand="choreroyale"]`** in [`brands.css`](brands.css) — **Chore Royale™**, the family
  chore game show. Hero hue **royale violet** (`--brand-500:#7a30dc`), signature **game-show gold**
  (`--signature-500:#f59e0b`), **Fredoka** display + **Nunito** body, `--radius-unit:16px` (round),
  `--dur-scale:1.1` (bouncy), violet-tinted neutrals, dark-mode tint override.
- AA **measured** on the new ramp: white-on-accent **7.99** (light, brand-600) / **4.84** (dark,
  brand-400); accent-text **9.26**; gold is a fill/glyph signature only (dark text on gold **9.37**),
  never text-on-light. Status hues kept at the shared AA-safe baseline (gold ≠ a state colour).
- First product to ship the framework as a **single-file PWA**: the three layers are inlined as
  distinct labelled `<style>` sections per [INTEGRATION.md](INTEGRATION.md), `data-brand` +
  `data-mode` on the root, light **and** dark. Scored with [`tools/ds-audit.py`](tools/ds-audit.py).

---

## 3.0.1 — 2026-06-25 · "Figma channel"

The 3SDS becomes a **multi-channel** source of truth. No token values changed — this is purely
additive: a second, synced channel of the *same* v3.0 system.

**Added**
- **[`figma/`](figma/) — the Figma channel.** `use_figma` (Figma Dev Mode MCP) build scripts that
  recreate v3.0 natively in Figma: `01-variables.js` (the semantic-token **variables** — two
  collections, 6 brands × Light/Dark = 12 modes, CSS `color-mix()`/`calc()` resolved to concrete
  values), `02-type-styles.js`, `03-components.js` (Button/Badge/Field/Select/Card/Switch/Checkbox/
  Avatar/Toast, bound to the variables), `04-starter-library.js`, and `00-RUN-ORDER.md`.
- **[`figma/FIGMA-SETUP.md`](figma/FIGMA-SETUP.md)** — connect steps + the seat/cost answer
  (Full seat to write shared files; write feature free during beta) with official Figma doc links.
- **[`figma/FIGMA-WORKFLOW.md`](figma/FIGMA-WORKFLOW.md)** — design ⇄ code doctrine across both channels.
- **`figma.html`** — first-class site page documenting the two-channel model (added to the top nav).
- DESIGN-SYSTEM.md §0 "Two channels, one source of truth"; lockstep rule (CSS change → re-run
  scripts; Figma-first change → port back to CSS).

> Code and Figma are now **two renderings of one truth**, versioned together. Status: build-side
> ready; connecting the Figma MCP is the remaining (manual) access step.

---

## 3.0.0 — 2026-06-24 · "Strict & Enforced"

The release that makes the system a **provably-inherited source of truth**.

**Added**
- **`tools/ds-audit.py`** — dependency-free compliance auditor. Scores any product
  HTML/CSS for tokenisation, the `data-brand` contract, logo + copyright, focus,
  tap targets, RTL/Hebrew, reduced-motion. CI-ready (`--strict`, non-zero exit).
- **[COMPLIANCE.md](COMPLIANCE.md)** — the one-page gate every product passes before "done."
- **[RULES.md](RULES.md)** — the hard rules consolidated (AA, logo/©, RTL, one-block, two-gate delivery).
- **[INTEGRATION.md](INTEGRATION.md)** — clean-inheritance guide for Fairent / Ezra / SHOMER Nature.
- **[SHOMER-AUDIT.md](SHOMER-AUDIT.md)** — constructive as-is audit of the flagship (53/100, 6/9 green; harmonization runway, not a teardown).
- **[compliance.html](compliance.html)** — live, versioned compliance page: the checklist, a **live in-browser auditor** (paste code → score), the per-brand **measured AA table**, and the **"how each product applies it"** gallery.
- **`[data-brand="fairent"]`** — worked example mapping Fairent's real `.ai` palette
  (justice-indigo `#312783` + fair-green `#95c11f` + gold) onto the semantic roles; Heebo/Assistant, RTL.
- **Role aliases** `--safe`/`--caution` (≡ success/warning) so the studio's role vocabulary reads true.

**Changed / fixed**
- **AA hardening:** measured every shipped brand's accent pairs.
  - Trashure `--brand-contrast` darkened `#3a2208 → #301a06` (4.43 → **4.9:1**).
  - Milo `--brand-600` deepened `#d44b2c → #cf4324` (light button 4.34 → **4.69:1**).
  - Documented Milo's pastel edge case honestly: white text can't sit AA on peach
    fills — pastel brands use dark label text on light accents (disclosed, not hidden).
- Tokens header marked **LOCKED CANONICAL** with an explicit change policy.

**Measured AA (accent pairs, computed from token values)**

| Brand | btn text /light | accent-text /light | btn text /dark | accent-text /dark |
|---|---|---|---|---|
| 3S Studio | 7.55 | 9.65 | 4.27 | 5.26 |
| Trashure | 4.90 | 5.33 | 7.55 | 9.27 |
| **Shomergency** | **9.96** | **12.21** | **5.16** | **4.83** |
| Milo | 4.69 | 6.16 | dark-label¹ | 7.46 |
| J8NIX | 4.58 | 6.30 | 9.23 | 9.03 |
| **Fairent** | **12.01** | **13.65** | **6.34** | **4.47²** |

¹ Milo dark filled buttons use dark label text on the peach accent (white fails on
pastel by nature). ² Fairent dark accent-text sits at the AA line on the deepest
surface; ≥4.5 on standard surfaces.

---

## 2.1 — 2026-06-19 · "Logos large, AA dark fix, Grok pipeline"
- Logos large & unboxed; dark-muted text lifted to clear AA; Grok asset pipeline + foundation docs.

## 2.0 — 2026-06-17 · "Brand-per-product method"
- Reframed from one imposed look to a themeable token architecture (a method, not a skin).

## 1.0 — 2026-06-16 · "First system"
- Tokens, components, brand book, live style guide.
