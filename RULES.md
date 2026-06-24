# HARD RULES — the non-negotiables

The studio's binding constraints. A brand world can be anything (that's the
point of the [framework](DESIGN-SYSTEM.md)) — but these rules hold across
**every** product, regardless of look. Breaking one is a defect, not a style
choice.

**Version 3.0 · binding · © 2026 3Shamrocks Studio. All rights reserved.**
Enforced by [COMPLIANCE.md](COMPLIANCE.md) + [`tools/ds-audit.py`](tools/ds-audit.py).
Workflow rules mirror [WORKFLOW-PROTOCOL.md](WORKFLOW-PROTOCOL.md).

---

## R1 · Accessibility is WCAG AA, measured

- **Contrast:** body/normal text **≥ 4.5:1**, large text (≥ 24px, or ≥ 18.66px bold) and UI components **≥ 3:1** — in **both** light and dark. Numbers are **computed from the actual token values**, never eyeballed.
- **Focus:** every interactive element shows a visible `--focus-ring`. `outline:none` without a replacement is forbidden.
- **Targets:** interactive controls are **≥ 44×44px**.
- **Beyond colour:** status is colour **+ icon/dot + label**. Errors pair red with text.
- **Motion/contrast prefs:** `prefers-reduced-motion` collapses `--dur-scale`; honour `prefers-contrast: high` where it applies.

> Per-brand: ramps are built so `-600/-700` (light) and `-300/-400` (dark) hit AA.
> Re-run the contrast check on any new brand ramp before shipping. The shipped
> example worlds are measured in [CHANGELOG.md](CHANGELOG.md) / the live AA table.

## R2 · Logos are real, and used as-is

- **Only the real studio files** — `3shamrocks.png` (light wordmark) and `3shamrocks_black.png` (dark wordmark) and `3S_logo.png` (monogram). **Never fabricated, AI-generated, recoloured, stretched, or boxed into a circle.**
- **Surface-matched colour version:** dark wordmark on light surfaces, light wordmark on dark surfaces — swapped by `data-mode`.
- **Two contexts, two treatments:**
  - On the **studio's own surfaces** (this DS site, the 3S studio website) the wordmark may appear **large and unboxed** — the studio presenting itself.
  - On a **product** (Shomer, Fairent, …) the studio credit is **quiet and minimal** — the *product's own* logo is the hero (product logos *may* use the [Grok pipeline](GROK-PIPELINE.md); the studio mark never does).

## R3 · Copyright is exact and minimal — the Shomer standard

Identical on every product. Reference implementation: `Shomer/Core/shomer.html`.

- **Logo:** `3shamrocks.png` at **~13–15px height**, low opacity (~.6), in a subtle footer badge. Size never changes between products.
- **Line:** **`© 2026 3Shamrocks Studio. All rights reserved.`** at ~10.5px, muted, centred. (Short-form `© 2026 3Shamrocks Studio` is acceptable where space is tight.)
- **Placement:** a single centred bottom footer — the quietest thing on the page. No hero placement, no large studio logo on a product.
- Product names take **™** on prominent use.

## R4 · One brand block, nothing else

A product ships the shared `tokens.css` + `components.css` **unchanged** and adds
**one** Layer-1 `[data-brand]` block. Colour, type, corners, motion all derive
from that block. **No editing the shared files. No raw hex in component code.**
Reference the semantic roles (`--bg --surface --text* --accent* --safe --caution
--danger --info …`), never the primitives or literals.

## R5 · RTL/Hebrew is first-class where Hebrew ships

`dir="rtl"` + `lang="he"`, a Hebrew font token (Heebo/Assistant), and **logical
properties** (`margin-inline`, `inset-inline-*`) so layouts mirror correctly.
Trilingual products (He/En/Ar) keep Arabic RTL too.

## R6 · Mockup-first, two-gate delivery

1. **Design gate:** for a pivot or major feature, a **Grok-level concept mockup** is approved **before** the rebuild.
2. **Delivery gate:** the thing Dave reviews is a **public GitHub Pages URL** (`https://3shamrocksstudio.github.io/<repo>/`), never localhost. State deployed-vs-pending and verified-vs-assumed plainly.

---

## Correction log (mirrors WORKFLOW-PROTOCOL.md)

| Date | Correction | Rule |
|------|-----------|------|
| 2026-06-22 | Use public GitHub Pages links, not localhost. | R6 |
| 2026-06-22 | Every mockup meets the premium Grok-level bar. | R6 |
| 2026-06-23 | Studio credit identical & minimal across products (Shomer standard). | R3 |
| 2026-06-24 | DS made strict/enforced: tokens + components + rules locked v3.0; compliance checklist + auditor added; AA measured per-brand. | R1–R4 |

*Living document — grows every time a correction is agreed.*
