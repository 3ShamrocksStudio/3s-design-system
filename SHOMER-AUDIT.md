# SHOMER — DS-Compliance Audit (as-is, near launch)

A **constructive** audit of the canonical SHOMER app against the design system —
**where it already conforms, and the small harmonization gaps to close.** This is
**not a teardown.** SHOMER is near launch, it has its **own excellent, self-contained
token system** (it predates the shared `tokens.css`), and it is **strong exactly
where it matters most for a guardian app**: accessibility, RTL/Hebrew, the logo +
copyright rule. The items below are mostly **post-launch harmonization**, not
launch blockers.

**Audited:** `Shomer/Core/shomer.html` (single-file, ~5,772 lines; CSS in one
`<style>` block). Verticals (Forest / Beach / Nature) are re-skins of this Core.
**Date:** 2026-06-24 · **DS version:** 3.0

---

## Machine score

```
python3 tools/ds-audit.py Shomer/Core/shomer.html  →  53/100
```

**Read this in context.** The auditor measures conformance to the **shared
contract** (the `data-brand` integration path, ≥66% tokenisation vs ad-hoc,
light/dark). SHOMER predates that contract and uses its **own** in-file token
system, so it scores lower on *shared-system* checks while being genuinely solid
underneath. **6 of 9 checks are already green** — including the three hardest and
most important (focus, RTL, copyright). The score is the *harmonization runway*,
not a quality verdict.

| ✓ Conforms now | ✗ / — Gap to close |
|---|---|
| Real 3Shamrocks logo present | No `data-brand` contract (own system) |
| Exact `© 2026 3Shamrocks Studio` | 54% tokenised (target ≥ 66%) |
| Visible focus styles (`:focus-visible`, gold ring) | Dark-only (no light mode / `data-mode`) |
| ≥ 44px tap targets (mostly) | |
| `prefers-reduced-motion` **and** `prefers-contrast` | |
| Hebrew + RTL, first-class | |

---

## ✓ Where SHOMER already conforms (keep as-is)

1. **A real, documented token palette.** `:root` defines navy/gold/platinum/red/status colours, a text ramp, borders, radii (`--r4px…--r24`), and elevation (`--e1…--e4`) — self-labelled "DESIGN SYSTEM." **692 `var()` references** across the file: tokens are used pervasively, not decoratively.
2. **Fonts fully tokenised + correct RTL split.** `--font-main: Inter/Heebo`, `--font-heb: Heebo/Inter`, auto-applied via `[lang=he],[lang=ar]`. This matches the system's Hebrew approach.
3. **Accessibility is strong and system-level** — exactly the [RULES.md R1](RULES.md) bar: token-based gold focus ring (`button:focus-visible{outline:2px solid var(--g3)}`), a localised skip-link, **dense ARIA** (72 `aria-label`, 26 `aria-modal`, 24 `aria-labelledby`, roles throughout), **plus both `prefers-reduced-motion` and `prefers-contrast: high`** media queries. Few products clear this bar.
4. **RTL/Hebrew is first-class** ([RULES.md R5](RULES.md)): `<html lang="he" dir="rtl">`, real trilingual He/En/Ar copy, RTL-aware component rules, Latin chrome pinned LTR deliberately. This is a reference implementation.
5. **Logo + copyright follow the Shomer standard** ([RULES.md R2–R3](RULES.md)) — in fact SHOMER *is* the standard: `3shamrocks.png` at ~13px, low opacity, quiet centred footer (`.studio-credit`), exact `© 2026 3Shamrocks Studio`; the product's own SHOMER logo is the hero. The other products are told to match this.
6. **Coherent reusable component recipes** — the `.sheet`/`.sh-*` bottom sheets, card-pattern surfaces, `.chip`/`.tag` pills, gold/red CTAs all share a consistent visual language driven by the tokens.

## ✗ Gaps to close (small, mostly post-launch)

Ordered by value-to-effort. **None block launch.**

1. **Adopt the `data-brand="shomer"` contract** *(post-launch, ~1–2h).* The shared `[data-brand="shomer"]` block already exists in [`brands.css`](brands.css) and matches SHOMER's navy+gold world. Re-pointing the in-file vars at the shared tokens (or just adding the attribute + aliasing) makes Forest/Beach/Nature re-skins a one-line hue change instead of a fork. **Biggest long-term win.**
2. **Lift tokenisation past 66%** *(incremental).* 327 raw hex + 284 raw `rgba()` still leak past tokens. Two concrete, safe consolidations:
   - The **gold gradient** `linear-gradient(135deg,#C09020,#E0A828,#F5C840)` is duplicated inline in **5+ places** → make it one `--grad-gold` token.
   - **Crime/event colours** exist twice (raw hex at lines ~109–113 **and** as scoped `--tc/--tb` vars) → collapse to one set. Removes a whole parallel colour system.
3. **Add a spacing + type scale** *(incremental, cosmetic-safe).* Padding/margin/gap and every `font-size` are ad-hoc px. Introducing `--space-*` and `--fs-*` aliases (even mapped to current values) makes future restyling global instead of find-and-replace. Low urgency.
4. **Route shadows through `--e1…--e4`** *(incremental).* The elevation tokens exist but most `box-shadow`s are written inline. Harmonise opportunistically.
5. **Light mode is optional for SHOMER.** Dark-navy is a deliberate, correct identity choice for a guardian app — **not a defect.** If a light mode is ever wanted (e.g. daytime/high-glare field use), the shared `data-mode` machinery is ready. Treat as a feature decision, not a compliance gap.
6. **Minor tap-target sweep** *(quick).* A few controls fall under 44px (e.g. sheet close `.sh-x` 30px, small language pills). Bump to ≥44px or enlarge hit area.

---

## Launch verdict

**SHOMER is launch-ready on every rule that matters for a safety product** —
accessibility, RTL, logo/copyright, reduced-motion, high-contrast. Its lower
*shared-contract* score reflects that it was built **before** the shared token
files and runs its own equivalent system, not that it's low quality. Recommended
sequence: **ship as-is**, then take items **#1 → #2** in the first post-launch
harmonization pass so the Nature verticals inherit cleanly. Re-run
`ds-audit.py` after #1+#2 — that alone should clear the **≥ 70** bar, with the
type/spacing aliases taking it toward **90**.

*Constructive audit · part of the 3S design-system enforcement set.
© 2026 3Shamrocks Studio. All rights reserved.*
