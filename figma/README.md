# 3SDS — Figma channel

This directory is the **Figma channel of the 3Shamrocks Studio Design System** — not a separate
project. The 3SDS is **one source of truth in two synced channels**:

| Channel | Lives in | Holds |
|---|---|---|
| **Code** (primary) | `../tokens.css` · `../brands.css` · `../components.css` + the [live DS site](https://3shamrocksstudio.github.io/3s-design-system/) | Layer 0–3 tokens & components |
| **Figma** (this dir) | `figma/scripts/*.js` → native Figma variables, components, library | the *same* v3.0 tokens, brands & components, rebuilt natively |

Same semantic tokens, same six brand worlds, same components — so design↔code handoff is fluid
in both directions. Built on Figma's official Dev Mode MCP server, whose **`use_figma`** tool runs
Figma **Plugin-API JavaScript**, letting an MCP client *create* native Figma content (variables,
components, auto-layout), not just read it.

**Versioned with the DS: v3.0.** When the code channel changes, re-run the build scripts so the
Figma channel stays in lockstep (and vice-versa — port Figma-first changes back to the CSS).

## Contents
| File | Purpose |
|------|---------|
| **`FIGMA-SETUP.md`** | Shortest path to connect Figma's MCP (seat/cost answer, enable, connect). Dave's one access step. |
| **`scripts/`** | The 3SDS → Figma build payloads (`00-RUN-ORDER.md` + `01`–`04`). Recreate v3.0 natively. |
| **`FIGMA-WORKFLOW.md`** | How 3S works across both channels day-to-day (Spectacular/Superb/Streamline). |

Also surfaced as a first-class page on the DS site: **`../figma.html`** ("Figma" in the top nav).

## Status
Build-side ready; **nothing is connected** — connecting Figma is Dave's access step (see
`FIGMA-SETUP.md`). The moment it's connected, the agent opens/creates **"3SDS — Library v3.0"** and
runs `scripts/01 → 04`, producing the variable system (6 brands × Light/Dark = 12 modes), the
components, and a publishable library — ready for native deliverables including for **TALIAZ**
(who works in Figma).

## Dave's steps to connect (the whole list)
1. **Seat:** confirm a **Full seat** on a paid Figma plan (Pro+). *(Dev seat works only if the
   library stays in your own drafts; free Starter only gets the remote server.)* The agentic
   **write** feature is **free during beta** today.
2. **Enable the server** — easiest: the **remote** endpoint `https://mcp.figma.com/mcp` (nothing
   to toggle). Or the **desktop** server: Figma desktop → **Dev Mode (Shift D)** → **Enable
   desktop MCP server** (`http://127.0.0.1:3845/mcp`).
3. **Connect:** `claude mcp add --transport http figma https://mcp.figma.com/mcp`, then `/mcp` to
   confirm `use_figma` is listed.
4. Tell the agent **"Figma MCP is connected."**

→ Full detail + official doc links + the cost/seat verification: **`FIGMA-SETUP.md`**.
