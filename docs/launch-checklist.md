# Portfolio launch checklist

This document separates what is technically ready from decisions and claims that
still need Preston’s approval. It is a release checklist, not authorization to
deploy or change external services.

## Recommended domain strategy

Keep `prestonwimberly.com` as the session-musician website. Give the professional
portfolio a dedicated subdomain: **`work.prestonwimberly.com`**.

This makes the relationship clear without forcing two different audiences into
one homepage. The word “work” is direct, memorable, and broad enough to hold
writing, brand, editorial, communications, and web engagements.

The approved canonical production origin is
`https://work.prestonwimberly.com`. Keep the root musician site and its `www`
hostname unchanged.

Custom-domain release sequence:

1. Add `work.prestonwimberly.com` to the existing Netlify site and configure the
   DNS record without changing the apex musician site.
2. Wait for DNS and TLS to resolve, then verify the homepage, four case studies
   and essay on the custom hostname.
3. Set the Netlify production environment variable `SITE_URL` to
   `https://work.prestonwimberly.com` and rebuild production.
4. Confirm canonical tags, Open Graph URLs, sitemap entries, and `robots.txt`
   use the custom origin.
5. Make the custom hostname the primary site domain and confirm the Netlify
   hostname redirects to it once the custom release is healthy.
6. Re-run the route, header, social-preview, and performance checks below.

## Content and rights verification

Preston confirmed on August 12, 2026 that the website content and image use
listed below are cleared for this portfolio. Deployment, domain, and release
steps remain separate approvals.

### Texas Aviation Partners

- December 17, 2026. Preston requested updated views and process credits.
  The [tower](../public/images/tap-san-marcos-tower.webp),
  [apron](../public/images/tap-san-marcos-apron.webp) and
  [CAF hangar](../public/images/tap-san-marcos-caf.webp) are renders from
  TAP’s [published model](https://texasaviationpartners.com/experience/#khyi-3d),
  version `v-41425b786994`, with the controls hidden. The [tour](https://texasaviationpartners.com/experience/#khyi-tour)
  uses Late light. The other two views use Daylight. The model’s Sources
  & limits panel documents the building and terrain data. TAP’s release
  records document Blender, Three.js, WebGL and the text-generated
  Higgsfield materials. Credit Codex for coding assistance. Keep the
  earlier approved still in source. Preston approved the three new views
  and process credits for release on December 17.
- December 17, 2026. Preston identified the San Marcos 3D model as his work
  and requested a portfolio feature. The [central apron still](../public/images/tap-san-marcos-model.webp)
  matches the [TAP homepage](https://texasaviationpartners.com/#san-marcos-title).
  The [interactive model](https://texasaviationpartners.com/experience/#khyi-3d)
  documents 63 city building footprints, five aerial traces, TxGIO imagery
  from 2021 and USGS terrain from 2017. Keep the illustrative label. The
  December 14 homepage capture predates the current headline. Preston
  approved the feature and still for release on December 17.
- On December 1, 2026, Preston approved publishing the two 0:12 frames of
  the 170-acre title card in the TAP case and its Sites mirror. The November 2
  frame is labeled “Original cut” and the November 30 frame “Revised cut.”
  Final sign-off and public release of the film remain unconfirmed.
- Preston confirmed the newsletter feature on October 17, 2026. The original
  public [City Manager’s Weekly Report, October 2, 2026](https://storymaps.arcgis.com/stories/61b3e40ae8e04c339a7e1d7a9e3ed35d#ref-n-97qaa8)
  was checked through the City of San Marcos’s published ArcGIS content. Its
  Airport section describes TAP’s redesigned website and links to the live
  domain. This supports the dated feature statement in the case study; it does
  not establish an endorsement, audience size, traffic increase, or business
  result. The report is public and identifies its audience as city employees.
- Preston confirmed on September 11, 2026 that the TAP website is live.
  `https://texasaviationpartners.com/` was checked directly and shows the
  operating, development, and advisory website documented in the case study.
- Rechecked October 5, 2026: the public site still presents operate, develop,
  and advise, an airport operating record, leadership profiles, Field Notes,
  and contact. The portfolio and downloadable résumé describe delivered
  capabilities; no measured redesign result is established by these pages.
- Keep the August and September 11, 2026 captures together as the original
  comparison. The December 14 capture shows the control tower and the revised
  headline on the [live site](https://texasaviationpartners.com/).
- The retired airport-expansion article URL now redirects to Field Notes.
  The portfolio writing sample instead links directly to the live Jim Wimberly
  profile at `https://texasaviationpartners.com/about/jim-wimberly/`.
- The previous 40% traffic claim remains unverified and excluded from public
  copy. Confirm the metric, comparison dates, and measured release before use.
- Preston confirmed on September 11, 2026 that company leadership wanted the
  site to show more of Jim Wimberly's Southwest Airlines experience in the
  1980s and 1990s and his understanding of a successful aviation culture.
  The case study connects that request to the published Jim Wimberly profile,
  which was checked directly for its airport-to-airline career narrative and
  discussion of people, accountability, service, and operations. This is a
  specific editorial response, not a claim of measured business impact.

### The Wild Feathers

- Portfolio use is cleared for the archive’s current working record: 410
  performance records, 209 archive records, seven flagship stories and one
  supporting road record, six chronological chapters, and 125 source records.
  Verified against the live archive and the local build on September 12, 2026;
  the previous clearance recorded 384 performance, 193 archive, and 110 source
  records. The story and chapter counts are unchanged.
- Rechecked October 5, 2026: the authoritative archive's `content/concerts.json`,
  `content/photos.json`, and `content/sources.json` contain 410, 209, and 125
  records respectively. The public `/shows/`, `/archive/`, and `/sources/`
  ledgers showed the same totals. The case study dates these counts October 5,
  2026. The hiring résumé links to the published essay “Willie in Las Vegas.”
- The archive is verified live at `https://thewildfeathersband.com`, checked
  September 12, 2026: HTTP 200 from Netlify on a production deploy of `main`,
  valid TLS with HSTS, canonical origin and `robots.txt` pointing at that
  domain, and 239 sitemap URLs matching the local build. It is publicly
  indexable. The earlier clearance recorded this deployment as pending; that
  is now historical. Existing publication is not permission to publish new or
  uncleared material, and this portfolio change does not authorize an archive
  release.

### Wimberly Guitars

- December 14, 2026 local review includes the live desktop and phone views
  with the [Blue Hour recording](https://wimberlycustomguitars.com/#blue-hour).
  The print concept remains separate from the workshop release.

- On December 12, 2026, Preston approved the Blender print spread for the
  portfolio. It uses the existing Jack photograph and ad copy. The campaign
  remains speculative. No print placement or launch is claimed.
- On December 13, 2026, Preston approved the three-second Blender camera
  move over the same spread for the portfolio. The print concept remains
  labeled as unpublished.
- Preston is the founder. The [workshop website](https://wimberlycustomguitars.com/)
  has a build waitlist for The Jack and accepts expressions of interest for
  The Heirloom, which is in development. Checked November 10, 2026.
- Portfolio use of `wimberly-reference.avif` and
  `wimberly-workshop-hero.avif` is cleared. The reference object is used as a
  documented source for the material system; the workshop hero remains outside
  the case-study evidence sequence.

### Session-musician website

- December 14, 2026 desktop and phone captures show the live session site
  and [Golden Age](https://prestonwimberly.com/#golden-age). The session
  biography correction has its own local review and release scope.

- Two decades across guitar, pedal steel, bass, studio recording, television,
  and touring are confirmed.
- Add inquiry or booking evidence only if verified evidence becomes available.

## Deploy-preview acceptance

- Confirm preview and branch deploys return `Disallow: /` in `robots.txt` and
  emit `noindex, nofollow` metadata.
- Test `/`, every `/work/.../` route, both legacy redirects, and an unknown URL.
- Open `/#writing`, read `/writing/becoming-sir/`, then use All writing to return.
  Check the byline and all 25 paragraphs against Preston’s September 2026 PDF.
- Play `/films/passing/` and `/films/workprint/` with captions. Check the
  three Workprint starts at 00:04, 00:12 and 00:20, their case links and
  the return links. Confirm the sitemap contains only the nine canonical URLs.
- Open `/frontier-silence/` directly. Check the poster before Enter, playback,
  drag, pinch or scroll, seeking, hidden controls, replay and the MP4 fallback.
  Confirm the film alone has the hashed player and that the recording and
  video accept byte ranges.
- Follow Contact to the homepage email address. Check the About studio
  paragraph, film link and one-page résumé.
- Check 1440px desktop, 390px mobile, and the 320px narrow-phone edge case.
- Confirm keyboard focus order, visible focus styles, skip links, image alt text,
  and reduced-motion behavior.
- Confirm no horizontal overflow, missing images, browser console errors, or
  unexpected runtime scripts.
- Check all nine social cards at 1200×630, including the essay and three films.
- Confirm email, internal, and approved external links.
- Inspect response headers for CSP, frame protection, content-type protection,
  permissions policy, referrer policy, and cache rules.
- Run `npm run quality` locally and retain its complete passing output with the review.

## Production release

- Obtain explicit approval for the final copy, images, claims, and public links.
- Capture a before/after mobile and desktop Lighthouse comparison from the same
  location and test conditions.
- Confirm the production canonical origin and indexing policy.
- Verify favicon, title, description, canonical, Open Graph image, Twitter card,
  sitemap, robots file, redirects, security headers, 404, and TLS on production.
- Confirm Netlify Real User Monitoring loads `/.netlify/scripts/rum` on the
  canonical domain and can report to its collector. The CSP grants those exact
  URLs. Keep Real User Monitoring enabled to retain the dashboard history.
  [Netlify Real User Monitoring](https://docs.netlify.com/manage/monitoring/real-user-monitoring/).
- Submit or refresh the final sitemap only after the intended primary hostname is
  serving the approved release.
- Monitor the first production deploy for broken routes, image errors, and form
  or email-link failures.

## Google Search Console

- Use `https://work.prestonwimberly.com/sitemap.xml` as the sitemap submission.
- Add or select the appropriate Search Console property, verify ownership, and
  submit the sitemap through the Sitemaps report.
- Do not add a DNS verification record until Google provides the exact TXT or
  CNAME value for the chosen property. Preserve all existing DNS records.
- Validate the homepage and one case study with Google’s URL Inspection and
  Rich Results tools after the production deploy is live.

## Repository consolidation

The active repository is
`prestonwimberly-rgb/Preston-Wimberly-Portfolio-Oxblood`. The legacy portfolio
repository appears redundant once this version is approved and live, but it
should not be deleted. Recommended sequence:

1. Confirm the legacy repository contains no unique content, issues, deploy hooks,
   domain configuration, or history that still matters.
2. Add a short archive notice pointing to the active repository.
3. Disable any obsolete deploy hook.
4. Archive the legacy repository in GitHub only after explicit approval.

Archiving is preferable to deletion because it preserves history and remains
reversible.
