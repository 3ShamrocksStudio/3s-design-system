# FIGMA-SETUP.md — Connect Figma's MCP server (Dave's access step)

**Goal:** get the official **Figma MCP server** connected to this agent so we can run the
`scripts/*.js` build payloads (via the `use_figma` Plugin-API tool) and populate Figma with
the 3S Design System.

> This file is the *only* thing that requires Dave. Everything else (the build scripts, the
> token model, the components, the workflow doc) is already prepared in this folder. The
> moment the steps below are done, point the agent at `scripts/00-RUN-ORDER.md`.

---

## 0. The cost/seat answer up front (read this first)

Verified against Figma's official docs (June 2026). **State it plainly:**

| What | Requirement | Cost flag |
|---|---|---|
| **Remote MCP server** (`https://mcp.figma.com/mcp`, no desktop app) | Available on **all seats and plans**, including free Starter | Free |
| **Desktop MCP server** (local, `127.0.0.1:3845`, needs Figma desktop app) | A **Dev or Full seat on a paid plan** (Professional / Organization / Enterprise) — **not** free Starter | The **seat** is the paid part |
| **Writing to Figma** (create frames/components/variables via `use_figma`) | A **Full seat** to write to shared files outside drafts. A **Dev seat** can write only inside *its own drafts*, read-only elsewhere | The **write feature** is **free during the current beta**; Figma states it will *eventually* become a usage-based paid feature |

**Bottom line for us:** to run our build scripts into a *real, shareable* 3SDS library file
(the thing we hand to TALIAZ and reuse across products), Dave needs a **Full seat on a paid
Figma plan**. A Dev seat works only if we keep the library in Dave's personal drafts. The
agentic write capability itself costs nothing right now (beta) — budget for it to become
metered later.

> ⚠️ The premise "the official server exposes `use_figma` to run Plugin-API JavaScript" checks
> out per Figma's 2026 docs — but capabilities/tool names move fast and the write feature is
> in beta. **Confirm the seat line and tool availability at the doc links below before
> assuming cost.** If `use_figma` isn't present on the seat, see *Fallback* at the bottom.

---

## The shortest path (do these, in order)

### Step 1 — Make sure the seat is right (1 min)
Open Figma → your avatar → **Settings / Admin** and confirm you hold a **Full seat** (or at
minimum a **Dev seat** if you're OK keeping the 3SDS library in your own drafts for now).
Plan must be **Professional or higher** for the desktop server.
- Seat/access reference: <https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/>
- FAQ (seats + write beta): <https://help.figma.com/hc/en-us/articles/39252411778583-Figma-MCP-server-FAQs>

### Step 2 — Enable the MCP server
**Pick ONE.** The Remote option is fewer steps and avoids the desktop app; the Desktop option
is what the official docs center on and is required if we want it bound to a specific open file.

**Option A — Remote (recommended, fewest steps):** nothing to toggle in the app. The hosted
endpoint is **`https://mcp.figma.com/mcp`**. Go straight to Step 3 using that URL. You'll
authenticate with your Figma login when the client first connects.

**Option B — Desktop (local):**
1. Update the **Figma desktop app** to the latest version and open any **Design** file.
2. Bottom toolbar → switch to **Dev Mode** (or press **Shift + D**).
3. In the inspect panel's **MCP server** section → **Enable desktop MCP server**.
4. A confirmation shows it running at **`http://127.0.0.1:3845/mcp`**.
- Setup doc: <https://developers.figma.com/docs/figma-mcp-server/local-server-installation/>

### Step 3 — Connect it to the agent (Claude Code)
The server speaks **streamable HTTP** at the `/mcp` path. Add it as an HTTP MCP server:

```bash
# Remote (Option A):
claude mcp add --transport http figma https://mcp.figma.com/mcp

# OR Desktop/local (Option B):
claude mcp add --transport http figma-desktop http://127.0.0.1:3845/mcp
```

Then in this session run `/mcp` to confirm it's connected and that the **`use_figma`** tool
(plus `get_design_context`, `get_variable_defs`, `create_new_file`, etc.) is listed.

> Only clients in Figma's **MCP Catalog** can connect; Claude Code / Cursor / VS Code /
> Windsurf / Codex are supported. Older builds used an SSE endpoint at `:3845/sse` — current
> docs use `/mcp`. If `/mcp` fails, try the `/sse` form.

### Step 4 — Hand it back to the agent
Tell the agent: **"Figma MCP is connected."** It will then:
1. (optional) call `create_new_file` to make a fresh **"3SDS — Library v3.0"** file, or you
   open one and keep it focused.
2. Run the payloads in `scripts/` in the order given by `scripts/00-RUN-ORDER.md`.

---

## Official docs (for verifying every claim above)
- MCP server intro / overview: <https://developers.figma.com/docs/figma-mcp-server/>
- Set up the desktop (local) server: <https://developers.figma.com/docs/figma-mcp-server/local-server-installation/>
- Tools & prompts (the tool list incl. `use_figma`): <https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/>
- Rate limits & access (seats): <https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/>
- Help Center guide: <https://help.figma.com/hc/en-us/articles/32132100833559-Guide-to-the-Figma-MCP-server>
- Help Center FAQs: <https://help.figma.com/hc/en-us/articles/39252411778583-Figma-MCP-server-FAQs>

---

## Fallback — if the official `use_figma` write tool isn't on your seat
The same `scripts/*.js` payloads are **plain Figma Plugin API code** and will run unchanged in
either of these write paths:
- **Figma's built-in plugin console / a scratch dev plugin** — paste a script into a plugin
  that does `eval`/runs it with the `figma` global. (Make a one-file dev plugin via
  *Plugins → Development → New plugin…* and drop a script body into `code.js`.)
- **A community write-bridge MCP** — e.g. **`cursor-talk-to-figma-mcp`** (sonnylazuardi / grab):
  an MCP server + Figma plugin + WebSocket relay where the plugin runs Plugin-API JS in-canvas.
  Repo: <https://github.com/sonnylazuardi/cursor-talk-to-figma-mcp>

In all three cases the scripts are identical — they only assume the `figma` Plugin API global
and async support. See `scripts/00-RUN-ORDER.md` for how each payload is meant to be passed.
