# Preston Wimberly portfolio

Preston Wimberly’s portfolio as a creative director and producer. The site
includes four case studies, films, writing, photography and a one-page résumé.

The configured canonical production origin is
[`work.prestonwimberly.com`](https://work.prestonwimberly.com/).
The separate session-musician site remains at
[`prestonwimberly.com`](https://prestonwimberly.com/).

## Repository, production, and environment map

Repository configuration, primary domain, and published commit checked on
September 15, 2026. Hosted settings retain the dated evidence noted below.

| Target | Location |
| --- | --- |
| GitHub source | [prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood](https://github.com/prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood) |
| Production branch | `main` |
| Live site | [work.prestonwimberly.com](https://work.prestonwimberly.com/) |
| Netlify project | [preston-wimberly-portfolio](https://app.netlify.com/projects/preston-wimberly-portfolio) |
| Canonical Mac checkout | `~/Documents/Projects/Creative Portfolio/Preston-Wimberly-Portfolio-Oxblood` |
| Canonical Windows checkout | `C:\Users\pwimb\Documents\GitHub\Preston-Wimberly-Portfolio-Oxblood` |
| Publish directory | `netlify-dist/` |
| Local preview | [127.0.0.1:4172](http://127.0.0.1:4172/) |

The September 14 hosting review recorded `SITE_URL` set to the canonical
production origin in Netlify; that hosted value was not rechecked in the
September 15 documentation review. The source default and `.env.example` use
the same origin; a local `.env` file is optional. `netlify.toml` pins Node.js
22.13.0; local actions accept Node.js 22.13 or later and require Python 3 and
locked npm dependencies. Preview deployments intentionally emit noindex metadata.

Use `node .codex/workflow.mjs setup`, `node .codex/workflow.mjs check`, and
`node .codex/workflow.mjs preview` from the canonical checkout. The tracked
`.codex/environments/environment.toml` delegates to `.codex/workflow.json` through
that runner. `.netlify/state.json` is an ignored local association with the project
above; it is not the source of hosted settings. Preview processes stop at reboot.

The September 11 setup worktrees are historical snapshots with separate commits;
they are preserved, not current production checkouts. Use the canonical folder
above for ongoing work. Dated handoff notes describe the commit they checked;
compare local `HEAD`, freshly fetched `origin/main`, and Netlify's published
production `commit_ref` before asserting synchronization after another release.

## Working with Codex and Claude

[Local workflow reference](.codex/README.md) points to the same shared rules and
commands. Keep this file versioned so the link also works in GitHub and fresh
checkouts. Keep the handoff as a dated snapshot and record the final merge and
published deployment in the release pull request. On the next meaningful task,
reconcile the snapshot with Git and Netlify; do not create another documentation
release solely to record its own merge commit.

Codex and Claude Code use [AGENTS.md](AGENTS.md) as the shared project instructions.
[CLAUDE.md](CLAUDE.md) imports that file; keep project rules there instead of
duplicating them in assistant-specific notes. Read this README for commands and
check the current source/configuration before relying on deployment descriptions.
Preserve existing changes. Commit, push, merge, and deploy only when explicitly
authorized for the requested action.

Start with these version-controlled records:

- [AGENTS.md](AGENTS.md): shared working rules for both agents.
- [CLAUDE.md](CLAUDE.md): Claude Code's entry point, importing those rules.
- [.codex/SYNC-STATUS.md](.codex/SYNC-STATUS.md): current task, branch, inspected
  commit, changes, validation, blockers, and next action.
- [PRODUCT.md](PRODUCT.md): confirmed audiences, success measures, evidence on
  hand, and product principles, used by the Impeccable design skill.
- [DESIGN.md](DESIGN.md): the implemented Prairie Airframe tokens, components,
  and guardrails, with `.impeccable/design.json` as its machine sidecar.
- [Design direction](docs/design-direction.md): the portfolio's Prairie Airframe
  identity and documented decisions.
- [Launch checklist](docs/launch-checklist.md): content clearance and release gates.
- [Local development](#local-development), [build and deployment](#build-and-deployment),
  and [project structure](#project-structure): setup, validation, and architecture.
- [Workflow configuration](.codex/workflow.json): the commands used by the
  [portable runner](.codex/workflow.mjs).

Shared context lives in these files, not solely in private chats. The next agent
needs the correct repository, branch, and file versions; the tools do not
automatically synchronize their conversations or checkouts. Compare the handoff
with the actual working tree before continuing. Update it with meaningful work,
and keep lasting decisions in the relevant linked document.

“Push and merge to main” authorizes the complete
[release completion workflow](AGENTS.md#9-release-completion), including local
synchronization, preview refresh, and production verification.

## Local development

Use Node.js 22.13 or later.

```bash
npm ci
npm run dev
```

The complete local quality gate is:

```bash
npm run quality
```

This lints the source, generates responsive images and social cards, builds and
exports the static site, runs the rendering and asset tests, and audits
all dependencies, including build tooling.

## Build and deployment

Netlify runs `npm run build:netlify` and publishes `netlify-dist/`, as declared
in `netlify.toml`. The export contains nine canonical routes, three
Workprint chapter pages, a branded `404.html`,
`robots.txt`, `sitemap.xml`, generated social cards, and responsive AVIF/WebP
assets. The React pages ship without application JavaScript. Only the
standalone Frontier Silence player runs an application script.

`SITE_URL` controls the canonical origin. Copy `.env.example` for local testing;
its default is the portfolio production origin at `work.prestonwimberly.com`.
Netlify preview and branch-deploy contexts automatically emit noindex metadata
and a fully disallowing robots file.

`npm run build` repopulates `public/optimized/` and `public/social/` from
`config/images.json` and `config/social-cards.json`. A card can set `position`
for a specific crop. The default is centered. Keep generated files out of Git.

The [image cache](scripts/image-cache.mjs) stores encoded files in
`.cache/portfolio-images/`, outside the published site. The
[Netlify plugin](plugins/portfolio-image-cache/index.js) restores that directory
before the build and saves it afterward. New previews can start from the
production cache. The first build with an empty cache encodes every image.

The optimizer checks source bytes, dimensions, encoder versions and settings,
including each card's crop and rendered overlay. It verifies cached checksums,
regenerates missing or damaged files and drops obsolete entries. Bump
`rendererVersion` for rendering changes outside those inputs. For a clean
build, clear only `.cache/portfolio-images/` locally or use Netlify's
**Retry without cache**. The build log reports generated and reused counts
for responsive images and social cards. HTML and deployment checks run each time.

`scripts/export-netlify.mjs` excludes archived photographs and video by exact
path. Keep the originals in source and remove a path from `archivedMedia`
before linking it again. The export tests check linked files and flag unused
copies in the published images and video directories.

To regenerate the résumé after `npm ci`, run `python3 scripts/prepare-portfolio-pdfs.py resume`
in a Python environment with ReportLab and fontTools installed. The script embeds
the portfolio fonts from `@fontsource` and checks that the résumé fits one page
before replacing the PDF in `public/downloads/`. Check the rendered PDF and its
links before release.

## Project structure

- `app/` contains the homepage, four case studies, two film pages, an essay,
  metadata, the 404 and global styles.
- [Writing](http://127.0.0.1:4172/#writing) opens with
  [Becoming Sir](http://127.0.0.1:4172/writing/becoming-sir/).
  The essay has its own static route in `app/writing/becoming-sir/`.
  Keep it outside the four-project navigation loop.
- `components/` — responsive image markup
- `config/` — site, deployment, image, and social-card configuration
- `data/projects.ts` — the four case-study records and internal verification notes
- `docs/design-direction.md` — visual-system rationale and guardrails
- `docs/launch-checklist.md` — domain, content-verification, QA, and release checklist
- `scripts/` — image generation and static Netlify export
- `tests/` — build, HTML, accessibility-token, asset, and deployment checks

## Publishing guardrails

Do not publish, change domains or DNS, archive a repository, or promote a deploy
without Preston’s explicit approval. Resolve the fact and rights checks listed in
`docs/launch-checklist.md` before treating the revised portfolio as launch-ready.

## Codex local environment

Codex actions and worktree setup are versioned in
`.codex/environments/environment.toml`, so fresh clones and worktrees receive the
same commands. Other machine-specific Codex files remain ignored. Claude Code
and terminal sessions can use the commands in this README; the Codex action
buttons are optional conveniences:

- **Preview** builds the static Netlify export and serves `netlify-dist/` at
  `http://127.0.0.1:4172/`. The preview handles MP4 byte ranges for seeking.
- **Build** runs `npm run build:netlify`.
- **Check** runs `npm run quality` and checks the Git diff for whitespace errors.
- **Status** (`node .codex/workflow.mjs status`) reports the checkout path, Git
  branch, and local changes. The read-only check compares the local preview
  homepage bytes with the existing build's homepage. It checks the configured port
  and includes the value of `PORT` when set.

Worktree setup installs the locked dependencies with `npm ci --engine-strict --no-fund`.
Preview rebuilds on launch; for live development, use the existing `npm run dev`
workflow. Set `PORT` in the preview launch environment to override its port. Stop a
preview with Ctrl+C before starting it again. Local preview does not reproduce Netlify
headers, redirects, or form delivery.

### Frontier Silence · December 16, 2026

Open [Frontier Silence](http://127.0.0.1:4172/frontier-silence/) in the
tracked preview. The Netlify export builds this page separately from the
Vinext routes. Its canonical address is
[work.prestonwimberly.com/frontier-silence/](https://work.prestonwimberly.com/frontier-silence/).
The [Films section](http://127.0.0.1:4172/#independent) links to the standalone
page after Passing. The [homepage entry](http://127.0.0.1:4172/#frontier-silence)
uses responsive versions of the wide opening still. The player and recording
stay on the film page. The portfolio link below Enter returns to the
homepage feature without starting playback.

`frontier-silence/` contains the document, controls, camera and WebGL 2
renderer. The styles, artwork, three takes, timing data, recording and MP4
live in `public/frontier-silence/`. Enter starts playback. Drag to change
the view, scroll or pinch to zoom, and use R to reset. Reduced motion or
unavailable WebGL selects video. With scripting disabled, Enter opens the
MP4 directly.

The exporter bundles the player once with Vite. For an intentional script
change, review the source diff, replace the previous `script-src` hash in
`netlify.toml` with the value reported by the exporter and rerun
`npm run quality`. Keep the monitoring URL and the static page checks intact.

### Film pages · December 14, 2026

[Workprint](http://127.0.0.1:4172/films/workprint/) and
[Passing](http://127.0.0.1:4172/films/passing/) use native controls,
English sound captions and links back to the portfolio. The homepage
loads stills only. `data/films.mjs` supplies the films and chapter paths
to the page and static exporter. The Airfield, Object and Road pages
cue Workprint at 4, 12 and 20 seconds via MP4 media fragments. They
share Workprint’s canonical URL and stay out of the sitemap.

The 32-second film lives at
`public/video/workprint.mp4`. The soundtrack is an edit of Preston’s
[studio demo](https://prestonwimberly.com/#audio-sample) with Collings D2H
acoustic, Telecaster and pedal steel. The four stills use the responsive image pipeline.
Keep both films on demand. On the homepage, each project name opens the
case study. Its separate chapter link starts Workprint at the matching cue.
Afterlight stays on the musician site. The guitar case retains the Jack
print reveal and full photograph. The static export omits the retired
homepage artwork and five-second guitar study.
[Local production notes and editable sources](/Users/prestonsmacbookair/Documents/Codex/2026-12-13/workprint/README.md).

## Windows and shared handoff

The Codex actions use the portable `node .codex/workflow.mjs` runner on Windows, macOS, and Linux. Both assistants can use `setup`, `preview`, `check`, and `status` from the repository root. Commands, minimum Node version, and the default preview port live in `.codex/workflow.json`; keep them aligned with the checks above. Python 3 must be available as `python` on Windows or `python3` elsewhere. Preview rebuilds the public output and serves it on localhost with caching disabled.

Read [.codex/SYNC-STATUS.md](.codex/SYNC-STATUS.md) for the dated checkout, deployment, and unfinished-work handoff. Update that record after verification; do not treat an old status as current evidence. Keep standing project rules in `AGENTS.md`, imported by `CLAUDE.md`.

## Claude Code hooks

The hooks in `.claude/settings.json` use Node.js and the locked local ESLint.
`guard-files.mjs` protects generated output, the lockfile, and secret environment
files while allowing `.env.example`. `eslint-fix.mjs` runs ESLint after script
edits. They require no `jq` installation. Restart an existing Claude Code session
to load changed hook settings; file checks do not prove a running session reloaded.
