# scripts/ — 3SDS → Figma build payloads (run order + docs)

These are the JavaScript payloads that recreate **3S Design System v3.0** inside Figma as the
**source of truth**. Each file is a self-contained `(async () => { … })()` using only the
**Figma Plugin API** (`figma.*`) and async — so it runs identically whether passed to the
official **`use_figma`** MCP tool, pasted into a Figma dev-plugin `code.js`, or sent through a
community write-bridge MCP. See `../FIGMA-SETUP.md` for connecting the server.

## How to run each one
After Figma MCP is connected, for each file **in order**, tell the agent to call **`use_figma`**
with that file's body as the JavaScript to execute. (If `use_figma` takes a `code`/`script`
string param, pass the whole file contents.) The agent will read the file from this folder and
hand it over. Each script `figma.notify`s on success and logs a summary.

> Do it in a **single Figma Design file** — ideally a fresh one named **"3SDS — Library v3.0"**
> (the agent can `create_new_file`). Run top to bottom; later scripts read the variables the
> first one created.

| # | File | What it creates | Depends on |
|---|------|-----------------|------------|
| 1 | `01-variables.js` | **The core.** Two variable collections: `3SDS / Primitives` (type sizes, spacing, weights, leading, tracking) and `3SDS / Theme` (every semantic color role + brand ramp + resolved radius scale) across **6 brands × Light/Dark = 12 modes**. Resolves the CSS `color-mix()`/`calc()` math to concrete Figma values. | — |
| 2 | `02-type-styles.js` | The 1.250 type scale as named **text styles** (Display/H1–H4, Body, Label, Eyebrow, Button, Code). Defaults to Inter; brand display fonts noted per style. | 1 (sizes) |
| 3 | `03-components.js` | Core **components + variant sets**, every fill/stroke/radius/padding **bound to the Theme variables**: Button (Style×Size), Badge (Tone), Field, Select, Card, Switch, Checkbox, Avatar, Toast. On a `3SDS — Components` page. | 1 |
| 4 | `04-starter-library.js` | Library **shell**: a Cover page + a `3SDS — Tokens` specimen board (color swatches + type scale) that re-skins live when you switch its Theme mode. | 1 |

## The big idea (so the output makes sense)
- **Switch brand/theme = switch a frame's Theme mode.** Select any frame (or page) → right
  panel → **Layer → (the Theme collection mode dropdown)** → pick e.g. *Shomer Dark*. Every
  bound component instance re-skins instantly. That's the v3.0 "one block per product" promise,
  native in Figma.
- **Designers bind to semantics, never primitives** — same rule as the CSS (`var(--accent)`,
  not `var(--brand-600)`). The components already do this.
- **Fidelity notes (intentional):** Figma variables can't hold `color-mix()`/gradients, so (a)
  neutrals, dark-mode translucent borders, and state backgrounds are **pre-resolved** to
  concrete colors/alpha by `01`; (b) `--accent-gradient` and `--brand-gradient` aren't
  variables — apply them as a shared **gradient style** (2-stop, brand-500 → signature-500);
  (c) brand **display fonts** must be enabled in the file to swap from the Inter default; (d)
  dark-mode **state colors** use the DS dark defaults (brand light-state overrides apply in
  light only), matching the v3.0 dark block.

## Re-running / resetting
Scripts create fresh collections each run. To rebuild cleanly, delete the existing
`3SDS / Primitives` and `3SDS / Theme` collections (and the `3SDS —` pages) first, then run
`01 → 04` again.

## Source of truth these mirror (verbatim values)
The **code channel** of this same repo — `../../tokens.css`, `../../brands.css`,
`../../components.css` (v3.0 · LOCKED CANONICAL). These scripts are the **Figma channel** of one
3SDS: if the CSS changes, re-run `01`/`03` so Figma stays in lockstep; if Figma changes first,
port the values back to the CSS in the same pass.
