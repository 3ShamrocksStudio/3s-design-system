# 3S Workflow & Delivery Protocol

The studio's standing operating rules — how work is delivered and reviewed, not how
a brand looks (that's [BRAND_BOOK.md](BRAND_BOOK.md)) or how the system is built
([DESIGN-SYSTEM.md](DESIGN-SYSTEM.md)). These are **binding defaults**: follow them
unless Dave says otherwise for a specific task.

**Version 1.0 · © 2026 3Shamrocks Studio. All rights reserved.**

---

## The meta-rule (why this file exists)

> **Every time Dave corrects me and I agree, and it's relevant to design-system /
> workflow protocol, it gets written here — immediately, and applied to past and
> future work.** A correction is not "handled" until it's captured in this file.
> No agreed correction lives only in a chat transcript.

When a correction lands: (1) append it to the **Protocol rules** below (or sharpen an
existing rule), (2) add a dated line to the **Correction log**, (3) apply it to the
current task before moving on.

---

## Protocol rules

### P1 — Deliverables are reviewed via public GitHub Pages links, never localhost
Anything Dave is meant to **see, test, or review** (product, PoC, or mockup) is
delivered as a **public GitHub Pages URL**: `https://3shamrocksstudio.github.io/<repo>/`.
- The studio standard is a **public** repo under `3ShamrocksStudio`, Pages served from
  `main` / root. That is "like always."
- `localhost` / dev-server URLs are for **my own verification only** — never the thing
  I hand Dave. They don't work off my machine and die on sleep/reboot.
- A mockup that isn't yet deployed isn't "delivered." Deploy it (or say it's pending),
  then give the link.

### P2 — Every product design & mockup must hit the "Grok-level design" bar
No flat, placeholder-quality deliverables. Each mockup is premium and on-brand:
- Use the **[Grok asset pipeline](GROK-PIPELINE.md)** for hero / illustrative / texture
  art (backdrops, celebration art, etc.). Generate `--n 2–4`, pick the strongest.
- Inherit the product's **Layer-1 brand world** (type, color, corners, motion) and
  build from the shared components — never hard-coded, never generic.
- **Real logos are used as-is; the 3S studio mark is never fabricated.**
- The bar is the existing best work (e.g. the Chore Wars wheel board, the Fairent CBS
  board) — match or beat it.

### P3 — Design-gate before rebuilds
For a pivot or major new feature, present a tight **concept + a Grok-level mockup** for
approval **before** rebuilding the app. Build only after the gate is passed.

### P4 — Honesty in delivery
State outcomes plainly: deployed vs. pending, verified vs. assumed, real data vs.
placeholder. Never present localhost as a shareable link, or a guess as a fact.

### P5 — Studio copyright/credit is minimal — the Shomer standard (every product, identical)
The 3Shamrocks credit gets the **least focus on the page**: the smallest readable logo +
one small line, centered at the very bottom. **Identical size & style across all products.**
The reference implementation is the **Shomer app** (`Shomer/Core/shomer.html`):
- **Logo:** `3shamrocks.png` at **height 15px** (`width≈100 height=15`), in a subtle badge
  (`border-radius 7px`, hairline border, `opacity ~.95`). Surface tints to the product's
  theme (dark chip on dark, light chip on light) but the **size never changes**.
- **Copyright line:** `© 2026 3Shamrocks Studio · All rights reserved.` at **font-size 10.5px**,
  muted text color, letter-spacing .3px, centered.
- **Placement:** a single bottom `footer`, centered, low emphasis. No large logos, no hero
  placement, no plates/boxes beyond the tiny badge. It should be the quietest thing on screen.
- The studio mark is still the **real file, never fabricated** (ties to P2 + BRAND_BOOK logo rules).

---

## Correction log

| Date | Correction (Dave) | Rule |
|------|-------------------|------|
| 2026-06-22 | "Why not a github link like always?" — localhost links are not a deliverable; use public GitHub Pages. | **P1** |
| 2026-06-22 | "All must be grok level design." — every product mockup meets the premium Grok-asset bar. | **P2** |
| 2026-06-22 | "Every time you [did] things and I corrected you and you agreed = must be updated in workflow protocol." — established this file + the meta-rule. | meta-rule |
| 2026-06-23 | "All products' copyright line must be identical in size and style to Shomer — smallest readable logo, small bottom line, least focus." | **P5** |

---

*Part of the 3S foundation. Pairs with the [Design System](DESIGN-SYSTEM.md), the
[Brand Book](BRAND_BOOK.md), and the [Grok pipeline](GROK-PIPELINE.md). Living document —
grows every time a correction is agreed.*
