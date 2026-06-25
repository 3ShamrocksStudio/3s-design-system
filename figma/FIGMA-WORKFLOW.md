# FIGMA-WORKFLOW.md — How 3Shamrocks works across both channels

Customized to us and the 3SDS doctrine — **Spectacular · Superb · Streamline**. The 3SDS is
**one source of truth in two synced channels — code and Figma** — both versioned together (v3.0)
in this repo. One loop: **3SDS (code ⇄ Figma) → product/screen design → dev handoff (design ⇄ code)**,
fluid in both directions.

```
  CODE channel: tokens.css / brands.css / components.css   ← the canonical contract (this repo)
                 │  (mirrored 1:1 into the Figma channel by figma/scripts/01–04 via use_figma)
                 ▼
   ┌─────────────────────────────┐
   │  3SDS — Library v3.0 (Figma) │  ← Variables + Text Styles + Components, published Library
   └─────────────────────────────┘
                 │ subscribe
                 ▼
   ┌─────────────────────────────┐
   │  Product files (Shomer,      │  ← screens built from library instances; switch Theme mode
   │  Fairent, Milo, TALIAZ…)     │     to wear that brand's world
   └─────────────────────────────┘
                 │ Dev Mode + get_design_context / Code Connect
                 ▼
            code (back to the same tokens/components)
```

---

## The three S's, applied to Figma

**SPECTACULAR — the work looks like a different world per brand.**
- Every product is *one Theme mode*, not a re-draw. Build a screen once with library
  components, then switch the frame's **Theme mode** (3S / Shomer / Milo / Trashure / J8nix /
  Fairent × Light/Dark) to see it fully re-skinned. If a screen only looks right in one brand,
  it's bound to a primitive somewhere — fix the binding.
- Use the **Tokens specimen** page to sanity-check a brand world before designing in it.
- Brand **display fonts** are the personality knob — enable the real face (Sora, Quicksand,
  Oswald, Heebo, Baloo 2, Space Grotesk) per product file and swap the Display text styles.

**SUPERB — craft is enforced, not vibes.**
- **Bind to semantics only** (`accent`, `surface`, `text`…), never to `brand-600`/`n-300`
  directly — exactly the CSS rule. Components ship this way; keep it that way in screens.
- **Detach is a smell.** If you're detaching an instance, the component is missing a variant or
  a slot — add it to the library instead, so every product benefits.
- Respect the scales: spacing from the `space/*` ramp, radius from `radius/*`, type from the
  text styles. No magic numbers.
- Accessibility is a gate (carried from `COMPLIANCE.md`): body/UI text ≥ **AA 4.5:1**; the v3.0
  values are AA-measured per brand — don't hand-tweak a color off-token.

**STREAMLINE — one source, one hop to code.**
- **One published Library** (`3SDS — Library v3.0`) → all product files **subscribe**. Update
  the library once; products get the change. Never copy components between files.
- The 3SDS repo stays canonical: Figma mirrors it. When tokens change in `tokens.css`/
  `brands.css`, re-run `scripts/01` (+`03` if components changed) and **publish** the library.
  When they change in Figma first, port the values back to the repo in the same session.
- Keep brand worlds as **Theme modes in one library**, not forked files.

---

## Day-to-day loops

### A. Stand up / refresh the library (rare)
1. Open/`create_new_file` **"3SDS — Library v3.0"**.
2. Run `scripts/01 → 04` via `use_figma` (see `scripts/00-RUN-ORDER.md`).
3. **Assets → Publish** the file as a Library. Done.

### B. Design a product screen (daily)
1. New/existing **product file** → enable the **3SDS — Library** in Assets.
2. Set the page/frame **Theme mode** to the product (e.g. *Fairent Light*; for TALIAZ, the
   TALIAZ mode — see *Onboarding a new brand* below).
3. Build with **library instances** (Button, Field, Card, Badge…). Lay out with auto-layout +
   the spacing ramp. Use the text styles.
4. Check the same frame in **Dark** mode and (where relevant) **RTL/Hebrew** before calling it
   done.

### C. Onboard a new brand (e.g. TALIAZ) — one block, like the CSS
1. Add the brand's Layer-1 knobs (ramp, signature, tint+amt, radius unit, contrast, font, any
   state overrides) to the `BRANDS` map in `scripts/01-variables.js` — copy any existing block,
   rename, tune. Mirror it into the repo's `brands.css` in the same pass.
2. Re-run `scripts/01` (adds the brand's Light/Dark **modes** to the Theme collection) and
   **publish**. Every component now supports the new brand for free.
3. For **TALIAZ specifically** (they work in Figma): hand them the published library; they build
   on the TALIAZ Theme mode. Deliverables go back through Dev Mode for code.

### D. Dev handoff (design → code)
1. Designer marks frames **Ready for dev** (Dev Mode).
2. Engineer (or this agent) selects a frame and pulls **`get_design_context`** /
   **`get_variable_defs`** via the MCP → real token names + structure, not guesses.
3. Because Figma variables share names with the CSS semantic tokens, generated code maps
   straight onto `var(--accent)` / `.btn` etc. Wire **Code Connect** (`add_code_connect_map`)
   from a component to its `components.css` class so handoff returns the *actual* 3SDS snippet,
   not a one-off.
4. Ship; the same tokens are the runtime — no translation layer.

---

## Guardrails (the short list)
- Source of truth is the **Design-System repo**; Figma mirrors it. Keep them in lockstep.
- **Semantics over primitives. Library over copy. Modes over forks. Add to the system over detach.**
- New brand = **one block + re-run + publish**. Never scatter brand files.
- Every screen ships checked in **both modes** (and RTL for Hebrew products: Shomer, Fairent, Ezra).
- When in doubt, the canonical doctrine lives in `Design-System/DESIGN-SYSTEM.md`,
  `RULES.md`, `COMPLIANCE.md`.
