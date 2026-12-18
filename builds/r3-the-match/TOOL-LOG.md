# TOOL-LOG: r3 "The Match" (ASAP Personnel, round 3)

Branch `round3/the-match` · folder `builds/r3-the-match/` · local preview port 8753.
Concept: ASAP's value is pairing the right person with the right property. The site is built around that act: a property's need (white half-card) and a candidate (spruce half-card) meet at one brass seam.

| Tool | Used for | Output files | Note |
|---|---|---|---|
| **frontend-design** skill | Design plan before code (palette, type, layout, principles), then all page/component craft; self-critique pass via screenshots | `assets/css/site.css`, all `*/index.html` | Avoided the listed defaults: no cream+serif+rust, no all-caps eyebrows, no 01/02/03 except the real 3-step process. One bold idea (the seam), everything else quiet. |
| **theme-factory** skill | No preset fit (navy/blue/cream/night themes overlap rounds 1–2), so generated a custom theme "Spruce & Brass" and locked it; exported tokens | `_source/theme-the-match.md`, `_source/tokens.css` | Porcelain #F3F5F4, Spruce Ink #14302B (12.9:1), Spruce #1F4A42, Slate #3D4E49 (7.3:1), Brass #80601F, Brass Light #D9B76E. Spectral 500/600 + Figtree. Contrast computed with a script before use. |
| **canvas-design** skill | Wrote the visual philosophy "Joined Halves" and rendered an original static asset: the link-preview (OG) image, two fields of ranked hairlines that meet at a brass seam, logo on a white plate untouched | `_source/canvas-philosophy-joined-halves.md`, `_source/canvas-og-art.py`, `assets/img/og-the-match.jpg` | Rendered with PIL at 2x and downsampled; fonts Instrument Serif / Instrument Sans from the skill's canvas-fonts. |
| **Canva** | Brand-kit check: `list-brand-kits` returned one kit (id kAGp4PpzBPE); `search-designs` found the shared "Social link-preview image" design | none committed from Canva | Kit colours/fonts could not be read (get-brand-kit not exposed); export-design / get-assets fail in this session (bare-schema bug noted in ROUND3-BRIEF). The OG image was therefore made locally with canvas-design. Also tried `upload-asset-from-url` with the OG image's raw.githack URL: job failed (`fetch_failed`, githack did not return 200 to Canva's fetcher). Logo is used exactly as supplied everywhere (PNG, white plate). |
| **Video generation** (ElevenLabs) | Not used | none | Optional for this build; ROUND3-BRIEF says do not start ElevenLabs generations (credits low). |
| **AI image generation** (ElevenLabs) | Not used: no new generations per ROUND3-BRIEF | — | Used the shared AI scene photos from `r2-assets/photos/` (UPDATE 3) instead, converted to webp: pool-community, leasing-office, hvac-tech, aerial, make-ready, vacant-unit. Captioned as illustrative; never presented as staff or clients. |
| **design-arsenal** | Resources used: **GSAP skills** (ScrollTrigger rules: scrub tied to scroll, pinned section, fully reversible, no content reachable only by animation) applied as a dependency-free vanilla implementation; **60fps.design** and **Motion Primitives** as references for the calm pairing/settle micro-motion and FLIP re-sort; **CTA Gallery** for the two-door end state; **Footer.design** for the dark footer with repeated trust row | `assets/js/match.js`, `assets/js/site.js` | No runtime library shipped; whole site JS is ~16 KB. |
| Claude **Design System** artifact | Tokens, the match-card component, type scale, buttons, trust-row badges, layout and motion rules | https://claude.ai/artifact/XbNUrtsMuQmi9jAVGjf55h (source: `_source/artifacts/design-system.html`) | Published before coding; updated once for UPDATE 2 (finished badges, no slot labels). Private to Bradley. |
| Claude **Design** canvas | Homepage mock, desktop 1440 artboard + phone 390 artboard, before coding | https://claude.ai/artifact/GGJtEpTqVuD8XJSWbPeanz (source: `_source/artifacts/Main.dc.html`, `Phone.dc.html`, `canvas.json`) | Published before coding. Private to Bradley. |
| **ffmpeg / ffprobe** | Split-screen film: probed, contact-sheeted, reframed and encoded the shared clips (all-intra H.264, two sizes); HVAC drill frames skipped and gauge cropped out | `assets/film/*` | See the film section below. |
| **Lighthouse** 12.8.2 CLI | Homepage performance and accessibility, mobile and desktop | none committed | See the film section below. |
| Browser QA (built-in browser, `mcp__Claude_Browser__*`) | Every page at 1440 and 390; signature effect forward, backward and end state; reduced motion; EN/ES; job filter pairing; request form pre-selection | `_qa/*.jpg` (34 files) | See QA notes below. |

## QA notes
- Screenshots: `_qa/1440-*.jpg` and `_qa/390-*.jpg` for all 11 pages (home, job-seekers, employers, government, about, locations, current-employees, blog, blog article, contact, privacy).
- Signature effect: `1440-match-pair2-gliding`, `1440-match-reversed-pair1-placed` (scrolled back from pair 2 to pair 1: pair re-assembles exactly), `1440-match-pair4-splitting`, `1440-match-doors`, `390-match-pair1-gliding`, `390-match-doors`.
- Reduced motion: emulated with the build's `?motion=reduce` QA hook (mirrors `prefers-reduced-motion`; the real media query drives the same code path). `1440-home-reduced-motion-match`, `390-home-reduced-motion`, `390-home-reduced-motion-doors`, `390-match-reduced-motion-static`: no pinning, all four pairs shown placed, both doors visible. Inner pages have no scroll effects, so their reduced-motion first screens are identical to the motion-on shots listed above.
- EN/ES: `1440-home-es`, `1440-jobs-paired-es`.
- Checked: no horizontal overflow at 390 (scrollWidth 390); smallest CSS font size 15px, body 19px; noindex on every page; no agency credit, no concept banner; logo PNG untouched on white.
- Fixed during QA: inner-page asset paths, nav overflow in Spanish, seam overlapping the placed band, phone seam position, checkbox pill layout, dimmed job cards (replaced opacity with a dashed state to keep AA).

## Credentials and badges (ROUND3-BRIEF updates 1–3)
- Trust row under the hero, repeated in the footer of every page, on Employers and on About (with the story behind each): BBB Accredited Business · Rated A+ (official seal, links to the BBB profile), Certified Woman-Owned Business (WBENC Women Owned logo), SAM.gov Registered · Government contracts (links to the Government page), RealPage · Credentialed Vendor (official logo), American Staffing Association · Member (official logo), ASAP Personnel® · Registered trademark.
- **Official marks are used in this concept mockup** (coordinator update, per `r2-assets/badges/BADGES.md`, including "UPDATE: EVERY badge"). All files are copied unmodified into `assets/marks/`, shown at or below native size, never recoloured or cropped:
  - BBB Dynamic Seal for ASAP (business 90251690): hotlinked live from `seal-dallas.bbb.org` with an `onerror` fallback to the local copy; linked to ASAP's BBB profile; alt "ASAP Personnel BBB Business Review". Blue seal on light surfaces, the whitetxt variant in the dark footer.
  - WBENC "Women Owned" logo (`wbenc-women-owned.png`): used per Bradley; black artwork on a white plate. Label "Certified Woman-Owned Business".
  - RealPage logo (dark ink, white plate), label "Credentialed Vendor".
  - ASA: white `asa-logo.svg` on a dark plate (footer, showcase); full-colour `assoc-asa-logo.png` lockup on light surfaces (hero trust row, association row).
  - Member associations (UPDATE 5): one compact, centred grid of seven even white tiles: TAA, AAGD, AATC, Houston Apartment Association, Fort Worth Apartment Association (`fwaa-logo.png`, unaltered, in colour), National Apartment Association (official colour member logo `naa-NAA-Logo-MEMBER-LoRes.png`, on a light plate, never under 100px wide) and ASA. Desktop: one row of seven (84px tiles). Up to 900px: two even rows on a 4-column grid, with the NAA tile spanning two cells so it stays at least 100px wide. Shown under the credentials showcase and in the footer of every page; it replaced the old left-aligned block with the text-only NAA.
  - SAM.gov and ® trademark stay as this build's clean badges (no official mark exists).
- **Seal/logo usage must be confirmed with ASAP, and with each organization's brand rules (BBB, WBENC, RealPage, ASA, TAA, AAGD, AATC, HAA), before launch.** Women Owned (WBENC) logo used per Bradley; the certifier is to be verified before launch. Every mark carries an HTML comment (`<!-- badge:... -->`, `<!-- cred:... -->`, `<!-- assoc: ... -->`) saying where it came from.
- **Credentials showcase** (Home, after the proof band): navy/ink section "The credentials behind the name", The Match's take on the shared brief. A brass seam draws down from a "Since 2010 · Apartments only" medallion; each credential arrives as a pair, the official mark sliding in from the left and its meaning from the right, and they lock on the seam with a brass check while the legend lights in step (BBB A+, Woman-owned, RealPage, ASA). Desktop: pinned, a pure function of scroll, so it runs backward. Phone: not pinned; each pair locks as it rises through the viewport (still scroll-bound and reversible). Reduced motion or no JS: the finished, locked state. Footnote names SAM.gov (links to Government) and the ® line; the member-associations row sits under it. Code: `assets/js/creds.js`, `credentials()` in `_source/build.py`. Not copied from any other build.
- **Accessibility fix (EN/ES):** headings and other bilingual text used to keep the inactive language in the DOM (CSS-hidden), so some tools read the H1 as both languages. Now `site.js` takes the inactive-language copy out of the DOM (a comment keeps its place) and puts it back on switch, and the static HTML marks Spanish copy `hidden`. The H1 accessible name is now only the active language (checked: EN "Apartment staffing, matched person to property."; ES "Personal para apartamentos: la persona indicada para cada propiedad."). Area names, door role labels and the branch open/closed status were updated to use the same registry.
- Also fixed in this pass: the hero trust row stayed invisible after its settle animation (CSS specificity); trust row and showcase no longer cause sideways scroll on phones.
- QA for this pass: `_qa/35-creds-1440-mid.jpg`, `36-creds-1440-locked`, `37-trust-row-marks`, `38-footer-marks-1440`, `39-creds-390`, `40-creds-390-reduced-motion`, `41-creds-390-es`, `42-assoc-row-390`, `43-footer-marks-390`, `44-assoc-row-1440`. Checked at 1440 and 390: forward, backward (pure scroll function), reduced motion via `?motion=reduce`, ES, no console errors, all images load, no horizontal overflow (scrollWidth 390), demo form still says nothing was sent.
- Government contracts: badge in the hero trust row, a line beside the employer CTA on Home and Employers linking to the dedicated `government/index.html` page (in nav, footer and site map), and an anchored `#government` section on Employers.

## Centerpiece: split-screen film (coordinator task after the badges)
- **What it is:** "Two sides, one seam", right after the trust row on Home, leading into the pairing sequence. A pinned, scroll-scrubbed split screen. Left half = the property side (aerial still, leasing-office still, then the leasing-tour footage). Right half = the candidate side (make-ready, then HVAC, then grounds footage). Chapter labels under each half light up with the footage. In the last third the two halves slide onto the brass seam, their inner corners square off and they join into one frame, and the "Placed" card (labelled "Illustration") locks onto the seam. Phones: halves stacked top and bottom, joining on a horizontal seam. Caption: "Illustrative footage, not ASAP staff, clients or properties."
- **Scrubbing:** `assets/js/film.js`, a pure function of scroll painted synchronously, so it runs forward and backward exactly (checked: scrolled to the end and back to 10%, both clips returned to about 0.8 s and 1.1 s, cards unjoined, Placed card hidden). The clips are encoded all-intra (every frame a keyframe, 12 fps), so seeking is exact in both directions.
- **Footage handling (ffmpeg):** sources from `r2-assets/footage/` (README read first). Each clip is reframed to a 0.9 portrait crop. **hvac.mp4:** the drill with the garbled lettering appears from about 0.6 s to 4.4 s, so only 4.42 s to 5.04 s is used (the panel is open and the drill is out of shot). That segment is also cropped to the upper pipework, above the pressure gauge, so no dial lettering shows. Nothing is blurred anywhere. Every encoded frame was checked on contact sheets. Stills: `r2-assets/photos/aerial.jpg` and `leasing-office.jpg`, with a slow push-in.
- **Weight:** desktop clips 823 KB + 821 KB (648x720); phone clips 448 KB + 427 KB (432x480); webp posters 5 to 57 KB. Clips are fetched only after the page `load` event and once the film is within half a screen, never on Save-Data. They load as blobs, so seeking works on any static host.
- **Reduced motion / no JS:** no pinning and no video. The section shows the joined frame as two stills (tour and grounds) with the seam and the Placed card.
- **Lighthouse** (`lighthouse` 12.8.2 CLI from the npx cache, headless Chrome) on the homepage, served locally with gzip like a real host. Mobile performance 98 / 94 / 95 over three runs (LCP 2.5 to 3.0 s, TBT 0 ms, CLS 0). Desktop performance 99. Accessibility 100, best practices 100. SEO is 63 only because every page is `noindex` by brief. Headless Lighthouse cannot score raw.githack: it gets githack's own interstitial page, so those runs were discarded. Uncompressed `python -m http.server` scored 88, which is why the gzip server was used.
- **Fixed during this pass:** Lighthouse found three real issues, all fixed. (1) An ink-band link rule turned the "Meet the team" button text brass on white (1.9:1). (2) Credentials copy faded to low contrast mid-reveal; it is now revealed from the seam with a clip, and the marks fade whole and are never cropped. (3) The language button's accessible name did not contain its visible text; it is now "ES, Español" / "EN, English". Google Fonts CSS now loads without blocking, and the two key woff2 files are preloaded.
- QA: `_qa/45-film-1440-start.jpg`, `46-film-1440-scrub`, `47-film-1440-joining`, `48-film-1440-placed`, `49-film-390-stacked`, `50-film-390-placed`, `51-film-390-reduced-motion`.

## Placeholders (visibly marked)
- Privacy policy body text (privacy page, dashed card).
- Isabel Rivera and Clarissa Espinoza: initials tiles marked "Photo coming soon".
- Blog: only "Starting a New Career in the Apartment Industry" has a full article (written only from facts.md); the other eight titles are listed with a marked note that they move over at launch.
- No booking links or Atlanta recruiter are shown, so no placeholder needed for those.

## raw.githack verification
Opened `https://raw.githack.com/TeslaWarpDrive/ASAPDO-Redesign/40a8b8eb22d82a9e1ef809e57dec171414ebf2df/builds/r3-the-match/index.html` in the built-in browser: home renders with Spectral/Figtree fonts and photos, the pinned match sequence runs live (pair 2 assembling at 37% of the track), the Hire staff nav link opens Employers, and About shows all 10 headshots loaded (2 marked initials tiles). This TOOL-LOG note was committed afterwards; the site files are unchanged in that commit.

Film pass: site commit `5e53178` opened on raw.githack in the built-in browser at 1440. The film is live and both clips load (648x720) and scrub forward to 3.9 s and 5.3 s at the midpoint. They scrub back to 0.8 s and 1.1 s when scrolled back, with no console errors. Badges pass: `c05b40e` verified the same way (all marks and association logos load, H1 single-language).

ElevenLabs scenes for the film (approved by Bradley, at most 3): **not generated.** The brief requires an `account_get_usage` credit check before each generation. That call failed twice with "This connector requires additional permissions. The user needs to reconnect it from connector settings." No usage check was possible, so no generation was started, nothing was downloaded and nothing in the ElevenLabs account was changed. The film keeps the shared footage from `r2-assets/footage/`, as the brief's fallback says.

UPDATE 5 (association grid): page heights before and after, measured in the built-in browser.
- Home 1440: 19754 to 19727 px.
- Home 390: 21494 to 21383 px.
- Employers 1440: 5050 to 5041 px.
- Employers 390: 8604 to 8551 px.
- About 1440: 4854 to 4845 px.
- About 390: 8107 to 8054 px.
- The block itself: 142 to 128 px at 1440, and 224 to 167 px at 390.
- Home includes the pinned film, signature and credential tracks.
- QA: `_qa/52-assoc-grid-390.jpg`, `53-assoc-grid-footer-1440`, `54-assoc-grid-creds-1440`.

## UPDATE 7 / 7b / 7c / 7d + final marks + UPDATE 8 / 9 / 9b (Dec 4, one commit)
- **Marks:** the final gold art from r2-assets/marks (Bradley's pick of gold or platinum). Gold suits The Match's brass seam and stays legible on porcelain and ink; platinum washed out on porcelain (_qa/55).
  - Copied unmodified to assets/creds/ and used as `<img>` with width and height. Eager in the hero trust row, lazy elsewhere.
  - ES alt text via `data-es-alt`; site.js now also swaps `alt` and `content`.
  - Light sheen on hover, masked to each mark's own shape, and off under reduced motion.
  - The placeholder SVG seal and shield are gone.
- **Seal:**
  - Links to https://sam.gov/entity-information, in a new tab, with sr-only text.
  - Sizes: 88px in trust rows (76px on phones), 144px in the credentials showcase, 150px beside the Government facts.
  - HTML lines kept: "Registered Federal Contractor"; "Certified Woman-Owned Business · SAM.gov UEI JMNYVB2WKJH7"; muted "CAGE 6LMN3 · NAICS 561320 · Cert. No. WBENC #——".
  - The certificate number is left plainly unfilled, with an HTML comment that Evelyn's number goes there. No number was invented.
  - ES versions are in. No WOSB, Small Business or SB wording anywhere.
- **Shield:**
  - Shown at 120px tall in the trust row and the footer.
  - Links to the TSDR status for serial 99065897 (U.S. Reg. No. 8,164,721). HTML text: ASAP PERSONNEL®, Registered Trademark, U.S. Reg. No. 8,164,721, plus ES.
  - The footer's plain ® line and the credentials ® line are removed.
- **Trust row layout:**
  - Desktop: the seal and shield take the ends; the BBB, WBENC, RealPage and ASA tiles pair up in the middle.
  - 561–1100px: 4 columns.
  - Phones: the shield stands beside BBB and WBENC, and the seal spans the last row.
- **Government:** facts block (ASAP PERSONNEL, INC.; UEI; CAGE; NAICS 561320; since 2011; active through September 2027) beside the 150px seal. On phones it becomes a compact one-column list.
- **UPDATE 8 (not apartments-only):** every "only" and "solo" claim is rewritten in EN and ES across the hero kicker, the credentials medal ("Apartment specialists"), the credentials lede, About, proof, Job seekers, the footer and the meta. Apartments stay the lead specialty. A grep of the built pages finds no "only", "solo" or "sólo" beyond sr-only and live-only class names.
- **UPDATE 9 (industries):**
  - "Industries we staff" on Home, after the split film and the match.
  - New industries/index.html, linked from the main nav, the footer site map and Home.
  - Seven industries in Evelyn's order. Multifamily leads and links to the Employers apartment content.
  - Plain one-line role copy, line icons and no new imagery.
  - Bilingual title, meta description and og:title/og:description on every page, plus og:locale and og:locale:alternate (es_US).
  - Nav padding tightened and the header widened so eight links fit at 1440. The menu collapses below 1300px.
- **UPDATE 9b:** government roles are now only manufacturing, call center, administrative, sales, warehouse and payrolling, in EN and ES (hero line, Employers CTA line, Home card, Government page, Employers chips). A grep for engineering, quality control, automotive, ingenier, calidad or automotri finds nothing.
- **Page heights.** Baseline is 203f71f, measured the same way (iframe). Phones: footer link lists in two columns and tighter trust and footer padding, so the larger marks add no length. Home and Government grow only by their new content.

  | Page | 1440 before | 1440 after | 390 before | 390 after |
  |---|---|---|---|---|
  | Home | 19655 | 20638 (Industries section 875) | 21829 | 23106 (Industries section 1316) |
  | Employers | 5041 | 5106 | 8584 | 8400 |
  | About | 4845 | 4929 | 8040 | 7874 |
  | Government | 2853 | 3237 (facts block + seal) | 4944 | 5392 |
  | Industries (new) | — | 2454 | — | 4035 |

- **QA:** _qa/55–65 (marks comparison, trust row at 1440 and 390, credentials seal, Industries on Home and its page, Government record, phone footer, ES hero). No badge or industry card overflows at 1440 or 390.

## Round 4: multi-industry (Dec 5)
Repositioned from apartment staffing to a multi-industry staffing company (brief r4). Edits are in `_source/build.py`, `assets/js/site.js`, `assets/js/film.js`, `assets/css/site.css` and `_source/canvas-og-art.py`; all pages regenerated with `python3 _source/build.py`.
- **Hero (Home):** kicker "Staffing agency in Dallas, Fort Worth, Houston and Atlanta"; H1 "Staffing, matched person to place."; the lede names manufacturing, warehouses, call centers, offices, sales, apartment communities and payrolling. The apartment pool photo is replaced by a typographic "match board" in the template's own language: six rows, each with an industry on the white side and a matched role on the ink side, joined by the brass seam, plus a payrolling line. It is static under reduced motion.
- **Industries on Home:** moved to right after the trust row. Six equal tiles in the brief's order (Manufacturing, Warehouse & distribution, Call centers, Administrative & office, Sales, Apartment communities). The old dark "lead" tile is gone. Payrolling is a separate dark service band using the brief's wording, linking to `employers/?service=payrolling#request`. The Industries page uses the same tiles, adds the roles from the brief's table, and links each tile to the request form with `?industry=<key>`.
- **Pairing sequence:** "The property needs" becomes "Your team needs". The pairs are Forklift Operator + Forklift certified, Call Center Representative + Bilingual, Leasing Agent + Bilingual, Administrative Assistant + Microsoft Office. "Matched to the property" becomes "matched to the job". Scene photos are replaced by industry-mark panels; set `img` on a pair to use a 956x537 webp from `assets/img/` once industry photos exist. The jump chips, the role picks and the door deep links now carry the brief's role values (`?role=forklift-operator&industry=warehouse&skills=Forklift%20certified`). The default door pair is Administrative Assistant.
- **Roles everywhere:** the 12-role table from the brief, with value, EN, ES, industry and skills, drives the jobs board filter, job cards (industry line instead of Office/Maintenance), the request form and the deep links. `site.js` counts the roles dynamically instead of using "8".
- **Request form:** "What do you need?" with Staff for my team / "Payrolling services: I already have the person, I need payrolling". Industry select. Role select grouped by industry (optgroup labels swap to ES through `data-es-label`; `site.js` now swaps `label`). Picking a role sets its industry. Fields are Company name and Work site address. Nine skills.
- **Contact:** the "I am" options are now "An employer" and "An employer interested in payrolling services" (plus job seeker, current employee, government).
- **Film (apartment chapter):** the footage is kept. The eyebrow reads "Industry example: apartment communities". The H2 reads "One example: an apartment community and the people who keep it running". The lede says apartments are where ASAP started and one of six industries. The labels read "An apartment community" / "The people". The Placed card reads "The right person, in the right place". The caption is kept and gains "Example from apartment communities". The film now sits after the pairing sequence.
- **Since 2010 removed** from the hero kicker, the credentials lede and medallion (now "Six industries · Payrolling"), the proof block (now "Six industries"), the footer, the Employers lede, the About H1 and all meta. The founder fact "Founded ASAP Personnel in 2010" is kept as a fact line. The old LinkedIn quote "Specializing in the Apartment Industry…" is dropped, and every "lead specialty" / "apartment staffing specialists" line is gone.
- **Inner pages:** Job seekers, Employers, About, Locations, Contact, Government and Blog are rewritten per the brief. The Job seekers and Employers heroes use a graphic six-industry mosaic instead of apartment photos. Leasing classes now sit only under "Apartment communities: free classes" on Job seekers, and in the apartment block on Employers and Industries. The blog H1 is "Staffing and career notes." The real apartment post titles are kept, and the article gains a line linking to all industries.
- **SEO:** every page has a new title and description (Home: "ASAP Personnel | Staffing agency in Dallas, Fort Worth, Houston and Atlanta" plus the brief's description), og:type, og:site_name, og:image:alt, Twitter card/title/description/image, and an EmploymentAgency JSON-LD block. The JSON-LD includes the description, knowsAbout, serviceType and makesOffer for all six industries plus payrolling, areaServed, the corporate address, and departments for Mid-Cities, Houston and Atlanta. The template has no keywords meta, so none was added.
- **OG image:** `assets/img/og-the-match.jpg` regenerated with `_source/canvas-og-art.py`. It reads "Staffing, matched person to place.", lists the six industries and payrolling, and drops "Since 2010". The script now takes `OG_FONTS=<folder>` (Instrument Serif/Sans as .ttf or .woff); this run used the Google Fonts .woff files.
- **Swapping in other industries' film footage later:** `film(pre)` reads the `FILM` dict in `build.py`: `base` folder, the industry key for the eyebrow, and for each side a label, three chapter names and the chapter cut times in seconds. `film.js` now reads the cut times from `data-cuts` instead of hard-coding them. For a new industry, put files in `assets/film/<slug>/` with exactly these names: `film-left-lg.mp4` / `film-right-lg.mp4` (648x720), `film-left-sm.mp4` / `film-right-sm.mp4` (432x480), posters `left-first-{lg,sm}.webp`, `left-last-{lg,sm}.webp`, `right-first-{lg,sm}.webp` and `right-last-{lg,sm}.webp` at the same sizes. Encode H.264 all-intra (every frame a keyframe, about 12 fps, no audio) so scroll seeking is exact both ways. Current clips are 5.7 s (left) and 7.7 s (right); the script uses each clip's real duration. Keep each lg clip under about 850 KB and each sm clip under about 450 KB. Then set `FILM['base']='assets/film/<slug>/'`, `ind`, the labels, chapters and cuts. Without restructuring, the film shows one industry at a time; a rotating or per-industry chapter set would need `film()` to loop over several FILM entries.
- **QA:** Playwright (chromium) against `python3 -m http.server`, all 12 pages at 1440x900 and 390x844.
  - No page errors. The only console errors are external requests the sandbox cannot reach (Google Fonts, the hotlinked BBB seal, which falls back to the local copy).
  - scrollWidth equals the viewport on every page.
  - ES toggle switches the H1 on every page.
  - The pairing sequence runs forward through the four pairs to the doors and back: layer opacities go 1/0/0/0 to the doors at 1, then back to pair 3 and pair 1.
  - The film scrubs forward to 5.61 s / 7.61 s with the Placed card at 1, and back to 0.68 s / 0.92 s at 1440 (0.77 s / 1.04 s at 390).
  - `?motion=reduce` leaves the match and film in their static finished state and shows the hero board immediately.
  - Deep links: the staff door preselects role, industry and skills; `?service=payrolling` checks payrolling; `?role=forklift-operator` filters the jobs board; ES optgroup labels switch.
  - Screenshots: `_qa/r4-*.jpg`.
- **Text audit** for apartment, apartamento, multifamily, leasing, property, propiedad, resident, community and comunidad in the built pages. Every remaining match falls into one of these groups:
  - the six-industry lists in copy and meta;
  - the Apartment communities tile, roles, form optgroup and job cards;
  - the Employers apartment block and the Job seekers apartment classes;
  - the film's apartment example;
  - association names (TAA, AAGD, AATC, HAA, FWAA, NAA) and the About "Apartment industry associations" paragraph;
  - real blog post titles and the real "Starting a New Career in the Apartment Industry" article;
  - the "property" in the film caption ("not ASAP staff, clients or properties");
  - "propiedad de una mujer", which means woman-owned (a false positive).
  No "resident" remains.
- **Reviews:** order is now Jesus Alarcon, Andrea Turcios, Yoseph Asfaw, Leslie Guerrero, Maribel Sanchez. Home shows Jesus and Andrea. Job seekers also shows Yoseph's review, verbatim, the only place "properties" appears in a quote.

### Round 4: multi-industry film and pairing stills (Dec 5)
- **Split-screen film is now five industries.** Left = the workplace (wide), right = the person doing the work (close), cut on the same times so the seam matches each workplace to its worker:

  | # | Industry | Left: workplace | Right: person | Cut (s) |
  |---|---|---|---|---|
  | 1 | Manufacturing | manufacturing-4941455 (5.0 s on, crop x=296 keeps the machine maker's lettering out) "A plant floor" | manufacturing-7480064 (5.5 s on) "Machine operator" | 0 |
  | 2 | Call centers | callcenter-5452540 (1.0 s on, crop x=430 keeps the faint wall lettering out) "A call center" | callcenter-8201578 (2.3 s on) "Call center representative" | 1.6 |
  | 3 | Apartment communities | existing illustrative aerial push-in (apartments/film-left, 0–1.17 s, slowed 1.5x) "An apartment community" | existing illustrative make-ready (apartments/film-right, 0.4 s on) "Make-ready technician" | 3.1 |
  | 4 | Office | office-8465132 (2.0 s on) "An office" | office-8691678 (0 s on, crop x=280 keeps the name badge out) "Administrative assistant" | 4.6 |
  | 5 | Warehouse | warehouse-6079421 (0 s on, crop x=0: the forklift in this clip carries a readable maker's name, so it is kept out of frame) "A warehouse" | warehouse-4294435 (2.0 s on) "Forklift operator" | 6.1 |

  Each chapter is 1.75 s with a 0.25 s crossfade; clips are 7.75 s, 93 frames. Cut times are the crossfade midpoints and live in `FILM['cuts']` in build.py (`data-cuts` on each half, read by film.js).
- **Pexels sources** (Pexels License, free for commercial use; not ASAP staff or clients): https://www.pexels.com/video/4941455/ , https://www.pexels.com/video/7480064/ , https://www.pexels.com/video/5452540/ , https://www.pexels.com/video/8201578/ , https://www.pexels.com/video/8465132/ , https://www.pexels.com/video/8691678/ , https://www.pexels.com/video/6079421/ , https://www.pexels.com/video/4294435/ . Unused from the pack: 19791092 (tool-holder lettering), 5100054 (readable carton brand), 8201423, 8865871, 6285666, 7691547, 8478956.
- **Encoding:** `_source/film-encode.sh` (ffmpeg) rebuilds everything: each segment cropped to a 0.9 portrait at full height, 12 fps, crossfaded, light hqdn3d denoise, then H.264 all-intra (`-g 1`, keyint 1), no audio, faststart. CRF 30 (lg 648x720) / 29 (sm 432x480). Posters (first/last frame of each side, both sizes) are webp q72.
- **Weight:** lg 1,160,549 + 963,364 B; sm 706,347 + 581,164 B; total 3.41 MB vs 2.52 MB before (1.36x; a desktop visitor loads 2.12 MB vs 1.64 MB, 1.29x). Posters 12–34 KB.
- **Files:** new clips and posters in `assets/film/industries/`. The previous apartment clips/posters moved unchanged to `assets/film/apartments/` (they are the source of chapter 3).
- **Every frame checked** on contact sheets of all 93 frames per side, plus full-resolution crops: no readable brand logos, no garbled text, no awkward faces. Nothing blurred.
- **Copy (EN/ES):** eyebrow "Two sides, one seam" / "Dos lados, una costura"; H2 "Every workplace, matched to the right person." / "Cada lugar de trabajo, con la persona indicada."; lede lists the five workplaces; each half shows a small side label ("The workplace" / "The right person") over the active chapter name, which changes with the footage; a white industry chip with the industry mark sits on the seam (top on desktop with five progress ticks, right end of the horizontal seam on phones) and fades as the Placed card locks. Caption: "Stock footage, not ASAP staff or clients. The apartment community scenes are illustrative." / "Video de archivo, no son personal ni clientes de ASAP. Las escenas de comunidades de apartamentos son ilustrativas." plus a muted credit "Stock footage: Pexels" / "Video de archivo: Pexels". Screen-reader text describes all five pairs.
- **Reduced motion / no JS:** the joined frame with the last chapter's stills (warehouse + forklift operator), labels "A warehouse" / "Forklift operator", Placed card on.
- **Pairing sequence stills:** the icon panels are replaced by 956x537 webp stills from the matching clips: `assets/img/pair-forklift.webp` (4294435 @2.5 s), `pair-callcenter.webp` (8201578 @3 s), `pair-office.webp` (8691678 @1 s, cropped past the name badge); Leasing Agent uses the existing illustrative `leasing-office.webp`. Each still carries the industry mark + name and a small "Stock footage" / "Illustrative" tag (tag hidden on phones). The icon panel stays as the fallback when a pair has no `img`. The section note now says the scene photos are stock footage (leasing scene illustrative) with the Pexels credit.
- "Since 2010" is still absent from every page (grep).
- **QA** (Playwright chromium, `python3 -m http.server`, 1440x900 and 390x844, deviceScaleFactor 1). Headless Chromium here does decode H.264 (canPlayType "probably", readyState 4), so the real clips were scrubbed, not only posters.
  - Film forward: 0.27 s (plant floor / machine operator) → 1.34 → 3.05 (call center) → 4.87 (office) → 6.47 (warehouse) → 7.69 s end; Placed card 0 → 1 at 95 %. Backward: 5.40 s (office) and 1.12 s (plant floor), chapter labels and chip follow. Same at 390.
  - Pairing sequence: layer opacities 1/0/0/0/0 → pair 2 → pair 3 → pair 4 → doors 0.97, then back to pair 3 and pair 1. All 8 stills load (naturalWidth 956).
  - ES toggle: film labels, chip and H2 switch. `?motion=reduce`: film not live, last stills, static pairs with stills.
  - scrollWidth = viewport at both sizes. No page errors. Console/request failures are only the BBB seal hotlink, Google Fonts (sandbox has no route) and aborted `blob:` range reads from the video element while seeking (benign; both clips stay at readyState 4).
  - Screenshots: `_qa/r4-film-{1440,390}-*.jpg` (scrub stops, ES, reduced) and `_qa/r4-film-match-{1440,390}-*.jpg`.

## 6 Dec 2026
- WBENC certificate number removed everywhere (the "Cert. No. WBENC #——" slot). No public source lists it; add it back only from Evelyn's certificate. The Certified Woman-Owned line stays.
- Palette retoned to Harbor Navy & Signal Orange; BBB uses the official horizontal seal on a white plate in the trust rows.
- Federal Contractor badge now links to the public DLA CAGE record (https://cage.dla.mil/Search/Details?id=2098088: CAGE 6LMN3, UEI JMNYVB2WKJH7, Active, SAM expiration 09/23/2027). SAM.gov needs a login; visitors only click "I Agree" on the DLA banner, then land on the record.
- Fed badge (Bradley, 6 Dec, final): no link and no verify note; UEI, CAGE and NAICS shown as plain text. CAGE/SAM links removed everywhere.

## Round 5 (8 Dec 2026): AI & Automation Consulting
A separate second niche beside staffing (Bradley chose the name and headline "Less busywork. More business."). Homepage section `#ai` in this build's own design language, an "AI consulting" nav link, a footer link, an "AI and automation consulting" choice on the Contact form, and a schema.org Offer. Copy lives in `_source/ai-copy.json` (EN + ES). By design it lists no specific deliverables (no custom software, model building or IT support) and always carries the honesty line: "If it's outside our lane, we'll tell you upfront and point you to someone who can." The inquiry form is front-end only, like every form in the preview. The header nav steps down to the menu button earlier to make room for the extra link.

## Round 6 (18 Dec 2026): header fit guard + staffing lingo
- Header fit guard (`hdr-fit.js`, loaded on every page from the build source): measures the header and steps down only when items don't fit, at any width, zoom or language. Step 1 shrinks the phone number to an icon; step 2 folds the nav into the Menu button. Re-runs on resize, font load and the EN/ES toggle. CSS for both steps is at the end of the site stylesheet (`html.hdr-fit-1`, `html.hdr-fit-2`).
- Staffing-industry vocabulary (Bradley asked the site to speak the industry's language): pre-screened talent, W-2 employees / fully insured, flexible staffing, temporary staffing, temp-to-hire, buyout (convert a temp to your payroll), payrolling & employer of record, job order / headcount, scale up for peak season / backfill / special projects, light industrial, logistics, customer service, clerical. EN + ES. No invented numbers (no fill rates, no speed promises).
