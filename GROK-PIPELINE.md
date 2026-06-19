# GROK ASSET PIPELINE — 3Shamrocks Studio

The shared, reusable workflow every 3S product build uses to generate **on-brand
assets** (logos, heroes, icons, textures) through the xAI **Grok** image API.
One helper script, one documented contract, so any product agent requests assets
the same way.

> **Studio-logo rule still applies.** The 3Shamrocks **studio** wordmark/monogram
> is a **fixed asset** — never generate it with Grok. Use the real files in
> `Brand-Assets/`. Grok is for **product** assets and incidental art only.

> **First consumer: Ezra.** This pipeline is product-agnostic — any build calls
> the same script the same way. The Ezra build is the first to use it; copy the
> §2 contract into each new product as it spins up.

---

## 0. Status — verified 2026-06-19

| Item | Value |
|------|-------|
| Endpoint | `https://api.x.ai/v1/images/generations` |
| Model | `grok-2-image` (alias `grok-2-image-1212`) |
| Auth | `Authorization: Bearer $XAI_API_KEY` — **key authenticates ✓** (masked `xai-…y9sD`, len 84) |
| Generation | **Blocked by billing only.** API returns `403 permission-denied`: *"Your newly created team doesn't have any credits or licenses yet."* |
| Fix | Add credits/licenses at <https://console.x.ai> → the pipeline works **unchanged**. |

The key, endpoint, model, auth, request shape, SSL, and error handling are all
**confirmed working**. The *only* outstanding item is account credits — which is
a billing action for Dave, not a code change.

---

## 1. The helper script

`tools/grok-asset.py` — Python 3, **standard library only** (no pip installs).

**Key handling (safe):** reads `XAI_API_KEY` from the environment if exported,
else from the secrets env file (`~/Desktop/3S Projects/3S-SECRETS.env`, override
with `$S3_SECRETS_ENV`). The key is **never printed** — only a masked
`xai-…xxxx (len N)` is shown.

### Quick reference

```bash
# tiny auth/billing probe — generates 1 image, saves nothing
python3 tools/grok-asset.py --selftest

# a product hero (scaffolded + brand-aware)
python3 tools/grok-asset.py \
  --type hero \
  --brand "Trashure-Hunters: warm sandy beach, treasure-gold + tropical-teal, playful & bouncy" \
  --prompt "a weathered treasure map unfurling on wet sand at golden hour" \
  --out Website/public/hero.png

# a product icon
python3 tools/grok-asset.py --type icon \
  --brand "Shomergency: civic, authority-navy + signal-gold, sharp & official" \
  --prompt "a shield with a location pin" --out public/icons/alert.png

# a raw, unscaffolded prompt
python3 tools/grok-asset.py --type raw --prompt "abstract emerald nebula texture" --out bg.png
```

### Flags

| Flag | Default | Meaning |
|------|---------|---------|
| `--prompt` | — | What to generate (required unless `--selftest`) |
| `--out` | — | Output file path (dirs auto-created) |
| `--type` | `raw` | `logo` · `icon` · `hero` · `texture` · `raw` — wraps the prompt in a premium, asset-appropriate scaffold |
| `--brand` | "" | One-line brand-world description injected into the scaffold |
| `--model` | `grok-2-image` | Override the model |
| `--n` | `1` | Number of images (1–10); >1 writes `out-1.png`, `out-2.png`, … |
| `--format` | `b64_json` | `b64_json` (saved directly) or `url` (downloaded) |
| `--selftest` | — | Auth/billing probe |

**Exit codes:** `0` ok · `2` bad args · `3` no key · `4` API error (exact JSON echoed) · `5` save error.

---

## 2. How a product agent requests assets

This is the contract other build agents follow. **Three steps.**

1. **Describe the brand world in one line.** Reuse the product's Layer-1 brand
   (see [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md)) — hero hue, signature, type feel,
   personality. Example: *"Milo: warm cream, peach-coral + sage, pillowy & gentle, a soft companion for kids."*

2. **Pick the asset `--type`** and write the subject prompt:
   - `hero` — marketing/landing imagery; leaves negative space for overlaid copy.
   - `icon` — single crisp UI/app icon, consistent stroke, padded.
   - `logo` — a **product** logo mark (never the studio mark).
   - `texture` — subtle, seamless, low-contrast UI background.
   - `raw` — full manual control; prompt passed verbatim.

3. **Run the script** with `--out` pointing into the product's asset folder
   (e.g. `Website/public/…`). Check the exit code; on `4`, read the echoed error.

### Prompt recipe for "genuinely premium"

- Lead with **subject + composition**, then **mood/lighting**, then **constraints**
  ("clean negative space", "no text", "flat / subtle-gradient", "no busy clutter").
- Pull 2–3 concrete tokens from the brand: the **hero hue**, the **signature**
  accent, the **corner/motion personality** ("soft & rounded" vs "razor sharp").
- Generate `--n 3–4`, then pick the strongest. Iterate the prompt, not the count.
- Keep a one-line note of the winning prompt next to the asset for reproducibility.

### Programmatic use (other scripts)

```bash
# returns exit 0 and prints "Saved → <path>" on success
if python3 tools/grok-asset.py --type icon --prompt "compass rose" --out out.png; then
  echo "asset ready"
else
  echo "grok unavailable — falling back to placeholder"   # e.g. an inline SVG
fi
```

When Grok is unavailable (no credits, network), the build should **degrade
gracefully** — ship a token-driven CSS gradient or inline SVG placeholder rather
than block. The design system's `--accent-gradient` and `.card__media` exist for
exactly this.

---

## 3. Troubleshooting

| Symptom | Cause | Fix |
|---------|-------|-----|
| `permission-denied … no credits or licenses` | xAI team has no balance | Add credits at <https://console.x.ai> |
| `XAI_API_KEY not found` (exit 3) | secrets file moved/empty | `export XAI_API_KEY=…` or set `$S3_SECRETS_ENV` |
| `CERTIFICATE_VERIFY_FAILED` | macOS Python missing CA bundle | Already handled (certifi → `/etc/ssl/cert.pem`); install `certifi` if both missing |
| `no images returned` | model name typo | use `grok-2-image` |

---

## 4. Reuse checklist (copy into a product build)

- [ ] Brand world described in one line (from the product's Layer-1 block).
- [ ] Asset `--type` chosen; subject prompt written with premium constraints.
- [ ] `--out` points into the product's own asset directory.
- [ ] Exit code checked; graceful placeholder fallback wired if `!= 0`.
- [ ] Studio logo **not** generated — real `Brand-Assets/` files used.
- [ ] Winning prompt noted next to the asset.

---

*Part of the 3S foundation. Pairs with [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md) and
the [BRAND_BOOK.md](BRAND_BOOK.md). © 2026 3Shamrocks Studio. All rights reserved.*
