# 3Shamrocks Studio — Brand & Product Playbook

**Not one look forced on every product — a method.** The studio builds a
distinct brand per product, then generates that product's UI, layout and website
*from* its brand. This repo holds the two halves that make that repeatable.

🟢 **Live playbook:** https://3shamrocksstudio.github.io/3s-design-system/
📘 **Brand Book:** [BRAND_BOOK.md](BRAND_BOOK.md)

| Page | What it is |
|------|-----------|
| [index.html](index.html) | **Playbook** — the method, the 4-layer architecture, and the "same components, different worlds" proof gallery |
| [studio.html](studio.html) | **3S Studio Brand Kit** — the studio's *own* identity (logo, palette, type, voice) for the studio website |
| [framework.html](framework.html) | **Brand → Product Framework** — themeable token architecture, a live brand-switcher playground, accessibility baseline, and the spin-up recipe |

## Files

| File | Purpose |
|------|---------|
| `tokens.css` | The token **architecture** — Layer 0 primitives, the Layer 1 brand knobs, Layer 2 semantic mapping (light/dark). Imposes **no** palette. |
| `brands.css` | Example **brand worlds** — one Layer-1 block each for `trashure`, `shomer`, `milo`, `j8nix` (3S house lives in `tokens.css`). |
| `components.css` | Shared **component patterns** (Layer 3) — consume only semantic tokens. |
| `styleguide.css`, `app.js` | The docs-site chrome and behaviour (not shipped to products). |
| `BRAND_BOOK.md` | The written guidelines. |
| `assets/` | Logo + monogram. |

## How a product uses it

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components.css">
<!-- plus this product's own Layer-1 brand block -->

<html data-brand="trashure" data-mode="dark">
  <button class="btn">Treasure-gold, round, bouncy — its own world</button>
</html>
```

- `data-brand` selects the product's world (or omit for the 3S house brand).
- `data-mode` = `light` | `dark`.
- Product code references **semantic tokens** (`--bg`, `--surface`, `--text`,
  `--accent`, `--success`…), never primitives or hex.

## Spin up a new product brand

Copy one `[data-brand]` block, set the knobs (brand ramp, `--tint`,
`--font-display`/`--font-body`, `--radius-unit`, `--dur-scale`), add
`data-brand="x"` to the root. The whole UI re-generates — no component CSS
changes. Full recipe in [framework.html](framework.html) and the Brand Book.

## What's actually shared across products

The token **architecture**, the component **patterns**, the **accessibility**
baseline (WCAG AA), and the **logo + copyright** rules. *Not* a palette, type, or
look — those are per-product.

## Develop locally

```bash
python3 -m http.server 8137   # then open http://localhost:8137
```

---

© 2026 3Shamrocks Studio. All rights reserved.
