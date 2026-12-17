# Shared Codex and Claude handoff

## December 17, 2026 · San Marcos lighting and process · Release preparation

- The [portfolio preview](http://127.0.0.1:4172/work/texas-aviation-partners/#airport-model)
  is on `codex/portfolio-khyi-lighting` in
  `prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`. The starting
  checkout, GitHub main and Netlify production for `work.prestonwimberly.com`
  matched `0d1a32e` (PR #81). Preserved existing AGENTS, Impeccable and
  local skills work and the older Fontshare worktree. No overrides.
- Preston requested updated views and production credits. Captured the tower
  in Late light and the apron and CAF hangar in Daylight from the public
  model build `v-41425b786994` (TAP `8308170`). The three radio controls
  work without scripts. Each still opens its corresponding TAP view.
  The original still remains in source only. No changes to the TAP site.
- Changed `data/projects.ts`, `components/project-case.tsx`,
  `app/case-studies.css`, `config/images.json`, `scripts/export-netlify.mjs`,
  `tests/rendered-html.test.mjs`, `docs/launch-checklist.md` and this handoff.
  Added `public/images/tap-san-marcos-{tower,apron,caf}.webp`.
- Locked setup and `npm run quality` passed with 34 tests and no audit
  findings. All 20 active TypeScript files passed with ignored output copies
  excluded. Chrome checked the nine routes, three cues and 404 at 1440,
  390 and 320 px, 58 distinct local links and both redirect targets.
  Checked all three live destinations, keyboard and emulated touch,
  reduced motion, print, focus and image loading, also at 820 and 1025 px.
  The model section had no axe violations in two samples. Screenshots and
  logs are in `outputs/san-marcos-lighting/`. No physical phone or screen
  reader test. Hosting rules were reviewed in configuration only.
- Local scores out of five are authenticity 5, hierarchy 4, material
  character 4, evidence 5, restraint 5, usability 4, performance 4 and
  accessibility 4. Preston approved the portfolio update for release to
  main on December 17. See the release PR for merge, local sync and
  production verification.

## December 17, 2026 · San Marcos in 3D · Release preparation

- `prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood` for
  `work.prestonwimberly.com`. Mac branch `codex/san-marcos-airport-model`
  started from `main` at `d431172fc08002a269864b32444aa3c576efc168` (PR #80).
  Preserved existing AGENTS, Impeccable and local skills changes. No overrides.
  After local review, Preston requested “push and merge to main” for the
  feature and still. The GitHub account has admin access. Fetched main and
  Netlify production matched the starting commit. The optional local
  environment file is absent and the tracked canonical origin applies.
  The older Fontshare worktree is preserved.
- Preston requested a feature about his airport model. Selected Work and
  the TAP header link to [San Marcos in 3D](http://127.0.0.1:4172/work/texas-aviation-partners/#airport-model).
  The still matches the public TAP homepage by SHA-256. The still and text
  open TAP’s interactive viewer. Source notes and credits are in the launch
  checklist. Dated the earlier headline capture December 14. No change to TAP.
- Files changed in this task are `app/page.tsx`, `app/case-studies.css`,
  `components/project-case.tsx`, `data/projects.ts`, `config/images.json`,
  `public/images/tap-san-marcos-model.webp`, `tests/rendered-html.test.mjs`,
  `docs/launch-checklist.md` and `.codex/SYNC-STATUS.md`.
- Locked install and `npm run quality` passed, including lint, 9 canonical
  routes, 3 film cues, all 34 tests and zero audit findings. The additional
  full TypeScript check failed on obsolete props in two ignored snapshots,
  `outputs/motion-02/{guitar-campaign,project-case}.tsx`. All 20 active source
  files passed with only those copies excluded. No config change. Code,
  TypeScript and React reviews reported no defects in scope.
- Chrome at 1440, 390 and 320px checked all exported pages and the 404.
  Checked 209 local links, both redirect targets, skip links, keyboard focus,
  reduced motion, touch targets, image loading, overflow and application
  scripts. Both entry points and both links into TAP’s viewer worked. The
  preview matches the exported case. Evidence is in `outputs/san-marcos-model/`.
  Netlify headers and redirects were checked in configuration only. No
  physical device or production portfolio test. Local scores out of five
  are authenticity 5, hierarchy 4, material character 4, evidence 5, restraint 5,
  usability 4, performance 4 and accessibility 4. The jump now aligns the
  model with the top of the phone screen.
- Next steps are to merge the reviewed feature, sync main, rebuild the
  local preview and verify the production deployment. Record the final
  commit and deployment in the release pull request.

## December 16, 2026 · Portfolio release checks

Preston approved the two local edits recorded below for release to main.
Branch `codex/refine-portfolio-work` started at `72b02eb` in the Dell checkout.
The two file lists below cover the site, tests and design notes. This pass
also updated `README.md`, `package.json`, `package-lock.json` and this handoff.
Local instruction changes and unrelated handoff entries stay outside the release.

The Vite 8.3.7 patch clears the development advisory. Locked installation,
TypeScript and `npm run quality` passed with all 33 tests and zero audit
findings. All 302 compared HTML, style, script and image files matched the
approved export byte for byte. Local logs are in `outputs/portfolio-direction/`.
Next, check the Netlify preview, merge the approved branch, refresh the
Dell preview and verify production. Record the final evidence in the PR.

## December 16, 2026 · Eight portfolio changes for local review

- Dell `main` started at `72b02eb` with earlier local work preserved.
  Preston requested [local review](http://127.0.0.1:4172/) before release.
  No commit, push or publication. The static preview matches the export.
- Shortened the runway reveal to 1.5 seconds. Resized Workprint and paired
  each project with its film cue. Changed the homepage emphasis to TAP’s
  services, the Jack print idea and the archive’s photo dating decision.
  Kept the band still and the previous video removals.
- The TAP case shows dated captures, both 170-acre frames, photographs
  and the published ad. The workshop case gives the speculative spread
  more space. The shorter session case leads with Golden Age. Each case
  ends with email, résumé and Selected Work. Frontier Silence links back
  to its homepage feature and preserves the player shortcuts.
- Files in this pass include `app/page.tsx`, `app/globals.css`,
  `app/case-studies.css`, `app/work/[slug]/page.tsx`,
  `components/project-case.tsx`, `components/guitar-campaign.tsx`,
  `data/projects.ts`, `config/social-cards.json`, `frontier-silence/index.html`,
  `frontier-silence/player.js`, `public/frontier-silence/style.css`,
  `netlify.toml`, `tests/design-system.test.mjs`, `tests/motion-study.test.mjs`,
  `tests/netlify-export.test.mjs`, `tests/rendered-html.test.mjs`,
  `docs/design-direction.md`, `DESIGN.md` and this handoff.
- Lint, build, static export and 33 tests passed. The final audit in
  `npm run quality` failed on the existing [Vite development advisory](https://github.com/advisories/GHSA-p4f5-76q4-ffq7).
  Production audit and TypeScript passed. Verified 207 local links and
  fragments, two redirect targets and the Frontier Silence CSP hash.
- Checked Chrome at 1440, 390 and 320px for crops, overflow, keyboard focus,
  skip links, return links, touch targets, reduced motion and film controls.
  Checked playback starts for Workprint, its three cues, Passing and the
  Frontier Silence video fallback. See `outputs/portfolio-direction/` for
  screenshots and the quality log. Physical devices remain untested.
- Next action is Preston’s local review. Handle the Vite upgrade separately.

## December 16, 2026 · Portfolio films and Wild Feathers photograph

- Preston requested local changes on Dell `main` at `72b02eb`. The
  [band photograph](http://127.0.0.1:4172/#wild-feathers) stays full width.
  TAP retains its opening animation. [Independent work](http://127.0.0.1:4172/#independent)
  opens with Passing, then Frontier Silence. Afterlight stays on the musician site.
  The [Jack ad](http://127.0.0.1:4172/work/wimberly-guitars/#print-concept)
  keeps the print reveal and full photograph. Removed the five-second player.
  Source media remains in Git. The export omits the retired files.
- Changed `app/page.tsx`, `app/globals.css`, `app/case-studies.css`,
  `components/guitar-campaign.tsx`, `components/project-case.tsx`,
  `data/projects.ts`, `config/images.json`, `scripts/export-netlify.mjs`,
  `tests/design-system.test.mjs`, `tests/motion-study.test.mjs`,
  `tests/rendered-html.test.mjs`, `docs/design-direction.md`, `DESIGN.md`
  and this handoff. Preserved prior local edits.
- `npm run quality` passed lint, build, export and all 33 tests. The final
  audit failed on the existing [Vite 8.3.5 advisory](https://github.com/advisories/GHSA-p4f5-76q4-ffq7).
  Production audit, TypeScript and Git whitespace checks passed. Checked
  205 local links and fragments and both configured redirect destinations.
- Chrome at 1440, 390 and 320px passed five scroll positions, image and
  overflow checks, keyboard focus, reduced motion, film links and the ad.
  Playback started on Workprint, its three cues, Passing and the Frontier
  Silence video fallback. Screenshots and log in `outputs/portfolio-media-review/`.
- Local and unstaged. Review the preview before any release. No publication
  requested. Address the Vite dependency separately.

## December 16, 2026 · Netlify image cache · Branch checks

Creative Portfolio, `prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`.
Preston authorized testing and releasing the cache. Branch
`codex/cache-portfolio-images` started at the published Films release
`0a984e577ae8fc686b64da218ccafe705583abab`.

- The Netlify plugin restores and saves `.cache/portfolio-images/`. The
  optimizer verifies each file against its source, settings and checksum.
  The export includes only current images and rebuilds HTML on every run.
- The local Netlify CLI took 46.7 seconds to encode every image and build the
  site. After moving the local cache aside, the CLI restored all 267 files
  and built in 2.5 seconds. Both runs matched the original SHA-256 checksums.
  Replaying the Films change regenerated 12 variants and reused 246 variants
  and nine cards.
- `npm run quality` passed 32 tests with no audit findings. Tests cover
  same-name replacements, card text and crop changes, file damage, missing
  cache, removal and dimensions. Chromium loaded all nine routes at 1440,
  390 and 320px without broken images or horizontal overflow.
- The [first hosted preview](https://app.netlify.com/projects/preston-wimberly-portfolio/deploys/6b22d87387f10b4fd592e526)
  built all 267 files and saved the cache. Netlify reported a 7m 36s deploy.
  The preview disallows crawling. This handoff changes no image inputs.
- No local blocker. Next, confirm reuse on the hosted preview, merge,
  sync main, restart the local preview and verify production. Record the
  published commit and timing in [PR #79](https://github.com/prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood/pull/79).

## December 16, 2026 · Frontier Silence in Films · Branch checks

Creative Portfolio, `prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`.
Branch `codex/frontier-silence-homepage` started at
`d40fcccf1d942b01dc04793f1c19660910040c1e`, the published portrait release.
Preston requested the homepage listing and approved the push and merge.

- [Films](http://127.0.0.1:4172/#independent) now includes
  [Frontier Silence](http://127.0.0.1:4172/#frontier-silence) after Passing.
  The full 8:5 opening still links to the existing interactive film. The entry
  identifies the runtime, film credit and generated horse and rider.
- The local export matched the previous homepage outside the entry. The
  standalone film page and portrait matched their previous hashes. No media
  starts on the homepage. The recording and video wait for Enter.
- `npm run quality` passed all 31 tests with no audit findings. Chrome at
  1440, 390 and 320px and phone-sized WebKit at 390px opened the film.
  Playback passed with the interactive and reduced-motion players. Keyboard
  focus, touch, image loading and layout passed. No physical device test.
- No blocker. Next, check the hosted preview, merge, synchronize main,
  restart the tracked preview and verify the live entry against the merge.
  The release PR records the final status.

## December 16, 2026 · Full-resolution About portrait · Branch checks

Creative Portfolio, `prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`.
Branch `codex/full-resolution-about-portrait` started from
`f28886294eb2e885dbe101854938c2581e6f6c6d` on main. Preston approved the
original 1254 × 1254 JPEG for [About](https://work.prestonwimberly.com/#about)
and authorized the push and merge.

- The JPEG matches the attachment byte for byte. The new filename gives each
  responsive size a fresh URL. The earlier 704 px WebP stays in source only.
  The square frame, alt text, rest of the homepage and Frontier Silence are unchanged.
- `npm run quality` passed all 30 tests with no audit findings. The local
  preview loaded 1254 px at 1440px (2×), 1200 px at 390px (3×) and 768 px at
  320px (2×). Chrome and mobile WebKit showed no broken images or overflow.
- No release blocker. A separate TypeScript check flagged an older, ignored
  motion study outside the site. Next, verify the Netlify preview, merge,
  refresh the local preview and confirm the published JPEG against the upload.

## December 16, 2026 · About portrait · Release authorized

Creative Portfolio, `prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`. Branch `codex/update-about-photo-20261216`
started at `c86e248cb4ccc234125cbf81aa334fd6f2f56cdd` on main. Preston selected the square
portrait for the About section on the live portfolio.

- The 704 × 704 WebP has a new URL and uses the existing responsive image pipeline.
  The previous portrait remains in source and is excluded from the Netlify export.
- The selected asset's dimensions and format were checked. See the release pull
  request for the build checks and public deployment verification.

## December 16, 2026 · Frontier Silence · Release authorized

Creative Portfolio, `prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`.
Branch `codex/frontier-silence` started at `5486f6fb82a73959bf041d8e9694100944afa05a`
on main. Preston reviewed the private browser version and authorized the merge
for [the portfolio film](https://work.prestonwimberly.com/frontier-silence/).
This entry records branch verification before the push. See the release PR
for the merged commit, synchronized checkout and production results.

- The standalone page uses the approved opening, full recording, music analysis,
  three performance takes and video fallback. All 16 media files match the
  reviewed copy. The homepage, React routes and musician site are unchanged.
- The export adds one inline player with a checked SHA-256 policy, a ninth
  sitemap entry and a social card. The local preview supports MP3 seeking.
  The lockfile updates only transitive semver patches for the audit.
- A clean install and `npm run quality` passed with 30 tests and zero audit
  findings. The deploy-preview export passed 11 checks. Chrome and WebKit
  exercised drag or touch, zoom, paused seeking with delayed footage, automatic
  hiding and the video switch. Chrome covered 320px, rotation, reduced motion,
  keyboard, context loss and disabled scripting. Existing pages passed at
  1440, 390 and 320px. No physical iPhone test was recorded.
- Next, verify the deploy preview, merge the PR, synchronize main, restart
  [the tracked preview](http://127.0.0.1:4172/frontier-silence/) and match the
  production deploy to the merge. Leave unrelated local configuration, skills
  and the historical Fontshare checkout intact.

## December 14, 2026 · Studio, case studies and film pages · Release authorized

Creative Portfolio, `prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`.
Branch `codex/about-portrait` at `088bc1ca92c6115c6008fdb7dfdf3d7557c844ce`.
Preston reviewed the [local portfolio](http://127.0.0.1:4172/#about)
with the selected portrait. He requested the new home studio paragraph,
added original music to the independent services in Contact and authorized
the release. The other three follow-up suggestions remain outside this change.
GitHub main, local main and Netlify production all matched PR #73 at the start.

- [About](http://127.0.0.1:4172/#about) leads with aviation and the workshop.
  Preston’s original music leads into the Passing score and a viewing link.
  The résumé and homepage social card use Creative Director & Producer.
  Project names and section numbers are separate. Contact goes to the
  invitation and email address on the homepage.
- [TAP](http://127.0.0.1:4172/work/texas-aviation-partners/) compares August
  and December. The September capture retains the City source. The 170-acre
  title comparison comes before the longer team and production details.
  [The Wild Feathers](http://127.0.0.1:4172/work/wild-feathers/) distinguishes
  the documented Las Vegas show from the photograph dated only to the tour.
  The ledger displays all four categories.
- [The workshop](http://127.0.0.1:4172/work/wimberly-guitars/) links the
  speculative spread directly from the heading. The five-second study sits
  inside the ad disclosure. The workshop and [session case](http://127.0.0.1:4172/work/preston-session-site/)
  pair shorter copy and linked recordings with separate image links.
- [Workprint](http://127.0.0.1:4172/films/workprint/) and
  [Passing](http://127.0.0.1:4172/films/passing/) use native players, English
  captions and credits. Original film files and essay text remain intact.
  A recut and another writing sample remain separate proposals.

### Files in this local review

- Homepage and navigation include `app/page.tsx`, `app/globals.css`,
  `app/not-found.tsx`, `components/site-header.tsx`, `app/work/[slug]/page.tsx`
  and `app/writing/becoming-sir/page.tsx`. Portrait files are
  `public/images/preston-about.jpg` and `config/images.json`.
- Project changes are in `data/projects.ts`, `components/project-case.tsx`,
  `components/guitar-campaign.tsx` and `app/case-studies.css`.
- Film and export files are `app/films/[...path]/page.tsx`,
  `app/films/[...path]/film.css`, `data/films.mjs`, `public/video/passing.vtt`,
  `public/video/workprint.vtt`, `scripts/export-netlify.mjs`,
  `lib/structured-data.ts` and `config/social-cards.json`.
- Résumé files are `scripts/prepare-portfolio-pdfs.py` and
  `public/downloads/preston-wimberly-resume.pdf`.
- Tests are `tests/assets.test.mjs`, `tests/motion-study.test.mjs`,
  `tests/netlify-export.test.mjs` and `tests/rendered-html.test.mjs`.
  Updated `README.md`, `DESIGN.md`, `docs/design-direction.md`,
  `docs/launch-checklist.md` and `.codex/SYNC-STATUS.md`.
- In `.impeccable/config.json`, only the last two entries for the five
  film exports belong to this review. Preserve the prior edits and local
  skills separately. The detector flagged native video fallback text and
  the specified Prairie Bone background. Chrome confirmed the fallback
  takes no space and the nearest notes sit 24–43px below the player.
  The repeat scan returned zero warnings. Leave the optional link color
  advisory enabled. The underlines render in Instrument Black at all three widths.

### Local verification and next action

- `node .codex/workflow.mjs check` passed lint, build, static export,
  29 tests, audit and diff checks. Port 4172 matches the export.
  Eight canonical pages, three chapter starts and the branded 404 passed
  Chrome and WebKit checks at 1440, 390 and 320px with reduced motion.
  No broken images, horizontal overflow, undersized visible links or
  unexpected runtime scripts. Checked 204 internal link targets, skip
  navigation, Contact, the comparison controls and keyboard disclosures.
- Both engines played each film, loaded captions, sought near the end and
  opened cues at 4, 12 and 20 seconds. Neither requested MP4s on the home
  page. Confirmed the two live song anchors and the archive story. Both
  configured redirect destinations loaded and retired paths returned 404.
  The static preview does not run Netlify redirects or hosting headers.
- The one-page résumé retains all 12 links and round bullets. It remains
  untagged. Active TypeScript passed. The separate archived study still
  reports three prior errors in `outputs/motion-02/project-case.tsx`.
- Local assessment out of five. Authenticity 4, hierarchy 5, material
  character 5, evidence 5, restraint 5, usability 5, performance 4,
  accessibility 4. The separate Fontshare worktree at `023555e` remains
  untouched. No required local environment entries are missing. Record
  the final merge, preview refresh and production checks in the pull request.

## December 14, 2026 · About portrait · Local review only

Creative Portfolio at work.prestonwimberly.com. Branch `codex/about-portrait`
started at `088bc1ca92c6115c6008fdb7dfdf3d7557c844ce` (PR #73).
Preston selected the lighter AI edit of IMG_0092 with the black jacket
and soft side light for [local review](http://127.0.0.1:4172/#about).

- Added `public/images/preston-about.jpg` at 1086 × 1448 and registered it
  in `config/images.json`. In `app/page.tsx` and `app/globals.css`, updated
  the alt text, removed the performance caption and kept the full head and
  collar in a square crop. The bio, résumé, session link photo and social
  card are unchanged.
- Updated `tests/rendered-html.test.mjs`, `DESIGN.md`,
  `docs/design-direction.md` and this handoff. The unrelated local
  Impeccable settings and skill directories remain separate.
- `npm run quality` passed lint, static export, 28 tests and audit. Chrome
  and WebKit checked six pages and the 404 at 1440, 390 and 320px with
  reduced motion. The portrait loaded at all widths. No broken images,
  overflow or visible controls under 44px. Checked the skip link, About
  navigation, both configured redirect destinations and retired URLs.
  The local server does not run Netlify redirects. Active-site types passed.
  The separate motion study still has three existing TypeScript errors in
  `outputs/motion-02/project-case.tsx`.
- Local assessment out of five. Authenticity 4, hierarchy 5, material
  character 5, evidence 4, restraint 5, usability 5, performance 4,
  accessibility 4. Preston will review the likeness and crop before any
  commit, push or merge. No release authorized for this portrait.

## December 14, 2026 · Creative director and producer · Release authorized

Creative Portfolio at work.prestonwimberly.com, repository
`prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`. Branch
`codex/portfolio-producer-review` started at
`2eef3b2407eabbc8d62099de5aaa27516e4b0271` (PR #72). Preston authorized
the release after local review. The About photograph and résumé are unchanged.

- [Homepage](http://127.0.0.1:4172/). Added producer to the role, updated
  About and Contact, kept Films and About in mobile navigation and paired
  each Workprint cue with a case study. The band photograph and pull quote
  retain the only homepage link to “Willie in Las Vegas.”
- [TAP](http://127.0.0.1:4172/work/texas-aviation-partners/). The August
  and September comparison leads into the problem, decision, December site,
  review with leadership, film titles, photography, print and result.
  December guitar and session captures link to “Blue Hour” and “Golden Age”
  through the accompanying case text. Retained older image sources.
- [Films](http://127.0.0.1:4172/#independent). Added the documented music
  credits and production methods, including the AI stills in Passing.
  Direction and editing credits remain unassigned pending confirmation.
- Changed `app/page.tsx`, `app/layout.tsx`, `app/globals.css`,
  `app/case-studies.css`, `components/site-header.tsx`,
  `components/project-case.tsx`, `data/projects.ts`, `config/site.json`,
  `config/images.json`, `lib/structured-data.ts`, `scripts/export-netlify.mjs`,
  `tests/motion-study.test.mjs`, `tests/netlify-export.test.mjs`,
  `tests/rendered-html.test.mjs`, `README.md`, `DESIGN.md`,
  `.impeccable/design.json`, `docs/design-direction.md`,
  `docs/launch-checklist.md` and `.codex/SYNC-STATUS.md`.
- Added `public/images/tap-site-2026-12.jpg`,
  `public/images/wimberly-site-2026-12.jpg`,
  `public/images/wimberly-mobile-2026-12.jpg`,
  `public/images/preston-session-site-2026-12.jpg` and
  `public/images/preston-session-mobile-2026-12.jpg`. The pre-existing
  `.impeccable/config.json` and untracked skill directories remain separate.
- Lint, build, 28 tests, audit, whitespace and active-site type checks
  passed. Standalone TypeScript also includes an older local study with
  three errors in `outputs/motion-02/project-case.tsx`. Left it intact.
  Verified both configured redirect destinations, the retired paths and
  branded 404. The static server does not run Netlify redirect rules.
- Chrome and WebKit covered the six pages and 404 at 1440, 390 and 320px,
  including focus, image loading, tap targets and overflow. Checked the
  header at 25 widths per browser. Chrome played all three Workprint
  timestamps and Passing, opened the cases and essay, and switched between
  the original and revised film frames. No physical device or screen reader.
- Local assessment out of five after improving attribution, keyboard labels
  and narrow navigation. Authenticity 5, editorial hierarchy 4, material
  character 5, evidence 4, restraint 5, usability 5, performance 4 and
  accessibility 4.
- Automated accessibility checks passed on desktop and mobile in Chrome.
  The [musician biography](http://127.0.0.1:4171/#about) has a separate PR.
  After merge, sync main, restart the preview, verify the public domain
  against Netlify and record the deployed revision in the release PR.

## December 14, 2026 · Salt Lake City · Release authorized

Creative Portfolio at work.prestonwimberly.com, repository
`prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`. Branch
`codex/portfolio-salt-lake-city` started from `1567266f85d41f248d0c4b6154c251f3307b8979`
(PR #71). Preston confirmed that he lives in Salt Lake City, Utah, and
approved publishing both the About section and the résumé.

Updated About in `app/page.tsx`, the location in `scripts/prepare-portfolio-pdfs.py`
and the one-page `public/downloads/preston-wimberly-resume.pdf`.
`tests/rendered-html.test.mjs` now checks the current city and rejects the
old moving language. Project locations and prior work remain unchanged.

Lint, build, 28 tests, audit and whitespace checks passed. The six pages
and 404 fit at 1440, 390 and 320 pixels. Verified About, the portrait,
keyboard focus and both résumé links. The PDF retains all 12 links and
round bullets. Only its location line changed. After merge, check the
[local preview](http://127.0.0.1:4172/#about) and the live page and PDF
against the merged commit. Record the result in the pull request.

## December 13, 2026 · Passing revision 2 · Release authorized

Creative Portfolio at work.prestonwimberly.com, repository
`prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`. Branch
`codex/passing-hand-revision` started from `e573edda35072e492b9b295a43e931f6028f28e9`
(PR #70). Preston approved replacing the film and merging to main.

The revised `public/video/passing.mp4` corrects the hand close-ups, including
the cut at 20 seconds. The audio packets and timestamps match the first release.
`app/page.tsx` versions the film URL with the first eight characters of its
SHA-256 digest. `tests/motion-study.test.mjs` checks that against the export.
The cover and credits are unchanged. Other local edits remain separate.

The preview passed all 28 tests, lint, audit and whitespace checks. Chrome
and WebKit opened the film and sought to 20 seconds at desktop and mobile
widths. The six pages and 404 passed layout and image checks. No physical
phone or screen reader test. Record the merge, refreshed preview and live
file verification in the pull request.

## December 13, 2026 · Passing · Release authorized

Creative Portfolio at work.prestonwimberly.com, repository
`prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`. Started on
`main` at `6dad8d7d0adecabb656a0131b3d292518e062e6c` (PR #69).
Preston asked to add [Passing](http://127.0.0.1:4172/#passing) under
Independent work and confirmed the music is entirely his. The film
follows Afterlight. The headlights still links to the 60-second cut with
sound effects. The musical credit covers composition and performance.

Changed `app/page.tsx`, `config/images.json`, `tests/motion-study.test.mjs`,
`docs/design-direction.md` and this handoff. Added `public/images/passing.jpg`
and `public/video/passing.mp4`. The Impeccable configuration, local skills
and older typography worktree are untouched.

The preview export passed all 28 tests, lint, dependency audit and
`git diff --check`. Chrome and WebKit checked the feature at 1440, 900,
390 and 320px. The keyboard and touch playback checks at 1440 and 390px
confirmed sound enabled, seeking to 52 seconds and no early MP4 requests.
Physical phones and screen readers remain untested. Preston authorized
pushing and merging `codex/passing-short-film` to main on December 13.
Record the merge, refreshed local preview and live checks in the pull request.

## December 13, 2026 · Writing and Becoming Sir · Release authorized

Creative Portfolio at work.prestonwimberly.com, repository
`prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`. Local branch
`codex/becoming-sir-writing` starts at `6b0f2edb2ca96e8d14ed1d82192c92ce466bd57b`
(Workprint, PR #68). Local main, origin/main and Netlify production
matched that commit at the start of the release.
The pre-existing Impeccable configuration and local skills remain untouched.

Preston requested a dedicated [Writing section](http://127.0.0.1:4172/#writing)
led by [Becoming Sir](http://127.0.0.1:4172/writing/becoming-sir/) and flagged
excessive italics. The local design reserves italics for the surname in the
wordmark. Artwork is unchanged. Afterlight and the musician case follow
Writing under Independent work. The TAP project links to its service pages.
The homepage identifies the piece as a personal essay. The reading page opens
with the title, byline and month, matching the original title-first layout.

Changed files

- `app/page.tsx`, `app/globals.css`, `app/case-studies.css`,
  `components/site-header.tsx`, `components/guitar-campaign.tsx`
- `app/writing/becoming-sir/page.tsx`, `app/writing/becoming-sir/essay.css`,
  `lib/structured-data.ts`, `config/social-cards.json`, `scripts/export-netlify.mjs`
- `tests/assets.test.mjs`, `tests/netlify-export.test.mjs`,
  `tests/rendered-html.test.mjs`
- `README.md`, `DESIGN.md`, `.impeccable/design.json`, `docs/design-direction.md`,
  `docs/launch-checklist.md`, `.codex/SYNC-STATUS.md`

The final preview build passed `npm run quality` (27 tests, zero audit findings)
and `git diff --check`. Chromium and WebKit checked all six routes and the
404 at 1440, 390 and 320px. All 25 essay paragraphs matched the September
PDF after whitespace normalization. The Writing link, reading page, return
link, images and layout passed. Local preview serves the matching static
export with indexing disabled. Physical phones and screen readers untested.
An extra TypeScript check passed for active sources. The unrestricted check
includes an older ignored prototype at `outputs/motion-02/project-case.tsx`
with three errors related to `comparisonNotes`. Leave that copy intact.

Preston authorized pushing and merging the reviewed changes to main on
December 13. Record the merge, refreshed preview and public checks in the
release pull request. The separate musician and archive sites are unchanged.

## December 13, 2026 · Workprint · Release authorized

Preston chose the creative portfolio at work.prestonwimberly.com for a new
film. Repository `prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`,
branch `codex/workprint`, starting at `f6d6fbd3026c3b8cc5e027a0bd885d8a2ccf6d0d`.
The existing Impeccable configuration change and unrelated skills remain
outside this work. Preston authorized pushing and merging the studio demo cut
to main. The prior release, PR #67, matched local main, origin/main and the
published Netlify deployment at the start of this release.

[Workprint](http://127.0.0.1:4172/#workprint) opens Selected work. It pairs
a Blender light table with three animated scenes. On December 13 Preston
chose his [studio demo](https://prestonwimberly.com/#audio-sample) for the
soundtrack. The revised MP4 and ProRes master use the same 32 seconds of
picture with an edit of his acoustic, Telecaster and pedal steel recording.
The source matches the public full mix. Updated `public/video/workprint.mp4`,
the credit in `app/page.tsx` and its test in `tests/motion-study.test.mjs`.
The musician site is unchanged. The band portrait retains its archival credit.
The poster and chapter previews load as responsive stills. Native playback
begins on request. The local preview now serves MP4 byte ranges for seeking.
The existing cover, case studies, résumé and Afterlight remain in place.

Both preview and production builds passed all 26 tests in `npm run quality` with zero
audit findings. Chrome and WebKit checked the five routes and branded 404
at 1440, 390 and 320 px. Film and chapter starts passed at 1440 and 390 px.
Physical devices and screen readers remain untested. Record the merged commit,
preview refresh and public deployment checks in the release pull request.
[December 13 production record and exact files](/Users/prestonsmacbookair/Documents/Codex/2026-12-13/workprint/README.md).

## December 13, 2026 · Portfolio release authorized

Preston asked to push and merge all reviewed portfolio changes to main.
Repository `prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`, branch
`codex/fontshare-typography`, starting commit `5fe80d530467dde296b5010c4096e787d13e1924`.
The dated local reviews below cover this release, including the cover,
type, color, copy, case studies, one-page résumé and Afterlight. The
separate musician and archive sites remain unchanged.

The production-context `npm run quality` passed 25 tests with zero audit
findings. `git diff --check` passed. The main checkout’s résumé files match
this branch, including the approved PDF. The release excludes unrelated
local skills. No missing environment settings were found. The live site
and origin/main both matched the starting commit before release.

This entry records approval and preflight. Record the merge, local sync,
preview and verified Netlify deployment in the release pull request.

## December 13, 2026 · Afterlight · Local preview

Preston asked to include [Afterlight](http://127.0.0.1:4274/#afterlight).
Repository `prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`, branch
`codex/fontshare-typography`, starting commit `5fe80d530467dde296b5010c4096e787d13e1924`.
Earlier local changes are intact. No commit, push, PR, merge or deployment.

- `app/page.tsx` and `app/globals.css` open Writing & independent work with
  one feature linking to the [film and playable E9](https://prestonwimberly.com/afterlight).
  Keep the three selected projects and five writing links in order.
- `public/images/afterlight.webp` matches the published 2240 × 1120
  `cover-v1.webp` from the musician site. That site's recording credit and
  the project notes confirm Preston played both parts. `config/images.json`
  registers the still. No player, audio, film or separate route added.
- Updated `tests/rendered-html.test.mjs`, `docs/design-direction.md` and
  `.codex/SYNC-STATUS.md`.

`CONTEXT=deploy-preview npm run quality` passed all 25 tests with zero
audit findings. Existing Vite source map warnings remain. Checked all five
routes and the 404 in Chromium, Firefox and WebKit at 1440, 390 and 320px.
Checked the feature at 832, 833 and 1024px too, keyboard focus, doubled phone
text, image selection, internal links, reduced motion, static output and both
résumé hashes. Keyboard and emulated touch opened the published page in
Chromium with both controls present. No changes to the musician site.

Local scores out of five are authenticity 5, hierarchy 5, material character 5,
evidence 5, restraint 5, usability 5, performance 4 and accessibility 4.
No screen reader, physical phone or field performance test. Netlify redirects
and headers are configuration checks only. Next, review the local placement.
Portfolio publication requires separate approval.

## December 13, 2026 · Portfolio color and copy · Local preview

Preston requested the color and writing changes for
[the portfolio](http://127.0.0.1:4274/). Repository
`prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`, branch
`codex/fontshare-typography`, starting commit
`5fe80d530467dde296b5010c4096e787d13e1924`. The existing Khand and
Newsreader cover, Lightroom photograph and approved résumé remain intact.
No commit, push, PR, merge or deployment.

### Files changed in this pass

- `app/globals.css` and `app/page.tsx` deepen Aviation Blue to `#203747`,
  place the Willie excerpt on charcoal, move the Southwest Airlines request
  into Jim’s profile and open About with Preston’s career in his own voice.
- `data/projects.ts` and `components/project-case.tsx` cut about one third
  of the visible TAP case text, retain the 170-acre comparison and credits,
  put archive totals in one dated paragraph and use the “Golden Age” steel
  part to explain the session site. The approved résumé supports the
  recording credit, the Texas Monthly details and the workshop roles.
- `components/guitar-campaign.tsx` and `app/case-studies.css` bring the
  speculative label and “The mark you’d never fix.” into the print link
  target. Keep the workshop result separate from the unrun campaign.
- `config/site.json` and `config/social-cards.json` update the homepage
  description and TAP share title. The canonical origin is unchanged.
- Updated `tests/design-system.test.mjs`, `tests/netlify-export.test.mjs`,
  `tests/rendered-html.test.mjs`, `DESIGN.md`, `.impeccable/design.json`,
  `docs/design-direction.md` and `.codex/SYNC-STATUS.md`.

### Checks and follow-up

`CONTEXT=deploy-preview npm run quality` passed all 24 tests with zero audit
findings. Existing Vite source map warnings remain. Checked all five pages
and the branded 404 at 1440, 390 and 320px in Chromium, WebKit and Firefox.
No broken images, overflow or undersized controls surfaced. Checked internal
links, keyboard navigation, film controls, disclosures, reduced motion,
metadata, share cards, retired URLs, crawl controls and script-free static
output. Both résumé links served the approved PDF by SHA-256. Confirmed
the full guitar spread and title fit together at 1366 × 768 and 1440 × 900
in all three engines. DrawBot placed browser captures side by side for
review outside the repository. The quote measures 11.69:1 and white on
Aviation Blue measures 12.36:1.

Local scores out of five are authenticity 5, editorial hierarchy 5, material
character 5, evidence 5, restraint 5, usability 5, performance 4 and
accessibility 4. No screen reader or field performance test. Checked both
redirect rules and targets. The local server does not run Netlify redirects
or response headers. Next, Preston can review this build. Publishing requires
separate approval.

## December 13, 2026 · Homepage photograph · Local preview

Preston selected the frame open in Lightroom, `IMG_6319.DNG`, for the
[portfolio homepage](http://127.0.0.1:4274/). Repository
`prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`, branch
`codex/fontshare-typography`, starting commit
`5fe80d530467dde296b5010c4096e787d13e1924`. Existing full-width design,
Fontshare and résumé work preserved. No commit, push, PR, merge or deployment.

- `public/images/tap-runway-cover.jpg` is a 2880 × 1920 web copy from
  Preston’s 6235 × 4157 Lightroom export. Camera and GPS metadata were
  stripped. The RAW and Lightroom edits are unchanged. The generated
  color study changed equipment details and was excluded from the site.
- `app/page.tsx`, `app/globals.css` and `config/images.json` use this frame
  with a deep blue sky and warm pavement in CSS. The TAP case and existing
  social card retain their own edit. `lib/image-widths.mjs` adds 2000px
  between 1600 and 2880. At 390px and 3× density Chromium fetched 198,846
  bytes of AVIF instead of 368,925. `tests/rendered-html.test.mjs` checks
  the image and source sets. Updated the comment in `tests/design-system.test.mjs`.
- Updated `DESIGN.md`, `.impeccable/design.json`, `docs/design-direction.md`
  and this handoff. The approved one-page résumé is intact. The header and
  About links both returned the approved PDF by SHA-256.

`CONTEXT=deploy-preview npm run quality` passed 24 tests with zero audit
findings. Existing Vite source map warnings remain. Checked all five routes
and branded 404 at 1440, 390 and 320px in Chromium, WebKit and Firefox.
Checked focus and skip links on fresh loads, the hero link, image crops,
the 2.5-second reveal, reduced motion, contrast, link targets, retired paths,
metadata, crawl files and static output. The preview does not simulate
Netlify headers or redirects. No screen reader test or live performance data.

Local scores out of five are authenticity 5, hierarchy 5, material character 5,
evidence 5, restraint 5, usability 5, performance 4 and accessibility 4.
Next, Preston can review the local cover. Publication needs separate approval.

## December 13, 2026 · Portfolio résumé · Local only

Preston requested a stronger one-page résumé featuring The Wild Feathers and
Jamestown Revival for `prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`
(`work.prestonwimberly.com`). Both `codex/portfolio-music-resume` and the
existing `codex/fontshare-typography` preview started at
`5fe80d530467dde296b5010c4096e787d13e1924` (PR #66). The full-width design
and earlier comparison exports remain separate from the résumé changes.

- `scripts/prepare-portfolio-pdfs.py` and
  `public/downloads/preston-wimberly-resume.pdf` give both bands dated roles,
  touring and recording credits, and listening links. The later independent
  archive has a separate entry. The builder checks page count before saving.
- `README.md` documents fontTools and the existing Fontsource packages.
  This entry updates `.codex/SYNC-STATUS.md`. No HTML or CSS changes in this task.
- `npm run quality` passed in the canonical checkout and with
  `CONTEXT=deploy-preview` for the full-width preview. Each passed 24 tests
  with zero audit findings. Existing Vite source map warnings remain.
  The full-width HTML, 404 and robots file matched the prior export.
- Chromium checked five routes and the branded 404 at 1440, 390 and 320px
  in both previews, including links, focus, images, overflow, touch targets
  and reduced motion. The header and About links served the same PDF on
  [4172](http://127.0.0.1:4172/#about) and [4274](http://127.0.0.1:4274/#about).
  Inspected the rendered page and extracted text, all 12 round bullets,
  11 web destinations and the email address. No screen reader test.
  Local previews do not reproduce Netlify redirects or headers.
- Scores out of five for the résumé are authenticity 5, hierarchy 5, material
  character 5, evidence 5, restraint 5, usability 4, performance 5 and
  accessibility 4. The single-column text is selectable. The PDF is untagged
  and phone readers may need to zoom.

Next, Preston can review the [local résumé](http://127.0.0.1:4274/downloads/preston-wimberly-resume.pdf).
No commit, push, PR, merge, deployment or Sites update. Publication requires
separate approval.

## December 13, 2026 · Full-width portfolio · Local preview

Preston preferred the [full-width cover study](http://127.0.0.1:4273/) and
requested a review and refinements across the portfolio. The [complete
preview](http://127.0.0.1:4274/) is on `codex/fontshare-typography` in the
separate worktree for `prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`
(`work.prestonwimberly.com`). Starting commit
`5fe80d530467dde296b5010c4096e787d13e1924`. No overrides. The [earlier
typography preview](http://127.0.0.1:4272/) serves a saved export. Local
only. Nothing committed, pushed, put in a PR, merged or deployed.

### Files and decisions

- `app/page.tsx`, `components/site-header.tsx` and `app/globals.css` place the
  name over the linked runway photograph. The first-person introduction moves
  to Selected Work. Each project has direct links and the archive quotation
  follows the panorama. Writing, About and contact have fewer repeated headings
  and actions. The existing photo is 1280px wide. Prefer a larger original if
  available before publication.
- `components/project-case.tsx`, `app/work/[slug]/page.tsx` and
  `app/case-studies.css` bring the project, role, live link and first visual
  ahead of the brief. TAP pairs the ad with its program and the editorial
  request with its response. The workshop and session cases show both captures
  on desktop and prioritize the phone example on small screens. Each case
  links to the next with a photograph. Project records and clearance notes
  remain intact.
- `app/not-found.tsx` uses the shared navigation and links to Selected Work.
  `config/social-cards.json` replaces the previous homepage slogan.
- `tests/design-system.test.mjs`, `tests/rendered-html.test.mjs` and
  `tests/netlify-export.test.mjs` cover the new title, contrast treatment,
  order of evidence, navigation and paired captures.
- `DESIGN.md`, `.impeccable/design.json`, `docs/design-direction.md` and
  `.codex/SYNC-STATUS.md` record the revised local design. Prior font changes
  in `app/layout.tsx`, `app/fonts/Khand-Variable.woff2` and
  `app/fonts/Khand-OFL.txt` remain in this worktree.

### Verification

`CONTEXT=deploy-preview npm run quality` passed lint, build, 148 responsive
assets, five social cards, 24 tests and audit with zero vulnerabilities.
The default export also passed all 24 tests. Restoring the preview reproduced
the verified hashes for all five pages, 404 and robots file. TypeScript
and whitespace checks passed. Vite's native config and source map warnings
remain. Logs and screenshots are under `outputs/portfolio/`.

Chromium, WebKit and Firefox checked all five routes and the 404 at 1440,
390 and 320px with reduced motion. No broken images, page overflow, duplicate
IDs, active scripts or visible targets under 44px. At 390px the first case
images begin 287–368px from the top, previously 607–829px. Chromium checked
35 local destinations, skip links, keyboard focus, film controls, the print
disclosure, both redirect targets, retired paths, sky contrast and reflow
up to 200% text. Chromium and WebKit followed the cover and next-project
links and returned to the header. Local servers do not emulate Netlify
redirects or headers. No screen reader or live email test.

Local scores out of five are authenticity 5, hierarchy 5, material character
5, evidence 4, restraint 5, usability 5, performance 4 and accessibility 4.
Phone capture widths and enlarged-text issues were corrected in review.
Evidence remains subject to the launch checklist. No production performance
measurements. Next, Preston can review the complete local site. Publishing
requires separate approval.

## December 13, 2026 · Fontshare typography · Local preview

Preston requested a more distinctive type treatment for
`prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`
(`work.prestonwimberly.com`). The first inspection found `50ae69b` on
`codex/jack-photo-feedback`. PR #66 merged during the comparison. Its tree
matched the inspected commit. The separate `codex/fontshare-typography`
worktree starts at `5fe80d530467dde296b5010c4096e787d13e1924`.
No override applied. The canonical checkout and its preview stay separate.

After comparing 36 Fontshare families, the [local preview](http://127.0.0.1:4272/)
pairs Khand with the existing Newsreader italic. Both opening lines end
within one pixel of each other in Chromium and WebKit at 19 widths from
320px to 2560px. The name and title in the header also align. Archivo stays
on small controls. Copy, photography, motion and social cards are unchanged.

- `app/fonts/Khand-Variable.woff2` is the original 23,068-byte Fontshare file.
  `app/fonts/Khand-OFL.txt` includes the copyright notices and SIL OFL 1.1.
- `app/globals.css`, `app/case-studies.css` and `app/layout.tsx` set the display
  weights, size the fallback and drop the unused Archivo 900 import.
- `tests/design-system.test.mjs`, `DESIGN.md`, `.impeccable/design.json`,
  `docs/design-direction.md` and this handoff record the branch treatment.

Locked install, TypeScript, whitespace and local documentation links passed.
After moving temporary comparison scripts out of the lint scan, `npm run quality`
passed lint, build, export, 24 tests and audit with zero vulnerabilities.
Vite reported native config and plugin source map warnings. The bundled
font matches the download byte for byte. No application JavaScript added.

Checked five routes and the branded 404 in Chromium, WebKit and Firefox at
1440, 390 and 320px. No page overflow, broken images or undersized visible
link targets. Existing image crops matched the baseline. Chromium checked
35 internal destinations, keyboard skip and focus, film controls, disclosure,
retired paths and both redirect targets. Delaying Khand at four widths kept
both lines intact in Chromium and WebKit. Reduced motion suppressed image
moves. WebKit briefly transitions link colors on the guitar case in both
versions. No screen reader test. Local preview does not emulate Netlify
redirects or headers.

Local scores out of five are authenticity 5, hierarchy 5, material character 5,
evidence 4, restraint 5, usability 5, performance 4 and accessibility 4.
Project roles, links and contact remain visible. Evidence and approvals
for the underlying projects are unchanged. Review images and logs are under
`outputs/fonts/`, including `desktop-comparison.png` and `mobile-comparison.png`.

Next, Preston can review the pairing. The font change is uncommitted and
unpublished. No release or Sites update is authorized for this preview.

## December 13, 2026 · Portfolio interactions · Release branch

Preston requested four interactions for `prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`
(`work.prestonwimberly.com`). Branch `codex/jack-photo-feedback` starts at
local `main` commit `34928bd5222c4c1a74b771f75a0c4984a9ab9e1c` (PR #65).
Preston approved the stronger second pass for release to main. At the
start of release, local main, fetched origin/main and Netlify production
matched at `34928bd`. This snapshot precedes the merge. No extra worktrees
or missing environment requirements. Untracked skill folders stay local.

- `app/globals.css` opens the [runway photograph](http://127.0.0.1:4172/)
  over 2.5 seconds while the type stays still. The band photograph expands
  from 44% to page width on scroll. A pointer hover brings the Jack’s tooling
  closer. The project title still changes color on hover and keyboard focus.
- `app/case-studies.css` and `components/guitar-campaign.tsx` replace the
  initial fade with a pullback from the Jack’s leather to the full
  [print concept](http://127.0.0.1:4172/work/wimberly-guitars/#print-concept).
  A direct link plays a three-second Blender camera move once, then
  restores the approved still. Scrolling through the case uses the
  responsive still. The unpublished label and full-size link stay visible.
- `public/images/wimberly-jack-reveal.avif` contains 72 frames at 24 fps.
  `public/images/wimberly-jack-reveal-start.webp` holds the opening view
  during loading. Blender 5.3.1 reopened the separate animated scene at
  `outputs/motion-02/The Jack - magazine reveal.blend` with both textures
  packed. The December 12 source remains intact.
- `components/project-case.tsx` and the case study CSS add native controls
  for [both TAP film titles](http://127.0.0.1:4172/work/texas-aviation-partners/#film-direction).
  A wipe reveals Revised over Original. Select Both cuts to see the two
  captioned frames together. Print and browsers without `:has()` show both.
- `tests/rendered-html.test.mjs` checks the group, options and initial state.
  `docs/design-direction.md` and `docs/launch-checklist.md` record the
  approved interactions and scope. No application JavaScript.
- The earlier `.impeccable/config.json` exception retains the portfolio’s
  existing Film direction label, scoped to the exported TAP page.

`npm run quality` passed 24 tests with zero audit findings. Chromium checked
all five routes and the 404 at 1440, 390 and 320px, 35 internal links and
fragments, skip links, focus, images, touch targets, overflow, retired paths
and both redirect destinations. Local preview does not emulate Netlify
redirects or headers. Chromium and WebKit verified the opening crop, full
panorama, direct and scroll reveals, reduced motion and film controls by
keyboard and touch. Reduced motion skips the image moves and wipe. Browsers
without scroll timelines keep the scroll reveals static.

Neither reveal file loaded with reduced motion or on ordinary case scroll.
Both engines passed a repeat with a 1.55-second AVIF delay. On slower
connections the timed return to the still can shorten the camera move.

Local scores out of five were authenticity 5, hierarchy 5, material character 5,
evidence 4, restraint 4, usability 5, performance 4 and accessibility 4.
The existing content and approval limits remain in force. No screen reader
test. The local walkthrough is `outputs/motion-02/portfolio-preview.mp4`.

Next, merge after checks, synchronize main, rebuild the preview and verify
the matching production deploy. Record the final commit and deployment in
the release PR. The separate Sites mirror remains outside this release.

## December 12, 2026 · Guitar print spread and portfolio refinements · Release branch

Preston requested a Blender improvement for `prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`
(`work.prestonwimberly.com`). Started `codex/guitar-print-spread` from
`main` at `406d9786be75815cee6819d28073042fb3d5c68e`, matching fetched
`origin/main` and the published Netlify commit. Preston approved the spread and
the reviewed refinements for release to main. This snapshot precedes the merge.
No override applied. Pre-existing untracked skills and the Sites mirror stay separate.

The homepage keeps the Jack photograph and links to the
[local print concept](http://127.0.0.1:4178/work/wimberly-guitars/#print-concept).
Port 4172 was serving a different project. The spread uses the existing ad
copy and a detail of the original product photograph. The caption labels it
as unpublished. A native disclosure retains the original poster, selectable
copy and uncropped photograph before the existing user-initiated motion study.
Blender 5.3.1 reopened the local `outputs/blender-spread/The first mark.blend`
with both textures packed. Only the 2240 × 1600 WebP and its responsive
variants enter the export. The Blender scene and QA files stay in ignored
`outputs/blender-spread/`.

Selected work names Preston’s TAP contribution, links to the film comparison
and counts archive records. The method note gives the leadership profile as an
example. Updated the tablet crop and TAP share card. The session case links
to listening before the earlier screenshots and groups the mobile evidence.
The static export omits nine unused originals totaling 2,468,446 bytes and
removes inherited social tags from the 404. All originals remain in source.

Changed files

- `app/page.tsx`, `app/globals.css`, `app/case-studies.css`, `components/guitar-campaign.tsx`, `components/project-case.tsx`, `data/projects.ts`
- `config/images.json`, `config/social-cards.json`, `public/images/wimberly-jack-print-spread.webp`
- `package.json`, `package-lock.json`, `scripts/export-netlify.mjs`, `scripts/optimize-images.mjs`
- `tests/rendered-html.test.mjs`, `tests/netlify-export.test.mjs`
- `README.md`, `docs/design-direction.md`, `docs/launch-checklist.md`, `.codex/SYNC-STATUS.md`

Updated the Cloudflare build tools, minimatch override and locked dependencies.
On fnm Node 24.23.0, the clean locked install, TypeScript and Git whitespace
checks passed. `npm run quality` passed lint, built five routes plus the branded
404, generated 148 responsive images and five social cards, and passed all 24
tests. The full audit fell from 12 development findings to zero. All eight
export tests passed in deploy-preview, branch-deploy and production contexts.

Chromium checked all five routes and 404 at 1440, 390 and 320px, 35 internal
links and fragments, the jump, full-size image, keyboard disclosure, skip links,
focus, reduced motion, target sizes, image loading, alt text and overflow.
Nine retired paths and one unknown path returned 404. Both configured redirect
targets loaded. The local server does not emulate Netlify redirects or headers.
WebKit also checked the spread and disclosure at all three widths. An initial
font swap could shift the spread above the viewport. The final anchor spacing
kept the label and full-size link visible. The preview homepage matches the
export. The WebP source, export and served copy have identical SHA-256 hashes.

Checked the tractor, film jump and listening link at 768, 820 and 1024px too.
Local scores out of five were authenticity 5, hierarchy 5, material character 5,
evidence 4, restraint 5, usability 5, performance 4 and accessibility 4. The
campaign has no placement or measured result. Keep the unpublished label.
No local blocker remains. Record the merge, synchronized preview and verified
production deployment in the release pull request.

## December 1, 2026 TAP film comparison

Preston requested a local review of the 170-acre airport film example. Branch `codex/tap-film-direction-preview` starts at `f0f313c`. The [comparison](http://127.0.0.1:4172/work/texas-aviation-partners/#film-direction) follows the airshow ad. Both frames show 0:12. Their captions identify the November 2 original and the November 30 revised cut. The text credits Preston’s November 17 reference edit and producer Jeff Goldblatt’s team for the revision.

Changed `data/projects.ts`, `components/project-case.tsx`, `config/images.json`, `tests/rendered-html.test.mjs`, this handoff, and the two `public/images/tap-land-acquisition-*.jpg` frames. The release audit flagged the TypeScript lint parser’s nested minimatch dependency. Updated its override in `package.json` and `package-lock.json` from 11.0.5 to 11.0.7. A clean locked install, lint, build, all 23 tests, TypeScript, and the dependency audit passed with zero vulnerabilities. Chromium verified both full-size links with the keyboard, the side-by-side layout at 1440px and the stacked layout at 390px and 320px. Preston approved publishing both frames with the “Revised cut” label and authorized the merge and Sites mirror update. The approval is recorded in `docs/launch-checklist.md`. The release pull request records the merge and deployment verification.

## December 1, 2026 local Writing and About preview

Preston requested two homepage edits for local review. Branch `codex/tap-writing-and-relocation` starts at `38cf548`. In `app/page.tsx`, Writing now leads with the [TAP service pages](https://texasaviationpartners.com/capabilities/) and retains all four existing samples in order. About uses the public résumé’s wording for San Marcos, Texas, with a planned move to Salt Lake City, Utah.

The full quality check passed (lint, static export, 23 tests, zero audit findings). Chromium verified the first sample, keyboard activation to the published TAP page, About copy, and layout at 1440, 390 and 320px. Preston approved the [Writing](http://127.0.0.1:4172/#writing) and [About](http://127.0.0.1:4172/#about) previews and authorized merging these edits to main and updating the existing Sites mirror. The release pull request records the merge and deployment verification.

## December 1, 2026 Sites mirror version 11

Preston authorized updating the existing [public Sites mirror](https://preston-wimberly-portfolio.preston-wimberly.chatgpt.site/) to match the [live portfolio](https://work.prestonwimberly.com/). Sites source branch `main` advanced from `7b300cd` to `df8e087`, incorporating the GitHub release `9345e19` and retaining the mirror's existing redirect and 404 handling. Version 11 was published at 11:30 a.m. MST.

All 190 public files matched the production release after accounting for hosting-injected HTML scripts. Chromium opened the three homepage case links, both section shortcuts and Jim Wimberly's profile. The profile and Texas Capital Airshow ad precede the TAP strategy section. The ad images loaded and its transcript opened. Both résumé links served the same one-page PDF as the live portfolio. The homepage and TAP case fit at 1440, 390 and 320px. The expected fonts loaded, both legacy redirects preserved queries, and the retired URLs returned the branded 404. Mirror verification is complete.

## December 1, 2026 hiring portfolio release preparation

- Preston authorized three local changes for `prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`. Branch `codex/hiring-portfolio-preview` starts at `5bf2ed067167b253faa67322dc3d002e87fdb6ec`. After local review, Preston approved these edits and requested the audit fix and release to main.
- The one-page résumé follows the November 29 Utah application’s employment history. It leads with the TAP coordinator role and includes links to writing, brand and web samples. The public version uses email and retains the Salt Lake City relocation plan.
- The homepage introduces Preston’s contribution above the three project links. They open the full case studies. The overview and writing shortcuts jump to their sections. TAP now follows the website comparison with the leadership request, published Jim Wimberly profile, airshow ad and printed program.
- Changed files: `app/page.tsx`, `app/globals.css`, `components/project-case.tsx`, `app/case-studies.css`, `scripts/prepare-portfolio-pdfs.py`, `public/downloads/preston-wimberly-resume.pdf`, `tests/rendered-html.test.mjs`, `docs/design-direction.md`, `docs/launch-checklist.md`, `DESIGN.md`, `.impeccable/design.json`, `package-lock.json` and this handoff.
- Updated only the transitive ESLint dependency `cross-spawn` in the lockfile, from 7.0.6 to 7.1.2. A clean locked install, the full quality gate (lint, build, 23 tests, audit), TypeScript and Git whitespace checks passed. npm reported zero vulnerabilities.
- The [local preview](http://127.0.0.1:4172/) serves the verified PDF, byte-identical to the source. It is one Letter page with six round bullets and eight links. Chromium checked the homepage, four cases and branded 404 at 1440, 390 and 320px. Images rendered, pages fit horizontally, the case links and writing shortcut worked, and the TAP print transcript opened. Netlify handles the two configured legacy redirects in production.
- Local review scores out of five: authenticity 5, hierarchy 4, material character 5, evidence 5, restraint 5, usability 5, performance 4 and accessibility 4. Performance is based on the checked static export and responsive images. Accessibility covers the tested keyboard, layout, link-target and contrast checks.
- This entry records the checked branch before merge. The release pull request records the merged commit, local preview and matching production deployment.

## November 29, 2026 portfolio memoir removal

- Repository `prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`, public
  site `https://work.prestonwimberly.com`. Release branch `codex/remove-sandpaper`
  starts at `98007bea2f1afd6a49328da2038b05b4a78c0099`. Preston requested the
  removal of SANDPAPER and its references from the portfolio and authorized
  release to `main` on November 29, 2026.
- Removed the homepage index entry and feature, standalone route, excerpt,
  schema, sitemap entry, social card, cover, four page images, and chapter PDF.
  The Wild Feathers now links to the session case, numbered 04. Regenerated
  the one-page portfolio résumé without the memoir entry or its introduction
  reference.
- Source and checks changed in `app/page.tsx`, `app/work/[slug]/page.tsx`,
  `app/globals.css`, `app/case-studies.css`, `app/memoir.css`,
  `app/sandpaper/page.tsx`, `config/images.json`, `config/social-cards.json`,
  `data/project-order.mjs`, `data/projects.ts`, `data/sandpaper.ts`,
  `lib/structured-data.ts`, `scripts/export-netlify.mjs`,
  `scripts/prepare-portfolio-pdfs.py`, `tests/assets.test.mjs`,
  `tests/design-system.test.mjs`, `tests/netlify-export.test.mjs`, and
  `tests/rendered-html.test.mjs`. Public files changed in `public/downloads/`
  (résumé and excerpt) and `public/images/` (five manuscript images).
- Updated the active route, product, and design references in `AGENTS.md`,
  `README.md`, `PRODUCT.md`, `DESIGN.md`, `docs/design-direction.md`,
  `docs/launch-checklist.md`, `docs/portfolio-agency-review.md`,
  `.impeccable/config.json`, and `.impeccable/design.json`.
- The export contains five public routes and the branded 404. Lint, build,
  all 23 tests, TypeScript, and the npm audit passed on fnm Node 24.22.3.
  Chromium checked the [local preview](http://127.0.0.1:4172/) at 1440, 390,
  and 320px. Nine retired URLs returned 404. The revised résumé returned 200
  and was text-checked and visually inspected as one letter page.
- Local review scores out of five were authenticity 5, hierarchy 4, material
  character 5, evidence 4, restraint 5, usability 4, performance 4, and
  accessibility 4. The performance and accessibility scores reflect the
  local asset, layout, keyboard, and contrast checks.
- The release pull request records the merge, synchronized local preview, and
  production verification.

## November 26, 2026 mobile case-study captures

- Repository `prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`, public
  site `https://work.prestonwimberly.com`. Release branch
  `codex/portfolio-mobile-case-captures` starts at
  `9facd6754b99e6cfa26e9071107e0f0f26870678`, matching fetched
  `origin/main`. Preston authorized the fixes and release to `main`.
- The Wimberly Guitars and session case studies lead with their existing
  390px homepage captures at widths up to 760px. Each phone caption links
  to the original desktop capture at full size. The desktop views retain
  both historical images in their original sequence. The edits are in
  `data/projects.ts`, `components/project-case.tsx`,
  `app/case-studies.css`, and `docs/design-direction.md`.
- `node .codex/workflow.mjs check` passed with 24 tests and zero dependency
  audit vulnerabilities. Chromium on the [local preview](http://127.0.0.1:4172/)
  verified first image selection and zero horizontal overflow at 1440, 390,
  375, and 320px. At phone widths, each case showed one phone capture and a
  keyboard-focusable full-size link with a 44px minimum target. Both original
  images returned HTTP 200.
- The release pull request records the merge, synchronized local preview,
  and production verification.

## November 26, 2026 portfolio photo alt text

- Repository `prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`, public
  site `https://work.prestonwimberly.com`. Local branch
  `codex/portfolio-photo-alt-text` starts at
  `3eb56a0b19fc553473de30778d6b4ca46ae69378`. Preston approved the suggested
  wording from the November 25 review CSV and authorized its release to `main`.
- Applied the approved wording to six photographs across nine placements in
  `app/page.tsx`, `data/projects.ts`, and `components/guitar-campaign.tsx`.
  Updated the two existing homepage alt assertions in
  `tests/netlify-export.test.mjs`.
- `node .codex/workflow.mjs check` passed on Node 24.22.3 with 24 tests and
  zero npm audit findings. The build reported its existing Vite configuration
  and sourcemap warnings. All nine exported alt attributes matched the CSV
  exactly. The preview confirmed the exact wording and loaded photos at 1440,
  390, and 320px across the homepage and the three affected case studies.
- Record the merge, synchronized [local preview](http://127.0.0.1:4172/),
  and production verification in the release pull request.

## November 25, 2026 TAP case-study role

- Repository `prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`, public
  site `https://work.prestonwimberly.com`. Release branch
  `codex/tap-case-study-copy` starts at `00592c5`, matching GitHub `main`
  at the release check. Preston authorized publishing this update.
- The TAP case leads with “Led the website redesign and launch” and describes
  the service pages, leadership profile, navigation and launch review. The
  case-specific role is set in `data/projects.ts` and displayed by
  `components/project-case.tsx` with spacing in `app/case-studies.css`.
- `node .codex/workflow.mjs check` passed with 24 tests and zero audit
  vulnerabilities. Desktop at 1440px and mobile at 390px and 320px showed
  the approved copy, working images and the Airshow ad anchor.
- The release pull request records the merge, local preview rebuild and
  verified Netlify deployment.

## November 24, 2026 local Status action

- Local branch `codex/website-status-action` starts at `633165b`, matching freshly fetched `origin/main` at the start of the work.
- The Codex **Status** action and `node .codex/workflow.mjs status` report the checkout, Git branch and local changes, and compare the running preview home page with the existing local build. The shared action is documented in [README](../README.md).
- macOS verification matched the home page at [127.0.0.1:4172](http://127.0.0.1:4172/) to `netlify-dist/index.html`. The Git index and build file were unchanged during the Status check.
- Preston authorized release on November 24. The pull request records the merge, local preview, and production verification.

## November 24, 2026 opening index and case-study evidence

- `prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`, canonical site
  `https://work.prestonwimberly.com`. Local branch
  `codex/portfolio-evidence-and-tablet-hero` starts at
  `07aa722b8ea46ea3c2c997cff5a8c8161e2d335d`. Preston approved the three portfolio
  refinements and their release to `main`.
- At 1050px and below, opening-index facts sit beneath their project names.
  The tall split hero requests the largest approved tractor candidate,
  1280 pixels wide. The stacked hero uses viewport-based image selection.
- The guitar gallery heading reads “Earlier website captures.” The original
  TAP city report URL and October 2 date appear beside Before / After, with
  responsive wrapping and a 44px minimum link target.
- Changed `app/globals.css`, `app/page.tsx`, `app/case-studies.css`,
  `components/project-case.tsx`, `data/projects.ts`, `DESIGN.md`,
  `.impeccable/design.json`, `docs/design-direction.md`, and this handoff.
- `npm run quality` passed on fnm Node 24.22.3 with 24 tests and zero audit
  findings. TypeScript and `git diff --check` passed. The build reported the
  existing Vite configuration and sourcemap warnings.
- Local browser checks covered hero layout and source selection from 320 to
  1440px, both breakpoint edges, 2× phone image selection, the TAP citation’s
  location, focus and wrapping, and the guitar gallery’s heading and captions.
  Chromium checked all six public pages and the 404 file. Chromium and WebKit
  checks covered the touched views and verified the recent motion feedback.
- Editorial QA scores out of five were authenticity 5, hierarchy 4, material
  character 5, evidence 4, restraint 5, usability 4, performance 4, accessibility 4.
- The release pull request records the merge, synchronized local preview, and
  production verification.

## November 24, 2026 tap feedback and navigation

- `prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`, canonical site
  `https://work.prestonwimberly.com`. Local branch `codex/portfolio-tap-feedback`
  starts at `03745987bd72abe41775f211b2359b2cbb573642`. Preston approved the CSS
  changes, local verification, and release to `main`.
- Links show a translucent Airframe Aluminum tap highlight on touch-capable
  devices. The fine-pointer navigation underline appears immediately.
  The 160ms editorial link fades and the opt-in Jack video are preserved.
  Changed `app/globals.css`, `DESIGN.md`, `.impeccable/design.json`,
  `docs/design-direction.md`, and this handoff.
- `npm run quality` passed on fnm Node 24.22.3 with 24 tests and zero audit
  findings. The bundled app Node could not load Sharp. The passing build
  reported the existing Vite configuration and sourcemap warnings.
- Local Chromium checked all six routes and the branded 404 file at 1440, 390,
  and 320px, including keyboard focus and disclosures, pointer and reduced-motion
  behavior, and Jack playback. WebKit touch emulation confirmed the highlight
  at 390px. Reviewed both legacy redirect definitions in `netlify.toml`.
  The loopback preview serves the export through Python's static server.
- Editorial QA (1–5): authenticity 5, hierarchy 4, material character 5,
  evidence 4, restraint 5, usability 4, performance 4, accessibility 4.
- The release pull request records the merge, synchronized local preview, and
  production verification.

## November 23, 2026 Sites mirror refresh

- With Preston’s approval, refreshed the [public Sites mirror](https://preston-wimberly-portfolio.preston-wimberly.chatgpt.site/).
  At publication, canonical Mac `main`, `origin/main`, and
  [Netlify deploy `6b052dac580864b603f69f4f`](https://app.netlify.com/projects/preston-wimberly-portfolio/deploys/6b052dac580864b603f69f4f)
  matched commit `03745987bd72abe41775f211b2359b2cbb573642`.
- Fast-forwarded the Sites source branch in an isolated checkout and published
  version 8 as `appgdep_6b0532960cfc81919ac60d02efd4c6f8`. The Sites deployment
  package used the static export with branded 404 handling and reused the
  published Netlify image encodings where the builds differed.
- All six public pages and the branded 404 matched that Netlify deploy after
  accounting for hosting-injected scripts. All 219 checked assets
  and crawl files matched byte for byte. Chromium checks passed at 1440, 390,
  and 320px for motion, keyboard disclosures, and image loading. The minimum
  sampled text contrast was 5.67:1.
- In that check, both legacy aliases returned 404 on Sites and 301 on Netlify.
  [Profile Showcase](https://chatgpt.com/profile) selection was unverified.

## November 23, 2026 portfolio release preparation

- Preston authorized “push and merge to main” for the portfolio opening,
  About, contrast, type, spacing, motion, and related design documentation.
  Release branch `claude/opening-about` starts from GitHub main
  `111959001e164e9c2eae5bcd1a087548d42268ca`.
- The release includes the site changes and test, design and product records,
  and file-scoped Impeccable exceptions, including the approved SANDPAPER
  section label. The separate November 20 Sites handoff, local skills, hook
  cache, critique snapshots, and generated output remain local.
- Release checks passed: `npm run quality` (24 tests, zero audit findings)
  and `git diff --check`. The scoped Impeccable export scan reported zero
  warnings and 12 advisories. The stage photo is already published.
  Photographer credit, place, and date are unrecorded.
- The release pull request records the merge, synchronized preview, and
  verified deployment through the existing Netlify project.

## November 23, 2026 contrast, type, spacing, and motion

- Repository `prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`, site
  `https://work.prestonwimberly.com`. Implemented on `claude/opening-about`
  from inspected HEAD `111959001e164e9c2eae5bcd1a087548d42268ca`. The prior
  opening index and About work remains in the working tree. This pass is local
  and uncommitted.
- Fixed the SANDPAPER interiors label, homepage contact link hover, and Writing
  label hover exit. Set shared 16px mobile gutters, aligned fixed spacing to
  4px steps, and aligned the About photo and label at tablet widths. Separated
  section and project title sizes, unified the project body sizes, and refined
  the TAP, guitar campaign, and SANDPAPER heading levels.
- Fine-pointer feedback uses Emil Kowalski’s 160ms CSS ease-out. The nav rule
  appears immediately in reduced-motion mode. Keyboard navigation and native
  disclosures respond immediately. The static export includes no application
  JavaScript.
- This pass changed `app/globals.css`, `app/case-studies.css`,
  `app/memoir.css`, `components/project-case.tsx`,
  `tests/design-system.test.mjs`, `docs/design-direction.md`, `DESIGN.md`,
  `.impeccable/design.json`, and this handoff.
- `npm run quality` passed (24 tests, zero audit findings), along with
  TypeScript and `git diff --check`. The build reported existing Vinext
  configuration and sourcemap warnings. Chromium checked all six pages and the
  branded 404 at 320, 390, 760, 761, 768, 820, 1024, and 1440px. The minimum
  measured HTML text contrast was 5.67:1, including sampled hover states.
  No overflow, broken images, or application scripts appeared in the export.
  Verified the 16px gutters, focus, keyboard disclosures, reduced motion, and
  fine and coarse pointer states in Chromium emulation.
- Editorial scores (1–5): authenticity 5, hierarchy 4, material character 5,
  evidence 4, restraint 5, usability 4, performance 4, accessibility 4.
  The preview checks cover the local static export.
- Impeccable export-hook triage: static detection raised 28 warnings. Added
  six rule-specific exceptions in `.impeccable/config.json` for 27 validated
  false positives or documented design choices, scoped to named exports.
  Chromium verified the reported insets and campaign type. Preston then
  confirmed that “Inside the manuscript” stays as the SANDPAPER section label.
  Added an exception scoped to that rule on the SANDPAPER export. The
  seven-page rerun reports zero warnings and the same 12 advisories.
- Next: Preston reviews the rebuilt [local portfolio preview](http://127.0.0.1:4172/).
  Commit and release await separate approval.

## November 23, 2026 Impeccable product record

- Claude Code ran `/impeccable init` on `main` at
  `111959001e164e9c2eae5bcd1a087548d42268ca`. Preston confirmed: hiring leaders
  and client collaborators carry equal weight; success is an email inquiry, a
  résumé download, or a case study read; Sandpaper is portfolio evidence.
- Added [PRODUCT.md](../PRODUCT.md) (product truth only, drawn from AGENTS.md,
  the README, the launch checklist, and `data/projects.ts`) and
  `.impeccable/config.json` recording the code-first build path. No DESIGN.md,
  code, or visual change. README links the new record.
- Checks: prohibited-term scan and `git diff --check` passed. Nothing committed.
  The November 20 entry below was already uncommitted and is preserved.
- Then ran `/impeccable document`: added [DESIGN.md](../DESIGN.md), recording
  the shipped Prairie Airframe tokens and components from `app/*.css`, and the
  `.impeccable/design.json` sidecar. Preston named the North Star "Warm Object,
  Cool Frame" and confirmed #4B382C as Walnut. Saddle and Field Olive are
  recorded as defined but unused; the 2px `--radius-detail` variable is unused.
  `docs/design-direction.md` remains the dated rationale.
- Ran `/impeccable critique` on the homepage: 23/32, report in
  `.impeccable/critique/`. Preston chose the opening and About first.
- Branch `claude/opening-about` (from `main` at `1119590`, uncommitted):
  `app/page.tsx` adds a four-row opening index linking to new row anchors
  (`#texas-aviation-partners`, `#wimberly-guitars`, `#wild-feathers`,
  `#sandpaper`), with facts restating existing cleared proof lines. About
  top-aligns the photo, moves its caption below the image, and caps
  paragraphs at 62ch (`app/globals.css`). Documented in
  `docs/design-direction.md` and DESIGN.md.
- Validation: `npm run quality` passed (24 tests, 0 audit findings). Reviewed
  at 1440, 390, and 320px: no overflow or broken images.
- Environment: this shell's PATH puts ChatGPT.app's bundled Node first, and
  `sharp` fails to load under it. Use `/opt/homebrew/bin` first.
- Open: the stage photo has no recorded credit, place, or date. Remaining
  critique items (résumé at the close, link arrows, "useful" in three lines)
  are not started.
- Next: Preston reviews the branch; commit only with approval.

## November 20, 2026 Sites version 7

- With Preston’s approval, published Sites version 7 as
  `appgdep_6b011de2dfe08191b3bfc00d4c8b9a23` from commit
  `111959001e164e9c2eae5bcd1a087548d42268ca`, which matched GitHub `main` and
  [Netlify deploy `6af3d16ab6e205574babc38f`](https://app.netlify.com/projects/preston-wimberly-portfolio/deploys/6af3d16ab6e205574babc38f).
  The isolated build used the static export with branded 404 handling.
- All 24 tests passed and npm audit found zero findings. The six public pages
  and branded 404 matched the export after accounting for the injected
  Cloudflare script. All 219 checked assets matched. Chromium checks at 1440,
  390, and 320px found no overflow or broken loaded images.
- The Sites static host served the redirect file as an asset. A Worker routing
  adapter passed local redirect and 404 checks. Sites reused version 7 when
  given a replacement package from the same commit. The adapter was never
  deployed.

## November 10, 2026 homepage evidence release preparation

- Repository `prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`, site
  `https://work.prestonwimberly.com`. Preston approved the review suggestions,
  then requested “push and merge to main.” Reviewed
  `fda2be0140921ca219db4498754eb942d2d9728f` on `claude/homepage-evidence`.
  The release branch `codex/portfolio-homepage-evidence` starts from
  `f779843130caccb3d5ddc31c6545d0ab10790b65` on `origin/main` and contains
  the final reviewed files. Claude's intermediate commits remain local.
- Restored the shorter opening. The TAP homepage card cites the October 2 city
  report, with the airshow ad in the case study. Kept the archive counts, TAP
  crop, and 16:9 About image. The guitar copy identifies the Jack build waitlist
  and the Heirloom in development. Captions identify the guitar screenshots as
  earlier captures. About and the downloadable résumé credit the first two
  Warner Bros. studio albums. Updated the design notes, content checklist, and
  Mac checkout documentation.
- Release files: `app/page.tsx`, `app/globals.css`, `data/projects.ts`,
  `AGENTS.md`, `README.md`, `docs/design-direction.md`, `docs/launch-checklist.md`, this handoff,
  `package.json`, `package-lock.json`, `scripts/prepare-portfolio-pdfs.py`,
  and `public/downloads/preston-wimberly-resume.pdf`.
- Pinned React, React DOM, and React Server DOM Webpack to 19.2.9 to resolve
  [GHSA-xqc2-xf4c-x3h3](https://github.com/advisories/GHSA-xqc2-xf4c-x3h3).
  Locked install, `npm run quality` (24 tests, zero audit findings), TypeScript,
  and whitespace checks passed. Chromium checked six public routes and the
  branded 404 at 1440, 390, and 320px. Checked keyboard skip navigation,
  reduced motion, crawl files, and both redirect targets. Rendered and checked
  the one-page Letter résumé and verified the served file. The local preview
  does not exercise Netlify redirects or headers.
- The pull request records the final merge, published Netlify deploy, and
  verification of the synchronized [local preview](http://127.0.0.1:4172/).
  The prior untracked skill folders are preserved.

## November 10, 2026 homepage evidence edits, local branch only

- Repository `prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`, site
  `https://work.prestonwimberly.com`. Started from `main` at
  `f779843130caccb3d5ddc31c6545d0ab10790b65`, matching fresh `origin/main`.
  Work is committed on local branch `claude/homepage-evidence` at Preston's
  request. Not pushed, merged, or deployed. The earlier uncommitted edits to this file, `AGENTS.md`,
  `README.md`, and the untracked `.agents/skills/` folders were carried onto
  the branch unchanged.
- Preston asked Claude to make the edits it judged would make the portfolio
  most compelling after a read-only review of the live site. Evidence was the
  weakest category, so the edits surface facts already cleared in
  `docs/launch-checklist.md`. No new claims were added.
- `data/projects.ts`: new optional `homepageProof` and `homepageImageCrop`
  fields. Homepage result lines now state the October 2 City Manager's Weekly
  Report feature and the Texas Capital Airshow program ad for TAP, the two
  models, build journal, and waitlist for the guitars, and the 410/209/125
  record counts for the archive. Case-study `outcomeTitle` headings are
  unchanged. The TAP outcome now leads with the dated city feature.
- `app/page.tsx`: the opening paragraph adds one sentence on Texas Monthly
  advertising and The Wild Feathers' Warner Bros. years, both already stated
  in About. The TAP homepage capture is scaled so the browser scrollbar at its
  right edge falls outside the frame; the source file is untouched.
- `app/globals.css`: the About photograph frame is 16:9 to match the
  photograph, removing the black bars above and below it.
- `docs/design-direction.md` records the decisions.
- Validation: lint, static export, and all 24 tests passed. `npm run quality`
  then exits non-zero on a new critical advisory for
  `react-server-dom-webpack` 19.2.0 to 19.2.8 (GHSA-xqc2-xf4c-x3h3). npm
  proposed 19.3.1 at the time. See the later 19.2.9 patch above.
  The local export was reviewed in Chromium at 1440,
  390, and 320px on the homepage: no horizontal overflow, no broken images,
  no visible controls under 44px at 390px. Case-study pages, keyboard, and
  reduced motion were not rechecked. Local preview does not reproduce Netlify
  headers or redirects.
- Still needed from Preston: a measured result or named quote for TAP, a
  waitlist count or sale for the guitars, a portrait that shows his face with
  date, place, and credit, and how to describe Jim Wimberly's relationship.
- Next: Preston reviews the wording. Push and release only on his explicit
  request, after the dependency advisory is decided.

## November 9, 2026 dependency audit and Netlify monitoring

- Repository `prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`, site
  `https://work.prestonwimberly.com`. Started from synchronized `main` at
  `7d451391f3206fb648d4ee24364e9a6d8986a624`. Release branch
  `codex/portfolio-dependency-rum-fixes`.
- `package.json` and `package-lock.json` pin `minimatch@11.0.5` under
  TypeScript ESLint and `@vercel/og@1.0.3` under Vinext. The latter brings
  in `satori@0.33.5`. Pin Satori's `fflate` to `0.7.5` to keep the patched
  dependency tree. The candidate Vinext update introduces a Worker import
  that breaks the current Node-based static export. The scoped overrides
  keep that export and its Sharp social cards working. A future `next/og`
  feature would require Vinext's newer image-response integration.
- `netlify.toml` permits the exact RUM script URL on the canonical domain and
  its collector URL. `tests/deployment-context.test.mjs` guards that scope.
  `docs/launch-checklist.md` records the hosted check and retention requirement.
  Netlify dashboard controls were untouched. Preview and alias origins retain
  their separate script behavior.
- On Node 22.13.0, locked install, lint, static export, all 24 tests, TypeScript,
  and whitespace checks passed. Full and production-only npm audits report
  zero findings. The local preview passed all six routes and the branded 404
  at 1440, 390, and 320px. Chromium loaded the actual RUM script under the
  proposed policy and attempted the expected collector POST on two pages.
  The test intercepted the requests before sending metrics. An unrelated
  same-origin script stayed blocked. The live CSP still blocks RUM until the
  change is deployed.
- Preston requested “push and merge to main” and verification of live collection
  and analytics history. The release PR records the matching production deploy,
  live browser verification, and the dashboard comparison.

## November 9, 2026 Texas Capital Airshow advertisement

- Repository `prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`, site
  `https://work.prestonwimberly.com`. Started from `main` at
  `4cb3a3f17fa573572439140dab1b7b430235882e`. Release branch
  `codex/texas-capital-airshow-ad`. The starting commit matched fresh
  `origin/main` and the ready production deploy. Existing local documentation
  and skills edits remain outside the release.
- Preston supplied the ad artwork and two photographs of the souvenir program.
  The Texas Aviation Partners case study presents the uncropped ad after the
  website outcomes, followed by its text transcript and the program photos.
  The printed page establishes placement. The cover supplies event context
  and the November 7–8, 2026 dates. Each image links to the full-size file.
- Changed `data/projects.ts`, `components/project-case.tsx`,
  `app/case-studies.css`, `config/images.json`, this handoff, and three images
  under `public/images/` named `tap-texas-capital-airshow.png`,
  `san-marcos-regional-airport-print-ad.webp`, and
  `texas-capital-air-show-program-cover.webp`.
- Lint, static export, all 23 tests, TypeScript, and `git diff --check` passed.
  `npm run quality` exits on the same 10 moderate development dependency
  advisories. The production-only audit reports zero. The browser loaded all
  six routes and the branded 404 at 1440, 390, and 320px. Checked keyboard
  focus, the transcript, all three original file links, responsive AVIFs,
  aspect ratios, and overflow. The three served originals match Preston’s
  files byte for byte. Local preview cannot reproduce Netlify headers or
  redirects. Review scores out of 5 were authenticity 5, hierarchy 5,
  material character 5, evidence 5, restraint 5, usability 4, performance 4,
  and accessibility 4. These checks cover the local build.
- Preston requested “push and merge to main” after the 10 development
  dependency findings were disclosed. The fresh release gate reproduced the
  same audit report after all 23 tests passed. The release pull request
  records the merge, preview rebuild, and production verification.

## November 4, 2026: instruction maintenance, local only

- Repository: `prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`. Inspected branch `main` at `4cb3a3f17fa573572439140dab1b7b430235882e`. Preston authorized a project-instruction review; no commit or release is authorized by this task.
- Updated `AGENTS.md` with current scope, autonomy, Git authorization, and compact prose rules. Clarified equivalent explicit release requests where needed. Existing project identity, technical checks, content-clearance rules, optional design references, and prior local edits are preserved.
- Documentation checks: local links and Claude import, instruction consistency, exact intended-file scope, and `git diff --check`. Site builds, browser checks, previews, and production verification are outside this documentation-only task.
- Next: use these local instructions for subsequent work. The dated sections below remain historical evidence; verify Git and hosting state before treating an older release candidate as current or unfinished.

Verified September 15, 2026. Read [README.md](../README.md), [AGENTS.md](../AGENTS.md),
and applicable local instructions. [CLAUDE.md](../CLAUDE.md) imports the shared rules.

## November 4, 2026 code audit and cleanup release preparation

- Repository/site: `prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`,
  `https://work.prestonwimberly.com`. Started on `main` at
  `1e75ee4dd124068f26cc3ebfa4ae2ba3a5b237e1` (matched `origin/main`). Work is
  on branch `claude/code-audit-2026-11-04`. Claude committed and pushed the
  cleanup as `2aa8a4c6b790bd0f18d6c0949e75cc237f1d0abe` in
  [PR #47](https://github.com/prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood/pull/47).
  After independent review and disclosure of the 10 moderate development-only
  advisories, Preston requested "merge to main" on November 4. This authorizes
  the scoped release with that disclosed audit exception. This entry records
  preparation; final merge and published-deploy evidence belongs in the PR.
- Multi-agent audit across React/TS, dead code, CSS, build scripts/tests,
  exported output/headers, and repo hygiene; each finding adversarially
  verified (44 confirmed with duplicates, 19 rejected).
- **Fixed, high:** all four `/work/` pages, live and local, rendered title,
  description, canonical, robots, Open Graph, and Twitter tags in a hidden
  `<body>` div. Cause: async `generateMetadata` is streamed when the export
  request has no user agent. Fix: `htmlLimitedBots: /.*/` in `next.config.ts`
  plus a user agent on export renders. New test asserts metadata is in `<head>`
  on every exported page. The old `includes()` assertions could not catch it.
- **Fixed:** internal links now use the trailing-slash canonical form
  (`trailingSlash: true`), removing a 301 hop per click. Home canonical,
  sitemap, and JSON-LD now use `https://work.prestonwimberly.com/`. The 404
  drops the homepage `og:url`. The export no longer publishes ~480 KB of unused
  framework JS and manifests. New tests cover local asset resolution and the
  absence of runtime files. `/video/*` gets a one-day cache header.
- **Cleanup:** removed dead `accessNote`, `liveIsReference`,
  `homepageImagePosition`; shared image widths in `lib/image-widths.mjs`;
  `role="group"` on the labelled social-sequence div; ESLint now lints
  `build/`; dead/duplicate CSS rules; stale 404 mobile header offset (66→104px);
  double memoir anchor offset; Tailwind source scanning off (no utilities were
  used). Removed unreferenced `public/og.png` and seven unused
  `config/images.json` entries (originals in `public/images/` kept).
  Marked `DESIGN-SYSTEM.md` and `design-system/.../MASTER.md` superseded and
  updated the image-prompt palette. `.playwright-mcp/` is now gitignored.
- **Dependencies (dev only):** vite 8.3.5, @cloudflare/vite-plugin 1.67.0,
  wrangler 4.157.0, `npm audit fix`. Audit went from 17 findings (3 high) to 10
  moderate (typescript-eslint minimatch; vinext satori). Both need breaking
  upgrades; vinext 1.4.3 requires React 19.3. Production audit: 0.
- Validation: `npm run quality` passes lint, build/export, and 23/23 tests,
  then exits non-zero only on those 10 moderate dev advisories. `tsc --noEmit`
  and `git diff --check` pass. Browser: computed styles of every element on
  all six routes at 1440px and 390px are identical to live production; 320px
  has no overflow or broken images; no local console errors.
- Independent Codex review started at `2aa8a4c` and found no introduced
  React, TypeScript, export, or visual defects. All six routes were checked
  at 1440px, 390px, and 320px; keyboard navigation, disclosure, reduced motion,
  image loading, and the corrected memoir anchor were verified. The fresh
  release quality run again passed lint, build/export, and 23/23 tests, then
  exited only on the same 10 moderate development advisories. Production-only
  audit reports zero vulnerabilities; no audit policy was changed.
- **Known hosting exception:** Netlify injects its Real User Monitoring script,
  which the site CSP (`script-src 'none'`) blocks and logs as a live console
  error. Preston chose to preserve its dashboard metrics on October 17; leave
  this hosting control unchanged until further authorization.
- Only the canonical worktree is active. The tracked canonical `SITE_URL`
  default is present; a local `.env` is optional. Preserve the unfinished
  README and historical handoff edits outside this release commit.
- Next action: merge PR #47 after hosted checks, synchronize local `main`,
  rebuild and restart the tracked preview, and verify the matching ready
  production deploy and public-domain metadata. Record final evidence in the PR.

## October 19, 2026 guitar campaign motion release preparation

- Repository/site: `prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`,
  `https://work.prestonwimberly.com`. Started on `main` at
  `e65431be370248543b20d4bb20f4403ecdc3dcaf`; working branch is
  `codex/guitar-motion-study`. Preston requested a refined Higgsfield study
  beside the campaign concept and a still homepage, then requested “push and
  merge to main” after the seven existing dependency findings were disclosed.
  This authorizes the scoped release with that exception. Final merge and
  deployment evidence belongs in the release PR; this entry records preparation.
- Generated one Seedance 2.5 take from the existing product photograph.
  The later camera move was too strong, so the opening second was selected,
  slowed with motion interpolation, and encoded as a five-second H.264 study.
  Both controls and the body outline stay in frame. The installed file is
  `public/video/wimberly-material-study-refined.mp4`: 1280×720, 24 fps,
  5.000 seconds, 799,625 bytes, no audio, fast-start metadata. Original
  photograph and `public/video/wimberly-material-study.mp4` are preserved.
- Changed `components/guitar-campaign.tsx`, `components/project-case.tsx`,
  `app/case-studies.css`, `data/projects.ts`, `tests/motion-study.test.mjs`,
  `docs/design-direction.md`, this handoff, and the new MP4. The player is
  visible after the print concept and before collapsed campaign treatments,
  with native controls, no autoplay/loop, and explicit AI-motion disclosure.
  The homepage source is unchanged. Existing README and older handoff edits
  are preserved. No applicable overrides were found.
- Validation: final `npm run quality` passed lint, responsive/social generation,
  build/static export, and all 20 tests. Its full dependency audit still fails
  with the same seven high affected entries from the existing `braces` advisory
  GHSA-vfj7-8cjw-p6xm. No dependency or audit-policy changes. Code, React, and
  TypeScript reviews found no actionable defects; lint and no-emit TypeScript
  checks also passed in review. Fresh release rerun again passed lint,
  build/export, and all 20 tests, then failed solely on those same seven audit
  entries. Production-only dependency audit reports zero vulnerabilities.
  `git diff --check` passed.
- Browser: all six routes at 1440px, 390px, and 320px without overflow, broken
  images, or application runtime scripts. Exactly one video, on the guitar
  case study. Visually reviewed the source, generated frames, refined frames,
  and desktop/phone presentation. Verified keyboard play/pause and complete
  five-second playback without error, with reduced motion enabled. The video
  stays paused before interaction. Editorial scores, 1–5: authenticity 4,
  hierarchy 4, material character 4, evidence 4, restraint 5, usability 4,
  performance 4 provisionally, accessibility 4. No field-performance or formal
  accessibility audit is claimed.
- Preview: `http://127.0.0.1:4172/work/wimberly-guitars/#campaign-motion-title`,
  serving the freshly built export. Source/export/served video parity checked.
  Generation brief, full take, inspection frames, browser evidence, and check
  logs are preserved under ignored `outputs/guitar-motion-2026-10-19/`.
  GitHub CLI account `prestonwimberly-rgb` has ADMIN permission on the exact
  origin. Fresh `origin/main`, starting HEAD, and the published ready Netlify
  production deploy match `e65431be370248543b20d4bb20f4403ecdc3dcaf`.
  Only the canonical worktree is active; the tracked SITE_URL default is present
  and a local `.env` is optional. No hosting settings or environment values changed.
- Next action: commit and push the intended scope, merge the PR, synchronize
  local main, rebuild/restart the preview, and verify the matching production
  deployment, visible study placement, and served MP4. The audit remains open.

## October 19, 2026 homepage headline release preparation

- Repository/site: `prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`,
  `https://work.prestonwimberly.com`. Started on `main` at
  `af54b46ff02df7361155b05123c4bf30be61022d`; local branch is
  `codex/portfolio-headline`. Preston requested “push and merge to main” after
  the seven existing dependency findings were disclosed. This authorizes the
  scoped release with that exception. Final merge and deployment evidence
  belongs in the release PR; this entry records preparation.
- Replaced the homepage headline with “Clear direction. Finished work.”
  in `app/page.tsx`, matched `config/social-cards.json`, and updated existing
  assertions in `tests/rendered-html.test.mjs` and
  `tests/netlify-export.test.mjs`. Preserved the existing typography and layout.
  This handoff is the only additional file changed. Existing README and older
  handoff edits were preserved. No applicable overrides were found.
- Validation: `npm run quality` passed lint, image/social generation,
  build/static export, and all 20 tests. Its dependency audit still fails with
  seven high affected dependency entries tracing to the existing `braces`
  advisory GHSA-vfj7-8cjw-p6xm. The release rerun has the same result;
  production-only audit reports zero vulnerabilities. No dependency or
  audit-policy changes.
  `git diff --check` passed. Code, React, and TypeScript reviews found no defects.
- Browser: all six public routes checked at 1440px, 390px, and 320px; no
  horizontal overflow, broken images after loading, missing alt attributes,
  or application runtime scripts. Homepage screenshots at each width and the
  generated social card were visually inspected. Keyboard skip navigation and
  visible focus work. Headline review scores, 1–5: authenticity 4, hierarchy 4,
  material character 4, evidence 4, restraint 5, usability 4, performance 4
  provisionally, accessibility 4. No field-performance or formal accessibility
  audit is claimed. Local Python preview does not reproduce Netlify redirects
  or security headers; production was not checked for this local copy change.
- Preview rebuilt and started with `node .codex/workflow.mjs preview`:
  `http://127.0.0.1:4172/`. GitHub CLI account `prestonwimberly-rgb` has ADMIN
  permission on the exact origin. Fresh `origin/main`, starting HEAD, and the
  published ready Netlify production deploy match `af54b46ff02df7361155b05123c4bf30be61022d`.
  Only the canonical worktree is active. The tracked SITE_URL default is present;
  a local `.env` is optional. No hosting settings or environment values changed.
- Next action: commit and push the intended scope, merge the PR, synchronize
  local main, rebuild/restart the preview, and verify the matching production
  deployment and public headline. The dependency audit remains open.

## October 17, 2026 audit refinements — release preparation

- Repository/site: `prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`,
  `https://work.prestonwimberly.com`. Started on `main` at
  `65e2ac2f13705df8f9040c61277bd6ef972d4c1e`; release branch is
  `codex/portfolio-audit-refinements`. Preston requested the audit changes,
  supplied the newsletter feature, and then explicitly requested "push and
  merge to main" after the remaining seven braces findings were disclosed.
  This authorizes the scoped release with that recorded exception. The
  pre-existing README and older handoff edits remain excluded from the commit.
  No applicable overrides were found. Final merge/deploy status belongs in
  the release PR; this entry records preparation.
- Added project names to case-study openings, a visible linked contact email,
  contrasting hover/focus states, and SANDPAPER in the next-project sequence.
  The four `/work/` exports and separate memoir route remain intact.
- TAP now cites its feature in the public City Manager’s Weekly Report dated
  October 2, 2026. The original municipal ArcGIS item and content were checked;
  `docs/launch-checklist.md` records the source and claim boundaries. No
  endorsement, traffic, audience, or financial result was inferred. Removed
  repetitive guitar/session outcome paragraphs. Added existing project dates
  to the résumé source and regenerated its one-page letter PDF.
- Updated Sharp to 0.35.5, Cloudflare Vite plugin to 1.63.1, and Wrangler to
  4.149.0 through the supported dependency chain. The new Sharp/librsvg advisory
  is removed. Exported 404 metadata now has exactly one `noindex, nofollow`
  directive. Regression checks cover the complete next-project cycle and 404.
- Changed site/code/assets: `app/page.tsx`, `app/globals.css`,
  `app/case-studies.css`, `app/sandpaper/page.tsx`, `app/work/[slug]/page.tsx`,
  `components/project-case.tsx`, `data/project-order.mjs`, `data/projects.ts`,
  `package.json`, `package-lock.json`, `scripts/export-netlify.mjs`,
  `scripts/prepare-portfolio-pdfs.py`,
  `public/downloads/preston-wimberly-resume.pdf`,
  `tests/rendered-html.test.mjs`, and `tests/netlify-export.test.mjs`.
  Documentation: `docs/design-direction.md`, `docs/launch-checklist.md`, and
  this handoff. The existing README diff remains unrelated.
- Validation: locked `npm ci --engine-strict --no-fund` passed; fresh
  `npm run quality` passed lint, responsive/social generation, build/static
  export, and all 20 tests, then failed the unchanged all-dependency audit
  policy with seven high affected dependency entries, all from the existing
  unpatched `braces` advisory GHSA-vfj7-8cjw-p6xm. Production-only audit is
  zero. No forced downgrade or weakened threshold. Explicit TypeScript check
  and `git diff --check` passed. Independent code, React, and TypeScript
  reviews found no actionable defects. The release rerun again passed lint,
  build/export, all 20 tests, and TypeScript; its audit reports exactly the
  same seven braces entries and zero production findings. No new advisory
  or functional failure was accepted. Release evidence is ignored under
  `outputs/audit-release-2026-10-17/`.
- Browser: six local public routes at 1440px, 390px, and 320px; no overflow,
  broken images, missing alt attributes, duplicate IDs, application runtime
  scripts, or visible sub-44px controls found. Checked corrected hover/focus,
  skip navigation, native disclosure, reduced motion, email, source link,
  sequential routes, and single 404 robots directive. The PDF is one letter
  page and was rendered and visually reviewed. Source/export/preview PDF
  hashes match; all 83 local link/fragment checks passed. The Python
  preview does not reproduce Netlify HTTP redirects/security headers.
- Preview: `http://127.0.0.1:4172/`, serving the freshly rebuilt local export.
  Evidence is ignored under `outputs/audit-refinements-2026-10-17/`, including
  the complete quality log, audit JSON, screenshots, and résumé render.
- Remaining hosted control: Netlify RUM is injected on production but blocked
  by the existing CSP. Official docs provide a dashboard disable control,
  not a repository setting; disabling deletes its dashboard metrics. Hosted
  settings are unchanged. Preston explicitly chose to preserve existing
  metrics for now; leave this control unchanged until further authorization.
- Release preflight: GitHub CLI account `prestonwimberly-rgb` has ADMIN on the
  exact origin. Fetched `origin/main`, local starting HEAD, and the published
  Netlify production commit match `65e2ac2f13705df8f9040c61277bd6ef972d4c1e`.
  Only the canonical worktree is active; no stale worktrees were found. The
  tracked SITE_URL default is present; a local `.env` is optional and absent.
  Hosting settings, RUM, domains, and access controls are unchanged.
- Next action: commit and push the intended scope, merge the PR after hosted
  checks, synchronize local main, rebuild/restart the preview, and verify the
  matching production deployment and public changes. The full quality gate
  remains failed solely on the recorded braces advisory.

## October 5, 2026 release preparation

- Preston explicitly requested "push and merge to main" for the career/client
  refinement below. GitHub CLI is authenticated as `prestonwimberly-rgb` with
  ADMIN permission on the exact origin. Fetched `origin/main` and Netlify's
  published production commit both remain `b36558423b1fc52d6517fcf445901588fd6c9460`.
  Only this canonical worktree is active; the configured origin and optional
  SITE_URL default are present. No hosting settings or environment values changed.
- Updated development tooling to `@cloudflare/vite-plugin` 1.62.5 and Wrangler
  4.147.0, plus compatible transitive security fixes in the lockfile. Locked
  `npm ci --engine-strict --no-fund` passed. The supported Node minimum remains
  compatible with the tracked Netlify Node 22.13 setting.
- Fresh `npm run quality`: lint, build/export, and all 19 tests passed; the
  all-dependency audit still fails with seven high findings tracing to one
  unpatched `braces` advisory (GHSA-vfj7-8cjw-p6xm). Production-only audit has
  zero vulnerabilities. The upstream advisory lists no patched release;
  npm's forced fix would downgrade the framework/lint tooling, so it was not run.
- Preston explicitly approved releasing with the documented `braces` audit
  exception after reviewing the remaining findings and passing functional and
  production-only checks. Commit/push/merge and production verification follow
  this preparation record; the release PR records their final status. No audit
  configuration or threshold was weakened. Pre-existing README and September 17
  handoff edits remain unrelated and must stay uncommitted.
- Additional intended files: `package.json` and `package-lock.json`. Evidence:
  ignored `outputs/career-client-review/release-*.log` and audit JSON files.
  The local preview was restarted from the freshly rebuilt `netlify-dist/` at
  `http://127.0.0.1:4172/`. This is a local preparation record, not a release.

## October 5, 2026 career and independent-client refinement

- Repository/site: `prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`,
  `https://work.prestonwimberly.com`. Canonical Mac root confirmed from Git.
  Started on `main` at `b36558423b1fc52d6517fcf445901588fd6c9460`; local work
  is on `codex/portfolio-career-client-refinement` at that same commit.
  Nothing was staged, committed, pushed, merged, or deployed. Existing README
  and September 17 handoff edits were preserved. No overrides were found.
- Keep/change judgment: keep the visual direction, typography, photography,
  project structure, voice, and ownership record; reconcile résumé facts and
  make the TAP result and independent-project invitation more specific.
- Changed files in this task: `app/page.tsx`, `data/projects.ts`,
  `scripts/prepare-portfolio-pdfs.py`, `public/downloads/preston-wimberly-resume.pdf`,
  `docs/launch-checklist.md`, `docs/portfolio-agency-review.md`, and this handoff.
  The README diff was already present and was not edited in this task.
- Résumé: regenerated from the existing ReportLab builder, preserving its
  one-page letter layout. TAP reads as launched, with independent execution
  and company leadership review/approval. The authoritative archive's
  `content/concerts.json`, `content/photos.json`, and `content/sources.json`
  contain 410, 209, and 125 records, matching its public shows, archive, and
  sources ledgers. Counts are dated October 5, 2026 in both résumé and case.
  No archive files or historical résumé variants were edited.
- TAP: clarified the delivered path from capabilities to airport experience
  and contact, plus leadership profiles, Field Notes, and field photography.
  The business problem, decision, before/after captures, responsibilities,
  and documented leadership request/response are preserved. The company's
  airport operating figures are not attributed to the redesign.
- Contact: names brand positioning, website launch/refresh, photography, and
  sales materials. Agency/in-house roles and the existing session-musician
  link remain. No prices, availability promise, form, or services page added.
  No people-management, hiring, or budget authority inferred; the guitar
  campaign remains explicitly speculative and unlaunched.
- Validation: final `npm run quality` passed lint, image/social generation,
  build/static export, and all 19 tests, then failed `npm audit` with 14
  vulnerabilities (10 high, 4 moderate) in development/build dependencies.
  Separate `npm audit --omit=dev` passed with zero vulnerabilities. Package
  manifests and lockfile are unchanged; the full quality gate is not green.
- Browser: reviewed all six public routes and branded 404 at 1440px, 390px,
  and 320px. No overflow, missing alt attributes, duplicate IDs, runtime
  scripts, or sub-44px visible controls found. All 34 local link/fragment
  checks passed. A transient preview socket error affected one TAP image at
  390px; a targeted retry loaded all six images with no browser errors and
  returned HTTP 200 for that exact AVIF. Visually reviewed contact, TAP
  outcomes/comparison, archive counts, and the rendered one-page résumé.
- Keyboard skip link/focus and reduced motion passed at all three widths.
  Crawl files, canonical metadata, original asset paths, and both legacy
  redirect targets were checked. Eleven relevant external URLs returned 200.
  The source, exported, and preview-served résumé PDFs are byte-identical.
  `git diff --check` passed. The Python preview does not emulate Netlify
  redirects/security headers; no deployment or form submission was tested.
- Editorial scores (1–5): authenticity 5, hierarchy 4, material character 4,
  evidence 3, restraint 5, usability 4, performance 4, accessibility 4.
  Evidence remains weakest: consistency and delivered capabilities were
  improved, but no redesign-specific traffic, inquiries, revenue, savings,
  testimonial, or performance result is documented. The earlier 40% traffic
  claim remains unresolved and excluded. No new Lighthouse or formal
  assistive-technology audit is claimed.
- Local preview: `http://127.0.0.1:4172/`, serving the synchronized local
  `netlify-dist/` via the documented `.codex/preview.py` command with PORT 4172.
  Logs, screenshots, PDF render, browser/link results, image retry, and audits
  are in ignored `outputs/career-client-review/`.
- Next concrete action: review the local copy and résumé. Resolve dependency
  maintenance before treating the full gate as passing, and collect dated TAP
  result evidence before adding business metrics. Any release needs separate
  authorization; the historical authorizations below do not cover this work.

## September 17 agent-skill cleanup

- This change was made in a Claude Code session on the Mac checkout, directly on `main`, at Preston's request. It changed agent skills and skill docs only; site files did not change. Committed the 21 previously untracked `.agents/skills/` folders (`72e455c`), then removed 13 generic ones (`b365584`). Kept `release`, `preston-creative-direction`, `react-patterns`, `vite-patterns`, `frontend-a11y`, `seo`, `systematic-debugging`, `verification-before-completion`. Netlify published `b365584` at 13:02 UTC, and the live site returned 200.
- **Open:** the tracked `.claude/skills/` folder, added in PR #32, holds 19 skills. As of November 10, it includes 12 of the 13 removed from `.agents/skills/`. Claude Code loads that folder. Preston has not yet decided whether to prune it.
- Local `main` matched `origin/main` after the push. No browser review or `check` action was run for these skill-only commits.
- The release baseline below is the September 15 snapshot. Recheck Git and Netlify before treating it as current.

## Verified release baseline

- Repository: [prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood](https://github.com/prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood).
- Canonical checkout: `C:\Users\pwimb\Documents\GitHub\Preston-Wimberly-Portfolio-Oxblood`.
- Live site: [https://work.prestonwimberly.com](https://work.prestonwimberly.com). Netlify project: `preston-wimberly-portfolio`.
- PR [#41](https://github.com/prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood/pull/41) is merged. At the start of this review, local `main`, freshly fetched `origin/main`, and Netlify's published production commit matched `b610aa11911a486c7d069e18174ede87e9669ec1`.
- Production deployment `6aa992e2a68bf80008a4ca9f` is ready and published at `2026-09-15T18:56:10.755Z` on branch `main`.
- This snapshot was checked on September 15. Earlier public-route checks remain dated evidence. No production form submission or manual browser review was performed for these documentation edits; fresh automated release checks are listed below.

## Completed preceding audit

- Branch `codex/repository-docs-audit-2026-09-15` started from `1b5715f` and was released through PR #41. That completed release is the baseline above.
- Corrected stale pre-release handoffs and made `.codex/README.md` eligible for version control in `.gitignore`; those local pointers had been ignored and absent from GitHub. Updated README with the shared pointer and post-release recording rule. Replaced the two configured Bash/jq hooks with Node equivalents after reproducing the missing-jq failure.
- Shared rules remain in AGENTS, Claude imports them, and this is the single current-state handoff. Shared files do not synchronize private conversations or independently prove Claude loaded them.

## Files in the preceding audit

- `README.md`
- `.gitignore`
- `.codex/README.md`
- `.codex/SYNC-STATUS.md`
- `.claude/settings.json`
- `.claude/hooks/guard-files.mjs`
- `.claude/hooks/eslint-fix.mjs`

## Earlier implementation verification

Release checks were rerun after Preston's September 15 authorization. The
independent pre-merge review found no release-blocking defects.

- `node .codex/workflow.mjs check`: The quality gate passed lint, build/static export, 19 tests, and npm audit with zero vulnerabilities. The Claude hook migration passed 39 protected/allowed path and lint-hook cases; lint passed again after editing the hooks.
- Passed after the audit edits: local README links/anchors, active `@AGENTS.md` imports, workflow actions, and Git diff whitespace. All configured Claude hooks passed syntax and harmless-event checks. These checks do not verify a running Claude session. The `.codex/README.md` pointer is included with its `.gitignore` exception so fresh checkouts receive it.
- No full factual review of website claims, hosted environment-variable review, or production form test was performed. The README now separates the September 15 repository/deploy check from the September 14 hosted-setting evidence.

## Preserved work and remaining issues

The formerly untracked `.agents/skills/` additions were committed and pruned on September 17 (see above). Preserve `scripts/build-creative-director-resume.py` if it is present; it is unrelated work. Preserve the September 11 worktree and Prairie Airframe direction. The old shell hook files remain for history; settings now call the Node hooks.

## Historical evidence

Earlier site and content-clearance evidence remains in Git history and docs/launch-checklist.md. No new content or rights approval was obtained. Earlier handoff versions remain in Git history; do not treat their pre-release next actions as outstanding after the verified merge above.

## Continuing after this release

Fetch `origin/main`, inspect the checkout and uncommitted work, and read these
shared files before continuing. Preserve the named drafts and historical worktrees.
The release PR records its final merge and deployment; do not create a separate
documentation release just to embed its own merge commit here. Recheck deployment
state when needed. Existing Claude Code sessions need to reload changed instructions.

## Current documentation review

- Date: September 15, 2026. Branch: `codex/readme-verification-2026-09-15`,
  based on the verified release baseline above.
- Clarified the date of hosted SITE_URL evidence and the release bookkeeping rule. Kept the verified build, export, Node version, and quality commands.
- Changed files: `README.md` and `.codex/SYNC-STATUS.md`.
- Release authorization: Preston requested "push and merge to main" after this
  four-repository documentation review. This covers its scoped commit, push,
  PR, merge, local synchronization, preview refresh, and routine production release.
  The release PR for this branch records the final merge and deploy evidence.
- Validation passed: Markdown structure and line endings, local links and heading
  anchors, active Claude import, tracked shared files, workflow/action targets,
  README Node/port values, and `git diff --check`.
- Authorized release check: `node .codex/workflow.mjs check` passed.
  Lint, the static build/export, all 19 tests, and npm audit passed with zero vulnerabilities. The existing Vite native-loader compatibility warnings remain non-blocking; no dependency or configuration change was made.
- Next action: complete the authorized release and record final verification in
  its PR. On a later task, inspect Git and Netlify before treating this snapshot
  as current; do not repeat a release already completed in that record.
