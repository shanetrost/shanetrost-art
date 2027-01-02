# CLAUDE.md — shanetrost-art

**Type:** Static site (plain HTML, one CSS file, served by Nginx in Docker) for Shane's art portfolio.
**Status:** LIVE at shanetrost.art, deployed on Railway (Dockerfile build, `railway.toml`).
**Notes:** Small repo (3 commits as of 2026-08-30) — mostly a Squarespace export wrapped for Railway hosting, not an actively-developed app.

---

## No Squarespace dependency (since 2027-01-01)

Static HTML in `html/`, served by nginx on Railway. The pages began as a Squarespace export, so the markup keeps its class names, but nothing loads from Squarespace or Adobe any more.

- `html/site.css`: every shared rule, trimmed to what these pages use. Adding markup with a class the site did not use before means adding its CSS too. Small page-specific grid rules stay inline in each page.
- `html/site.js`: spaces the first section below the fixed header, and runs the mobile menu. Nothing else needs JavaScript.
- `html/images/`: all pictures, with root-relative paths (`/images/...`). The same picture used twice is stored once.
- `html/fonts/`: the heading font, self-hosted (licence beside it). It replaced Adobe's Acumin Pro; its weight was tuned to match, so the CSS says 500 but the file is a lighter cut. Body text is Poppins, still loaded from Google Fonts.
- CSS and JS are cached for 7 days: when changing either, add or bump `?v=` on its link in every page.
- `/privacy` is `html/privacy.html` (via `try_files $uri.html`). Source of record: `CLAUDE_OS/legal/policies/PRIVACY_shanetrost_art.md`; change both together. It lists who receives visitor data, so adding any third-party file means updating it.
- Addresses have no `.html`: nginx redirects `.html` and `/work` (see `nginx.conf`). New pages need one absolute canonical tag and a line in `html/sitemap.xml`.
- Check before shipping: `grep -rniE "squarespace|sqspcdn|typekit" html` finds nothing.

## CLAUDE_OS End-of-Session Handoff

**Trigger:** the session ends, or Shane says "wrap up" / "log this" / "update memory".

**Since 2026-10-05: never edit `~/Projects/CLAUDE_OS/TASKS.md` or `memory/session_log.md` directly, from any machine.** Write this whole entry (sections 1, 3 and 4 below) as ONE new file in `~/Projects/CLAUDE_OS/inbox/` (name and format: `inbox/README.md`); the session_log clause goes in its `session_log:` field. The Mac Mini is the only writer of those files and folds the inbox in within about 20 minutes, so the two machines never edit the same lines. Where this section and CLAUDE_OS's CLAUDE.md differ, CLAUDE_OS wins.

**TASKS.md is the single source of truth for project execution history.** If work isn't written there, it did not happen as far as every future session is concerned. Write all five sections. Do not summarize in chat instead of writing the files.

**1. TASKS.md — append under TODAY** (`~/Projects/CLAUDE_OS/TASKS.md`), using these headings:
- **SHIPPED** — commits with hashes, one line each: what changed and why
- **FOUND** — bugs or issues discovered, fixed or only flagged
- **DECIDED** — judgment calls made, and the reasoning
- **WRONG** — anything asserted mid-session that turned out false and had to be corrected. **Never omit these.** Highest-value lines in the log; they never appear in a commit message.
- **OPEN** — what's left, split into what needs Shane's hands vs. what a future session can pick up

**2. This file (`CLAUDE.md`)** — architecture, gotchas, watch items, footer date. **Doc edits auto-commit, locked 2026-08-30 (Shane's call, portfolio-wide) — commit and push directly to `main` rather than leaving it uncommitted for later review**, matching this repo's existing direct-to-main deploy pattern. Full rationale: `~/Projects/CLAUDE_OS/memory/decisions.md`.

**3. session_log.md** (`~/Projects/CLAUDE_OS/memory/session_log.md`) — **one row per calendar day, not per session.** Changed 2026-08-31: the old keep-3-sessions rule let a single busy day consume the whole table, and on 2026-08-30 it did. Mechanics, all five required: (a) if today's row already exists, APPEND a short clause to its cells; never rewrite or regenerate an existing row. (b) Read that row immediately before appending; if it already carries this session's identifier, you already wrote it, stop. (c) Cap each day-row at roughly 400 words; at the cap, compress that row's oldest clauses rather than growing it. (d) Keep 5 day-rows, dropping the oldest DAY from the correct end of this oldest-first table. (e) Detail stays in TASKS.md; the row points, it does not narrate.

**4. NOTION SYNC block** — append inside the same TASKS.md entry. Notion is the live task system and every session reconciles against it:

```
### NOTION SYNC
- DONE: <exact Notion task name> — <evidence: commit hash or how verified>
- PROGRESS: <task name> — <what moved, what remains>
- ADD: <new task name> | Initiative | Priority | Due date
- BLOCKED: <task name> — <what is blocking it>
```

Only mark **DONE** what is complete and verified. Partial work is **PROGRESS**. If this session's work has no matching Notion task, **ADD** it. If this session has Notion access, execute directly and append "(executed)"; otherwise leave the block for Cowork or the 11pm sync.
Tasks DB: `https://www.notion.so/ff5498a4a3134532b209aac6f93b3738` · data source `collection://dc8dd72b-71df-469a-898f-696421ff95d4`

**5. Memory — route anything durable to the right file:** founding insights → `memory/core-insights.md` · decisions with rationale → `memory/decisions.md` · cross-project facts → `CLAUDE_OS/CLAUDE.md` · project deep context → `memory/projects/<project>.md`

**Fallback:** the `claude-code-eod-sync` Cowork scheduled task runs at 11pm ET daily and synthesizes a TASKS.md entry if none exists, and backfills `session_log.md` if the session skipped it. Manual TASKS.md logging is still the primary path for this repo unless/until it's added to the eod-sync task's repo scan (not yet confirmed — check `CLAUDE_OS`'s eod-sync prompt before assuming automatic coverage).

---

*Shane Trost — Handoff scaffolding added 2026-08-30 (portfolio-wide propagation, see TASKS.md same date), backfilling this file for a repo with no CLAUDE.md at all.*
