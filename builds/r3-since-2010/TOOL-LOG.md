# TOOL-LOG: Round 3, "Since 2010"

Concept: trust earned over time. A growing, credentialed, woman-owned company, told with ambition and gratitude. Volume: premium and calm.
Branch `round3/since-2010`, folder `builds/r3-since-2010/`, local preview port 8754. Static HTML, CSS and vanilla JS (no framework, no runtime dependencies).

## Required tools (spec section 8)

| Tool | Used for | Output files | Note |
|---|---|---|---|
| **frontend-design** skill | Design plan before code: palette, type, layout system and principles, then a self-critique pass against AI-default looks (no cream and clay, no card kit, no all-caps eyebrows) | `assets/css/site.css`, every page | Kept the boldness in one place (the timeline); everything else is ruled by brass hairlines and space. |
| **theme-factory** skill | Created and locked a custom theme, "Aubergine & Brass": aubergine #2B1838, plum night #3A2149, brass #8C6A2A, brass light #D9B978, porcelain #F6F5F8, lilac mist #E9E4EF, slate violet #5A4B66. Bodoni Moda (display) and Hanken Grotesk (text) | `_source/theme-the-record.md`, `assets/css/tokens.css` | None of the 10 presets fit the brief, so used the skill's custom-theme path. Contrast checked by script: ink 15:1, slate 7.3:1 (AAA), brass light on plum 7.5:1. |
| **canvas-design** skill | Design philosophy "Growth Rings", then original art: an engraved growth-ring branch map (Addison, Mid-Cities, Houston, Atlanta) in dark and light versions, plus the OG / link-preview image | `_source/design-philosophy-growth-rings.md`, `_source/rings.py`, `_source/og.py`, `assets/img/branch-rings.jpg`, `assets/img/branch-rings-light.jpg`, `assets/img/og-image.jpg` | Rendered with Python/PIL at 3x and downsampled. Uses the real ASAP logo unaltered on the OG image. |
| **Canva** | Brand-kit check and a link-preview design | Canva brand kit `kAGp4PpzBPE` listed; design `DAHcu7rNpLc` created with that kit (https://canva.link/jgvelrz2jaimxup) | Export not attempted: the session's Canva tools load with a bare schema (known bug in ROUND3-BRIEF), so export-design and get-assets fail. The committed OG image is the canvas-design one. Brand check done by hand: the logo is used as supplied, on porcelain or a white plate on plum. Its navy does not clash with aubergine. |
| **Video generation** (ElevenLabs) | Not used | None | Optional for this build. ROUND3-BRIEF says not to start ElevenLabs generations because credits are low. |
| **AI image generation** (ElevenLabs) | Not used for new images | Reused the round-2 AI scene photos from `r2-assets/photos/` (aerial, groundskeeper, hvac-tech, leasing-office, make-ready, pool-community, vacant-unit) | Skipped on purpose, per ROUND3-BRIEF (low credits). Every AI photo is captioned "Illustrative scene" and never presented as ASAP staff or clients. |
| **design-arsenal** | Entries read in `agent-handoff-design-sources.md` and applied as patterns: **GSAP skills** (the ScrollTrigger pin-and-scrub model behind the pinned horizontal timeline, written in vanilla JS so the site has no dependencies), **Motion Primitives** (calm reveal timing and the FLIP list re-sort), **Fontshare** (considered for the type; chose Bodoni Moda and Hanken Grotesk from Google Fonts, self-hosted as woff2), **OG Image Gallery** (link-preview layout), **Footer** (footer with trust row and branch phones) | `assets/js/site.js`, `assets/css/site.css`, `assets/fonts/*`, `assets/img/og-image.jpg` | No arsenal package was installed. Palette contrast was checked by script, not with an arsenal tool. |
| Claude **Design System** artifact | Tokens (8 colors with usage notes, 2 families, 8 text styles, 6 spacing steps, 3 radii), README brand book, components (Button, TrustBadge, TimelinePanel), cover, and the logo asset | https://claude.ai/artifact/LZD676FeHze9fWvW9kQkrP | Published before coding. Private to Bradley. |
| Claude **Design** canvas | Homepage mock, desktop 1440 and phone 390, made before coding | https://claude.ai/artifact/KpJEYMxUbbtm3dUJf464yF | Hero photo, six-badge trust row, gov-contracts line by the employer CTA, timeline frame, jobs, founder, doors, footer. |
| **Browser QA** | Screenshots of all 11 pages at 390 and 1440, with reduced motion on (`-rm`) and off (`-motion`), plus timeline frames at the start, middle, Today and doors stops | `_qa/*.jpg` (64 files) | Captured with headless Chrome through a small stdlib CDP script (`_source/cdp_shots.py`) using exact device metrics and real `prefers-reduced-motion` emulation. Interactive checks ran in the built-in browser: timeline forward and back, tick buttons, keyboard focus pulling a panel into view, EN/ES toggle, job filters, request form confirmation. |
| **ffmpeg** (local, Homebrew) | Re-encoded the shared footage for the reel: 960px and 640px H.264 copies, no audio, faststart (56 to 250 KB each), plus 960px poster stills | `assets/reel/` | Sources: `r2-assets/footage/` (shared AI B-roll, illustrative). Only leasing, makeready and grounds play as footage. **hvac.mp4 is not played at all:** its drill carries garbled lettering, so only its final frame is used (open panel, copper lines, no drill, no glove, no lettering, no blur). Every clip was checked frame by frame on contact sheets for stray lettering. |
| **Lighthouse 12.8.2** (CLI, already in the local npx cache; nothing new installed) | Homepage audit against the local preview | Mobile: Performance 92, Accessibility 100, Best Practices 100. Desktop: 100 / 100 / 100. | SEO scores low only because every page is `noindex`, as required. Before this round the homepage scored 85 on mobile. Fixes: 720px photo copies with `srcset` for phones, the hero photo no longer forced to high priority, `tokens.css` inlined, and timeline photos after the first stop load once the page is idle or the timeline is close (with a `noscript` copy for no-JS). |

## Signature effect: the pinned horizontal timeline
- The section pins (sticky stage). Vertical scroll or swipe moves a horizontal track through eight stops: 2010 founding (Evelyn's real portrait over an illustrative empty unit; "BBB record: business started 2/12/2010"), 2014 BBB Accredited (8/11/2014, A+, linked), 2020 AAGD supplier member, then four **Today** panels for undated facts (FWAA and HAA partners; four branches on the ring map; woman-owned for over 10 years, RealPage, SAM.gov; first-Thursday leasing classes), ending in the two doors and tap-to-call.
- Each stop rests briefly, then glides. Its three depth layers settle at different speeds: the photo lags, the year numeral leads, and the caption rises and fades in.
- It is driven by scroll position, so it plays backwards exactly. It works with touch and trackpad.
- **Keyboard:** a "Skip the timeline" link sits before it. Tick buttons jump to each stop. Focusing any link in a panel scrolls that panel into view. Tab order is the normal document order, so there is no trap.
- **Reduced motion or no JS:** a vertical list in its finished state (the default CSS). JS only adds the live mode.
- No dates invented: undated facts are labelled "Today".

## Centerpiece: The reel (Home, between the timeline and the credentials seal)
- A scroll-driven film strip runs across a pinned aubergine stage like film through a projector. The strip has sprocket holes and printed edge codes. The top edge carries the milestone year and a real fact: 2010 ASAP Personnel opens; 2014 BBB Accredited, A+; 2020 AAGD supplier member; Today, four branches; Today, partners across Texas; Today, leasing classes every first Thursday. The bottom edge says "Illustrative footage" or "Illustrative scene" plus a frame number. A line under the stage repeats that footage and scenes are illustrative and do not show ASAP staff or clients.
- A fixed brass projector gate sits at center. Frames outside it are dimmed. Footage plays only in the frame under the gate and pauses as it leaves. Clips load only when their frame is within about one frame of the gate (640px files on phones, 960px on larger screens). Nothing loads up front.
- Scroll position drives the strip, so it scrubs forwards and backwards exactly. It travels steadily, then slows and lands on its last frame: the brass seal "Since 2010 · Apartments only". The credentials showcase follows directly, so the reel is the bridge from the timeline into the credentials.
- **Reduced motion or no JS:** a still contact sheet of all seven frames with their edge codes (three across on desktop, two on phones). No video loads.
- QA: `_qa/reel-1440-a.jpg`, `reel-1440-b.jpg`, `reel-1440-end.jpg`, `reel-390-b.jpg`, `reel-390-end.jpg`, `reel-1440-rm.jpg`, `reel-390-rm.jpg`. Checked in the built-in browser: the gate clip plays and the others pause, it plays backwards, and under `?motion=reduce` no video source is ever set.

## Credentials seal (Home, added in the round-3 update)
- An aubergine section headed "The credentials behind the name", between the jobs and the founder chapter. It follows the idea Bradley liked in the Every Seat Filled build, but this one has its own code and design. Nothing was copied from that build; its page was only a reference.
- The section pins. As you scroll, five medallions spin in from a wide orbit: the BBB Dynamic Seal, WBENC Women Owned, RealPage, ASA and the Registered Federal Contractor seal. They lock into one brass seal ring around "Since 2010 · Apartments only". The inner brass ring draws itself and the tick ring turns into place. A five-line legend lights in step as each mark locks.
- It is driven by scroll position, so it plays backwards exactly. Focusing any link in the section jumps to the locked state, so keyboard users never meet a half-assembled seal. On a phone it reads heading, then seal, then a compact legend.
- **Reduced motion or no JS:** the finished, locked seal with every legend line lit, in normal flow with no pinning.
- QA: `_qa/creds-1440-mid.jpg`, `creds-1440-end.jpg`, `creds-390-mid.jpg`, `creds-390-end.jpg`, `creds-390-rm.jpg`. Also checked in the built-in browser forwards, backwards and with `?motion=reduce`. The small-font audit found nothing under 15px.

## Accessibility fix (round-3 update)
- The inactive language is now removed from the accessibility tree. Spanish copy is emitted with the `hidden` attribute, and the toggle sets `hidden` on whichever language is inactive. So the H1's accessible name holds only the active language, and the same is true for every other bilingual element.

## Secondary effects (each has a reduced-motion fallback)
1. Trust seals draw their brass rings once on entry (finished rings under reduced motion).
2. The founder portrait opens with a slow curtain (clip-path), and the founder lines fade in one after another (shown at once under reduced motion).
3. The job list filters by role and area, with a FLIP re-sort (instant under reduced motion).
4. EN/ES crossfade on the toggle (instant swap under reduced motion). The choice is remembered per browser.
5. The growth-ring branch map grows outward from Addison as you scroll (full map under reduced motion).
6. The hero photo's brass mount frame drifts a few pixels with scroll (static under reduced motion).
7. The header condenses on scroll, and a phone action bar (Call and Request staff) appears after the hero, so the first screen is never covered.

## Content and rules checks
- The H1 says apartments. At 390px the first screen shows the H1, Find work, Request staff and Call 972-432-6667, with nothing overlaid. The action bar appears only after 520px of scroll.
- **Official marks (round-3 update):** copied unaltered from `r2-assets/badges` (per BADGES.md) into `assets/marks/`. BBB: ASAP's own Dynamic Seal, hotlinked from `seal-dallas.bbb.org` (so its date stays live) with a local copy as the `onerror` fallback, always linked to her BBB profile. Sizes: 200x42 in the trust row, 160x82 white-text in the footer, 153x100 in the credentials seal. RealPage logo on a light plate. ASA logo on a dark plate. Woman-owned uses the official WBENC "Women Owned" logo (black artwork, so always on a light plate) per Bradley's decision. The former SAM.gov badge is replaced by the Registered Federal Contractor mark (see below). The ® trademark line stays as text. These appear in the trust row under the hero, in the footer, and on Employers, About and Government contracts. Each mark carries an HTML comment. No mark was recoloured, cropped or redrawn.
- **Registered Federal Contractor (UPDATE 7 and 7b):**
  - Replaces the SAM.gov badge and medallion everywhere: the trust row on Home, Employers, About and Government contracts, the footer, and the credentials seal and its legend.
  - The mark is this build's own seal: brass rings, "Registered · Federal · Contractor" set around the ring and a plain eight-point rosette at the centre. No government seal, eagle or flag artwork is used.
  - It links to https://sam.gov/entity-information.
  - Designation line: "Certified Woman-Owned Business · SAM.gov UEI JMNYVB2WKJH7". Muted line: "CAGE 6LMN3 · NAICS 561320 · Cert. No. WBENC #——". The WBENC number is a plainly unfilled slot, with an HTML comment saying Evelyn's certificate number goes there.
  - Never "WOSB", "Small Business" or "SB".
  - Spanish: "Contratista federal registrado", "Empresa certificada propiedad de mujeres" and "N.º de cert."
- **Trademark stamp (UPDATE 7c and 7d):**
  - This build's own stamp: brass rings, "Registered · Trademark · ASAP" around the ring and ® at the centre.
  - Text: "ASAP PERSONNEL®" and "U.S. Reg. No. 8,164,721" (Spanish "Reg. EE. UU. N.º 8,164,721"). Screen readers also hear "Registered Trademark".
  - It links to its TSDR status page (serial 99065897).
  - It replaces the plain ® badge in every trust row and footer, and the footer's "is a registered trademark" sentence. The ASAP logo is untouched.
- **No added length:** the trust row's third column is wider and its spacing tighter. Measured against the previous commit (Home, Government contracts, Employers, About), every page is the same height or shorter. Home went from 20,671 to 20,669px at 1440 and from 22,018 to 21,996px at 390.
- **Member associations (UPDATE 5):** one compact, centred row of seven even white tiles, under the credentials showcase and in the footer: TAA, AAGD, AATC, Houston Apartment Association, FWAA, NAA and the full-colour ASA lockup. The logo files are the ones ASAP uses on asapdo.com, plus the official NAA member logo and the FWAA logo. Every mark is unaltered. The NAA logo is in colour, on a light plate, and never under 100px wide (110px on desktop, 100px on phones). FWAA is shown in its original colours. The tiles all share one height (72px on desktop, 58px on phones). They sit in one row of seven at 1440. At 390 they wrap neatly into two full rows: four tiles, then FWAA, NAA and ASA. NAA and FWAA are no longer text-only.
- **Note required by BADGES.md:** official marks are used in a concept mockup. Seal and logo usage must be confirmed with ASAP (and each organization's brand rules) before launch. The Women Owned (WBENC) logo is used per Bradley, and the certifier must be verified before launch.
- Government contracts get a line beside the employer CTA on Home, a "Government" nav item, a dedicated page (`government-contracts/index.html`), an anchored section on Employers, and a mention on About.
- Footer: "ASAP Personnel® is a registered trademark."
- Founder chapter (About, with a teaser on Home): only the spec section 4 facts and her LinkedIn quote. No age.
- Request form: the real roles, extra skills, start date, schedule, assignment length, property and contact fields, and the exact SMS consent text. Front end only. The confirmation says nothing was sent.
- Jobs: role categories filterable by role and area. Every Apply goes to the real Avionte URL. No invented openings or pay.
- Type and contrast: body 19px. A scripted audit of all 11 pages found nothing under 15px and no text below AA. Body text is AAA.
- `noindex` on every page. No agency credit. No concept banner.

## Placeholders and open items
- Privacy policy body: a visibly marked placeholder (text not supplied).
- Blog: 8 of 9 post titles are listed with a marked "Article text not yet moved over" tag. One article is drafted from ASAP's facts and carries a visible "draft text" note.
- Isabel Rivera and Clarissa Espinoza: initials tiles marked "Photo coming soon".
- Official marks: usage to be confirmed with ASAP and each organization before launch. The WBENC Women Owned logo is used per Bradley; the certifier is to be verified before launch.
- The OG image path is relative, so social scrapers need an absolute URL at launch.
