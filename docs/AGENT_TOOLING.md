# Agent tooling — skills and where each agent looks

Reference detail for [CLAUDE.md](../CLAUDE.md) → *Specialist Agents → Skills*. It lives here rather
than in the entry point because `CLAUDE.md` is capped by the agent instruction budget (see
`CLAUDE.md` → *Documentation Workflow*): anything past the cap is silently truncated when loaded, and
that had been dropping the Next.js rules block at the end of the file. `CLAUDE.md` keeps the defaults
and the pointer; the inventory and platform quirks stay here.

## Recommended by default

Design/UX → **`impeccable`** (run its `context` first; `PRODUCT.md` and `DESIGN.md` are at the repo
root) · SEO audits → **`seo`**, **`seo-audit`** · code review → **`code-review`** · run the app →
**`run`**.

## Full skill inventory

| Group | Skills | Use here for |
|---|---|---|
| Design | `impeccable` · `taste-design` · `emil-design-eng` · `ui-ux-pro-max` · `huashu-design` · `shadcn-ui` · `design-md` | Design work, critique, audit, polish. `impeccable` is the independent critique step |
| Browser / testing | `playwright-skill` · `webmcp` (project) | 390 + 1440 screenshots, form and flow checks, WebMCP tools |
| SEO | `seo` · `seo-audit` · `seo-technical` · `seo-local` · `seo-schema` · `seo-sitemap` · `seo-page` · `seo-content` · `seo-content-brief` · `seo-geo` · `seo-images` · `seo-image-gen` · `seo-plan` · `seo-cluster` · `seo-programmatic` · `seo-competitor-pages` · `seo-maps` · `seo-sxo` · `seo-backlinks` · `seo-google` · `seo-drift` · `seo-flow` · `seo-dataforseo` | Audits, schema, local SEO, clusters, GSC. `seo-programmatic` never overrides the Tier-1 suburb rule |
| Blog | `blog` · `blog-write` · `blog-rewrite` · `blog-analyze` · `blog-audit` · `blog-brief` · `blog-outline` · `blog-calendar` · `blog-cannibalization` · `blog-cluster` · `blog-decay` · `blog-discourse` · `blog-factcheck` · `blog-flow` · `blog-geo` · `blog-google` · `blog-image` · `blog-schema` · `blog-seo-check` · `blog-strategy` · `blog-taxonomy` · `blog-brand` · `blog-persona` · `blog-style` · `blog-repurpose` · `blog-chart` · `blog-audio` · `blog-notebooklm` | The 78 blog posts: write, audit, fact-check, schema |
| Stitch | `stitch-code-to-design` · `stitch-extract-design-md` · `stitch-generate-design` · `stitch-loop` · `stitch-manage-design-system` | Need a Google Stitch project; not used here |
| Not applicable | `seo-ecommerce` · `seo-hreflang` · `blog-translate` · `blog-localize` · `blog-multilingual` · `blog-locale-audit` | Single-language, non-shop site |
| Discovery | `find-skills` | Finding a skill that is not installed |
| Claude Code only | `code-review` · `simplify` · `security-review` · `run` · `loop` · `schedule` | Built into Claude Code, not portable |

## Where each agent looks (checked against the official docs, 2026-11-03)

| | Claude Code | OpenAI Codex | VS Code Copilot |
|---|---|---|---|
| Instructions | `CLAUDE.md` | `AGENTS.md` (32 KiB cap; `CLAUDE.md` only via `project_doc_fallback_filenames`) | `.github/copilot-instructions.md`, `AGENTS.md`, `.github/instructions/*.instructions.md`; `CLAUDE.md` if `chat.useClaudeMdFile` is on |
| User skills | `~/.claude/skills` | `~/.agents/skills` | `~/.copilot/skills`, `~/.claude/skills`, `~/.agents/skills` |
| Project skills | `.claude/skills` | `.agents/skills` only | `.github/skills`, `.claude/skills`, `.agents/skills` |
| Specialist agents | `.claude/agents` (native subagents) | none native; use `docs/SPECIALIST_AGENTS.md` as a role contract | `.github/agents`, `.claude/agents`; else the same role contract |

## Consequences and platform quirks

`AGENTS.md` and `.github/copilot-instructions.md` stay short adapters that point here. `webmcp` sits
in `.claude/skills`, so Codex does not discover it (its `AGENTS.md` names the path). The `blog-*`
skills live in `~/.claude/skills`; Windows junctions in `~/.agents/skills` (made 2026-11-03) expose
them to Codex, so a newly installed `blog-*` skill needs its own junction.

Tool support differs:

- **Claude Code:** project subagents live in `.claude/agents/` and can be invoked as real subagents.
- **OpenAI Codex:** use `AGENTS.md` as the project instruction adapter; do not assume Claude subagent
  files are loaded by Codex.
- **GitHub Copilot:** use `.github/copilot-instructions.md` and `.github/instructions/*.instructions.md`;
  Copilot can follow the specialist roles as instructions, not as Claude Code subagents.

## Specialist agent routing

Pick a role only when it improves quality, reduces risk, or lets a task be assessed from the right
angle. The main agent keeps routing, coordination, integration, verification and completion. Role
contracts: [SPECIALIST_AGENTS.md](SPECIALIST_AGENTS.md).

| Situation | Specialists to consider |
|---|---|
| Visual/UI issue | Designer + Vision Auditor |
| Technical implementation | Developer |
| Copy/content issue | Copywriter - eliminate AI-slop |
| Image/media issue | Media Creator |
| Complex UI implementation | Designer + Developer + Vision Auditor |
| Landing-page or conversion work | Relevant combination of Designer + Copywriter + Media Creator + Developer + Vision Auditor |

## Design plugins (added 2026-12-06, tried on all three sites)

`impeccable` stays the default; these are extra lenses, and `CLAUDE.md`'s rules win where they disagree.

- **`hallmark`**: quick check before and after a UI change: `node ~/.agents/skills/hallmark/scripts/sloplint.mjs <changed files>`. Run its full `audit` or `redesign` only when the owner names Hallmark. Triage its findings, don't obey them: its house style (no dashes in copy, the stamp comment, short H1s, typographic quotes) is not a rule here, and the H1 stays service + city. Colour literals go to the tokens work in `design/tokens.css`. It reads files, not rendered components, so "no heading" and contrast results need a check on the rendered page.
- **`unslop`** (heydamir, CC BY 4.0): AI-look audit of a live page: `node ~/.agents/skills/unslop/scripts/snapshot.mjs <url>`, then its `references/signs.md`. On Windows set `CHROME_PATH` to the installed Chrome first, or the script asks for a Playwright browser download onto C:. Use light or polish mode on existing pages; it stops after the audit, and D-208 pre-approves the resulting design fixes, so apply them within the normal gates instead of waiting for an owner OK.
- **`hairline-create` / `hairline-adopt`**: one isometric line figure that answers the pointer (an empty state, the 404, an explainer). Only when the owner picks one of the concepts it offers, never as decoration on service pages, and measure First Load JS like any client script.
- **`astryx`**: reference only (`astryx search`, `astryx docs`) or for a new standalone app. Don't add `@astryxdesign/*` to this site: it would be a second component system next to the existing components.
- First run (2026-12-06, all four): #159 (overflow clip, svh heroes, table-head caps, disabled states, and the invisible dark-band heading Hallmark's contrast check caught, so check its contrast warnings on the rendered page before calling them false); unslop polish list waits for the owner in a #159 comment; Astryx offered only a generic contact-form template; hairline shower-floor preview in `D:\tmp\design-plugins\hairline-previews-20261206`.

## Task Depth: deeper, not bigger

Moved from `CLAUDE.md` to stay under the instruction budget. It governs how to shape or rewrite a
task while preserving the owner's objective, scope, constraints and deliverables.

When shaping or rewriting a task, deepen the work while preserving the owner's objective, scope, constraints, and deliverables.

Before rewriting it:

1. Say what a top professional in this field would do here that the owner is not asking for.
2. Name the rawest material they would start from instead of what has already been digested for the owner: original artifacts, primary records, source data, or direct observations relevant to this task.
3. Name the specific methods and tools they would use, and what each would establish. Choose tools for the actual task rather than listing generic capabilities.
4. Say what, other than the agent's or owner's opinion, would show the result is right. Define observable acceptance criteria and the independent evidence, repeatable checks, or authoritative sources that would support or disprove success.

Then rewrite the owner's prompt to ask for exactly that. Produce one self-contained prompt that connects the professional approach, primary inputs, named methods/tools, and independent verification to the original outcome. Depth must come from better evidence, reasoning, and validation; do not expand the task with unrelated features, deliverables, or research. If the underlying task is missing, provide a reusable prompt with an explicit task placeholder rather than inventing a field. Identify missing inputs or unavailable checks honestly; do not present proposed verification as completed.
