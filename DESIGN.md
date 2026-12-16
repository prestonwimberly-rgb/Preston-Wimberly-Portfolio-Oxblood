---
name: Preston Wimberly Portfolio
description: Prairie Airframe, an editorial working portfolio built on a warm object inside a cool frame.
colors:
  prairie-bone: "#e8e1d4"
  airframe-aluminum: "#a7a8a3"
  instrument-black: "#252624"
  walnut: "#4b382c"
  aviation-blue: "#203747"
  wright-brick: "#8b3f2f"
  saddle: "#7a4f32"
  field-olive: "#646455"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Khand, Khand Fallback, Arial Narrow, Arial, sans-serif"
    fontSize: "14.78cqw"
    fontWeight: 560
    lineHeight: 1.01
    letterSpacing: "-0.033em"
  headline:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(1.875rem, 3.4vw, 4rem)"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Khand, Khand Fallback, Arial Narrow, Arial, sans-serif"
    fontSize: "clamp(2.125rem, 3.95vw, 4.25rem)"
    fontWeight: 570
    lineHeight: 1.04
    letterSpacing: "-0.014em"
  body:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  essay:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(1.1875rem, 1.05rem + 0.45vw, 1.4375rem)"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0.1em"
  metadata:
    fontFamily: "IBM Plex Mono, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    letterSpacing: "0"
rounded:
  none: "0px"
spacing:
  "1": "8px"
  "2": "16px"
  "3": "24px"
  "4": "32px"
  "5": "40px"
  "6": "48px"
  "7": "56px"
  "8": "64px"
  "9": "72px"
components:
  cover:
    textColor: "{colors.prairie-bone}"
    typography: "{typography.display}"
  text-link:
    textColor: "{colors.instrument-black}"
    typography: "{typography.label}"
    height: "44px"
  text-link-hover:
    textColor: "{colors.wright-brick}"
  site-header:
    backgroundColor: "{colors.prairie-bone}"
    textColor: "{colors.instrument-black}"
  contact-section:
    backgroundColor: "{colors.aviation-blue}"
    textColor: "{colors.white}"
  site-footer:
    backgroundColor: "{colors.instrument-black}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
---

# Design System: Preston Wimberly Portfolio

This file records the Prairie Airframe system as it is implemented in
`app/globals.css` and `app/case-studies.css`. Tokens above are normative.
The reasoning and dated decisions behind them
live in [docs/design-direction.md](docs/design-direction.md); when the two
disagree, check the CSS and update whichever file is stale.
[DESIGN-SYSTEM.md](DESIGN-SYSTEM.md) records the superseded Oxblood direction.

## Overview

**Creative North Star: "Warm Object, Cool Frame"**

The runway photograph leads the homepage. Preston’s name sits across the
sky. The Creative Director & Producer label and navigation sit above it. The
image and its caption link to the Texas Aviation Partners case study.

Khand and italic Newsreader share the name. Upright Newsreader
carries the narrative. Archivo handles navigation and captions. IBM Plex
Mono marks numbers, dates and identifiers.

**Key Characteristics:**
- Square construction; no radius and no shadow anywhere in the system.
- Fine 1px Aluminum rules separate sections, captions, and list rows.
- Asymmetric editorial grid that alternates image and text sides.
- Captions sit directly beneath the image and preserve available credits.
- Short, functional motion with full reduced-motion support.

## Colors

A warm paper-and-ink system with one blue for authority and one brick red used
as a measured signal.

### Primary
- **Aviation Blue** (#203747) carries the project labels and the full-width
  contact section. White and Prairie Bone both meet AAA on Aviation Blue.

### Secondary
- **Wright Brick** (#8b3f2f) marks section numbers, chapter indexes, writing
  labels, link hover and text selection. It meets AA on Prairie Bone.

### Tertiary
- **Saddle** (#7a4f32) and **Field Olive** (#646455): approved palette members,
  defined in CSS and currently unused. Prairie Bone on Saddle is tested to meet
  AA. Reserve them for evidence that needs a warm field, not for decoration.

### Neutral
- **Prairie Bone** (#e8e1d4) is the page background and the text color over
  the runway photograph.
- **Instrument Black** (#252624) sets the body text and fills the image
  frames, the excerpt from “Willie in Las Vegas” and the footer. It meets
  AAA on Prairie Bone.
- **Walnut** (#4b382c): secondary ink for caption credits, metadata lines, and
  list separators. AAA on Prairie Bone, AA on Airframe Aluminum.
- **Airframe Aluminum** (#a7a8a3) separates sections and fills writing rows
  on hover. It meets AA against Instrument Black.
- **White** (#ffffff): text on Aviation Blue, Instrument Black, and Wright
  Brick.

### Named Rules
**The Measured Signal Rule.** Wright Brick marks; it never fills. Use it for a
rule, a number, a label, or a hover state, never as a section background, and
never as small text on Instrument Black.

**The Aluminum Is Structure Rule.** Airframe Aluminum is a rule or fill, never
text on Prairie Bone and never the color of an essential control.

**The Tested Pairing Rule.** Verify solid colors in
`tests/design-system.test.mjs`. Check the name and navigation against the
actual runway crop at desktop and phone widths, including during the reveal.

## Typography

The [Fontshare preview](docs/design-direction.md#fontshare-preview--december-13-2026)
uses one self-hosted Khand variable file for weights 300–700. Fontsource
supplies Archivo 400, 500, 600 and 700, Newsreader 400, 400 italic and 600,
and IBM Plex Mono 400 and 500.

### Hierarchy
- **Display** pairs “Preston” in Khand 560 at 14.78cqw with “Wimberly” in
  Newsreader 400 italic at 0.96em. The small-screen size is 14.5cqw. Keep
  both words on one line. Reserve italics for the surname in this pairing.
  Section headings and Contact use upright Khand.
- **Headline** uses Newsreader for editorial headings and the introduction
  to Selected Work.
- **Title** uses Khand for homepage project names, case titles and
  next-project links.
- **Body** (Newsreader 400, 17px base, 1.6): reading text, held to a 46rem
  measure. Project premises and proof paragraphs share the fluid body size.
- **Label** uses Archivo 700 uppercase for desktop navigation, section
  numbers, text links and the footer. At 650px and below, use Archivo 600
  in mixed case for navigation.
- **Metadata** (IBM Plex Mono 400, 0.75rem): chapter numbers and years.

### Named Rules
**The Name.** Keep the first name upright and the surname italic. Repeat
the pairing in the smaller home link on interior pages.

**The True Data Rule.** IBM Plex Mono appears only for real numbers, dates,
and identifiers, never as texture.

**The Twelve Pixel Rule.** Interface text and metadata stay at 12px or larger.

## Layout

The homepage opens with a full-width runway photograph. Its caption leads
into a short first-person introduction under Selected Work. Alternate the
first two project photographs and text columns. Keep the band photograph
static and full width. Set the first-person excerpt in upright Newsreader on
Instrument Black. Follow it with Writing, Independent work, About, contact and the footer.
Keep the Southwest Airlines request with the Jim Wimberly profile.

Use the project name as the main heading on each case. Keep the role and
live link near the title, with the first artifact ahead of the longer brief.
Place credits and capture dates beneath each image. On phones, give the
guitar and session captures a link to the desktop version. Close each
case with a photograph, the next project name and a directional arrow
inside one link. Keep Selected Work, the résumé and a direct email link in each case footer.

Use 16px gutters through 760px. The introduction spans up to 1500px,
project rows up to 1296px and the remaining homepage sections up to 1440px
before the full-width close. Use an 8px rhythm for spacing, with 4px steps
for smaller adjustments and fluid gaps for wider layouts. About frames
Preston’s portrait in a square at every width, with room above his hair
and the jacket collar in view.

## Elevation & Depth

The system is flat. No element uses `box-shadow`. Depth comes from tonal
fields (Prairie Bone, Instrument Black, Aviation Blue), 1px Aluminum rules,
and the photographs themselves. One gradient deepens the sky behind the
name and navigation and warms the runway below. Keep the treatment on the
homepage cover so other photographs retain their own color.

### Named Rules
**The Flat Paper Rule.** Surfaces never lift. Separate content with a rule, a
field change, or space.

## Shapes

Keep square corners and fine Aluminum rules. Crop photographs to keep the
subject intact. Keep the tractor and both wheels visible at phone widths
and all five members of The Wild Feathers in the panorama.

## Components

### Text Links
- Set text links in Archivo with a current-color underline. Maintain a
  minimum target of 44 × 44px and visible keyboard focus.
- Keep small labels off the photograph unless they belong to the header.
  Use a 3px focus outline with room for it on every side.

### Navigation
- The header scrolls with the page. Use Prairie Bone text over the runway.
  On interior pages, show Preston’s name as a home link in Instrument Black
  on Prairie Bone.
- Offer Work, Writing, Films, About, Résumé and Contact at every width.
  On phones, center the role or wordmark above the navigation.
- Contact lands on the homepage invitation with the visible email address.
- A project name in Workprint opens its case study. The chapter and time open
  its film cue. Place the names beside the still on desktop. On phones use
  three rows below the still, with a separate play link on the right.
- Show the hover underline immediately and retain the translucent Aluminum
  tap highlight on touch devices.

### Captions
Set the project title opposite the photo credit beneath the runway image.
Stack them on phones. Use Archivo for captions and credits throughout the
site. Keep the source, date and project status visible where available.

### Project Rows
Reserve homepage numbers for section headings. Use Aviation Blue for the
chapter names and keep chapter numbers on the case pages. Use Khand
570 for the project title. Keep the premise, role, date and result together.
Give the case link priority over the secondary link to the film comparison,
print concept or public archive. Rows alternate sides on desktop and stack on phones.

### Guitar campaign
Keep the speculative label and “The mark you’d never fix.” inside the
print link target. Set the upright Newsreader headline beside the larger
spread on desktop and above it on phones. Keep the ad copy and full
photograph in the first disclosure.
Leave the proposed test in the second disclosure.

### Film Pages
Use the shared header, an upright Khand title, the running time and a native
player at the film’s aspect ratio. Pair a Newsreader introduction with Archivo
credits. Give each Workprint chapter its own time link and case link. Keep
captions optional and playback under the visitor’s control. On the Frontier
Silence title screen, keep a link back to the portfolio below Enter.

### Writing Rows
Lead with the essay title beside an excerpt. Stack them on phones.
The reading page opens with the title, byline and month. Set the essay
in upright Newsreader at 19–23px with a 40rem maximum line width.
Preserve the four indents from the original PDF.

Set the label, title, note and arrow in four columns between 1px Aluminum
rules. Desktop rows start at 120px tall. Use Newsreader 400 for the title.
Fine-pointer hover switches the fill to Airframe Aluminum and the label and
note to Instrument Black in the same frame.

### Homepage Cover
The runway image opens the TAP case study. Leave the title still as the
photograph opens across the tractor over 1.5 seconds. Show the final image
immediately when the visitor requests reduced motion.

### Contact Section
Use a full-width Aviation Blue section with “Let’s talk.” in white Khand.
Keep one short paragraph and one visible,
underlined email address.

## Do's and Don'ts

### Do:
- **Do** keep every corner square and every surface flat.
- **Do** separate content with 1px Airframe Aluminum rules and space on the
  8px rhythm.
- **Do** check crops at each width and place the caption and credit
  directly beneath each photograph.
- **Do** keep Wright Brick to rules, numbers, labels, and hover states.
- **Do** keep interactive targets at 44px or larger with a visible 3px focus
  outline.
- **Do** use 160ms ease-out for fine-pointer editorial link fades. Keep the
  navigation underline, keyboard navigation and disclosures immediate.

### Don't:
- **Don't** add rounded cards, soft shadows, decorative gradients or global texture.
- **Don't** add fake age, decorative aviation motifs, or stock atmosphere.
- **Don't** set Airframe Aluminum as text on Prairie Bone, or Wright Brick as
  small text on Instrument Black.
- **Don't** use Khand for small controls or Plex Mono for prose.
- **Don't** fill a section with Wright Brick.
- **Don't** add runtime JavaScript for visual effects; the export ships none.
