# 3Shamrocks Studio — Design System

The single source of truth every 3S product (apps + websites) inherits.
Code-as-design: the system **is** code — CSS custom-property tokens plus
reusable HTML/CSS components — rendered as a live, approvable style guide.

🟢 **Live style guide:** https://3shamrocksstudio.github.io/3s-design-system/
📘 **Brand Book:** [BRAND_BOOK.md](BRAND_BOOK.md)

---

## What's inside

| File | Purpose |
|------|---------|
| `tokens.css` | Design tokens — primitives, semantic (light/dark) + per-product accent themes |
| `components.css` | Core components: buttons, cards, forms, nav/tab bar, modals/sheets, badges, toasts, lists, avatars, progress, empty states |
| `styleguide.css` | Chrome for the live style-guide site (not shipped to products) |
| `index.html` | The live, rendered style guide — light/dark toggle + 5 product themes |
| `BRAND_BOOK.md` | Written guidelines: voice, color psychology, type, logo rules, accessibility, do's & don'ts |
| `assets/` | Logo + monogram PNGs |

## Use it in a product

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components.css">

<html data-theme="th" data-mode="dark">
  <button class="btn">Inherits the system, themed orange, dark mode</button>
</html>
```

- `data-mode` = `light` | `dark`
- `data-theme` = `3s` | `th` | `shomer` | `tend` | `j8nix`

Never hard-code hex in product code — build on the semantic tokens
(`--bg`, `--surface`, `--text`, `--accent-500`, `--success`, …) so theming and
light/dark work automatically.

## The system at a glance

- **Brand:** cosmic indigo (`#5f4fcc`) + shamrock green (`#52cc7a`)
- **Neutrals:** navy-tinted slate ramp (`#fff → #0a0f1c`)
- **Semantics:** success/emerald · warning/amber · danger/rose · info/sky — all distinct
- **Fonts:** Space Grotesk (display) · Inter (UI) · Heebo (Hebrew) · JetBrains Mono (code)
- **Product themes:** TH/orange · Shomer/gold · Tend/clay · J8NIX/gold-navy

## Develop locally

It's static — open `index.html`, or:

```bash
python3 -m http.server 8080   # then visit http://localhost:8080
```

## Versioning

Semantic-ish. `v1.0` is the foundation. Token names are a public contract —
add tokens freely; renaming/removing is a breaking change.

---

© 2026 3Shamrocks Studio. All rights reserved.
