# Tool log: Sunup to Sundown (round 3, concept C revised)

An honest record of every tool the brief asked for, what it made, and where its output lives. Paths are relative to this folder. Round 2 lives untouched in `builds/r2-sunup-to-sundown/`.

## What changed in round 3

- Reviews no longer interrupt the day story. All five reviews (verbatim) now sit in one editorial "In their words" section near the bottom of Home and on Job Seekers.
- A compact trust row (six badges) sits directly under the day story, so proof is seen within one scroll.
- The pinned day is shorter (3.8 viewport heights on desktop, 4.2 on phones, down from 6.5 and 7) and has a clear "Skip the day story" pill.
- Quieter: calmer sky saturation, a smaller type scale at weight 500, honey instead of amber, one camera movement instead of several, calmer team-gather and review reveals.
- Text plates never fade. They open and close with a clip-path wipe, so any visible part of a plate is fully opaque, and the text only appears once the plate is nearly fully open.
- The drawn community art ("ugly apartment" feedback) is gone. The day now plays over illustrative scene photos with scroll-driven colour grading by hour (dawn rose, clear midday, golden afternoon, violet dusk), slow drift and crossfades, plus a sun-arc dial. Inner-page headers use the same photos. Every photo carries an "Illustrative scene" caption.
- Evelyn's Nov 30 content is in: Certified Woman-Owned Business (for over 10 years, no certifier named), Registered on SAM.gov (government contracts section on Employers at `#government`, with lines on Home, Employers and About and a footer link), the registered-trademark line in the footer, and BBB A+ as a verified, linked badge.

| Tool | Used for | Output | Note |
|---|---|---|---|
| frontend-design skill | Round 3 plan: quieter volume, review restructure, trust row, photographic stage; self-critique during QA | Whole site; `assets/css/site.css`, `assets/js/day.js`, `_source/build/site.mjs` | Checked against the skill's generic defaults: no ALL-CAPS eyebrows, no numbered markers except real clock hours, no hot accent. |
| theme-factory skill | Custom theme "Quiet Daylight", a calmer version of the round 2 sky theme: navy text, softened sky washes, muted honey accent; Gambetta 500 + Figtree | `_source/theme-quiet-daylight-r3.md`, `assets/css/tokens.css` | Contrast checked: navy on honey 8.0:1, slate on white 8.66:1, navy on white 14.4:1. |
| canvas-design skill | Philosophy "Quiet Meridian", then the link-preview image: golden-hour graded aerial photo, a dotted sun arc, the unaltered logo on a white plate, one Gambetta line | `_source/canvas-design/quiet-meridian-philosophy.md`, `assets/img/og.jpg` (1200x630) | Composed locally with Python/PIL. The logo is pasted as supplied, never recoloured. |
| Canva | Not used this round | None | MCP tools still load with a bare schema in this session (object/array params arrive as strings, so export and get-assets fail), and generate-image returns thumbnails only. Per the round 3 brief, no time spent on it. |
| AI image generation | No new generations | `assets/img/photo/*.jpg` (aerial, groundskeeper, hvac-tech, leasing-office, make-ready, pool-community, vacant-unit) | No ElevenLabs generations (credits low, per brief). Reused the shared AI scene photos from `r2-assets/photos/` (option a), converted to compressed jpg. Captioned "Illustrative scene" everywhere; never presented as ASAP staff or clients. Option (b), pulling full-res ElevenLabs images through Chrome, was not needed and not used. |
| Video generation | Not used | None | Optional for concept C; the scroll day is the motion piece. ElevenLabs video blocked by the same schema bug and the credit rule. |
| design-arsenal resources | GSAP 3.12.5 + ScrollTrigger (vendored); Fontshare (Gambetta); Google Fonts (Figtree); Motion Primitives text-effect idea for the word-by-word review reveal (now faster and quieter); 60fps.design for motion pacing | `assets/js/gsap.min.js`, `assets/js/ScrollTrigger.min.js`, `assets/fonts/*` | Fonts self-hosted woff2. |
| Claude Design System artifact (round 3) | Quiet Daylight tokens, type, badges, plates, buttons, usage rules | https://claude.ai/artifact/RJsHVTSkhA8gax6JNirUKR | Design canvas type. |
| Claude Design canvas artifact (round 3) | Homepage mock, desktop 1440 and phone 390 artboards | https://claude.ai/artifact/Vncn9zdVsoVpPf8PJmzW5u | Uses the round 3 design system. |
| Built-in browser QA | Local QA at 1440x900 and 390x844: the day forward and back (dawn, 7:00, 9:00, 11:00, 2:00, 4:00, dusk), trust row, reviews, team gather, all 10 pages, reduced motion (matchMedia forced in a temporary copy, since deleted), EN/ES toggle, request form confirmation | `_qa/*.jpg` (41 shots) | Fixed during QA: hero text could stay hidden when animation frames were paused (hero text is now never hidden), the hero photo pushed the H1 below the fold in reduced motion (photo now last), six-across badges were cramped (now three columns, two on phones), a faint sun dial, an untranslated screen-reader note on the BBB badge. |

## Update 4: official marks and "Credentials, earned one day at a time"

- New homepage section between the team and the reviews: a navy-to-dusk section where five credentials rise from the horizon at golden hour and settle on the sun's arc around a rising "Since 2010 · Apartment staffing" sun, while a legend lights in step. One scrubbed ScrollTrigger (`assets/js/cred.js`, no pin) plays it forward and backward; on phones the marks settle into a stack above the sun; under reduced motion the finished state shows at once. Our own composition, not Every Seat Filled's code.
- Official marks, used exactly as supplied from `r2-assets/badges/` (no recolour, crop, redraw or distortion), copied to `assets/img/marks/`:
  - BBB: ASAP's own BBB Dynamic Seal (BBB ID 90251690), hotlinked from seal-dallas.bbb.org so the rating and date stay current, with the local copy as an automatic fallback, always linked to her BBB profile. Stacked 187x130 seal in the credentials section, 120-61 seal in the trust row, the white-text 160-82 seal in the dark footer.
  - RealPage: official logo on a light plate, labelled "Credentialed Vendor" (white plate in the dark footer).
  - American Staffing Association: the full-colour lockup on white surfaces (showcase, trust row), the official white logo on a navy plate in the dark footer, labelled "Member".
  - Certified Woman-Owned Business: the WBENC "Women Owned" logo (official file from wbenc.org, black artwork on a light plate), used per Bradley's decision of Dec 3. Which body certified ASAP is still to be verified before launch.
  - Registered on SAM.gov: no seal exists, so it stays as this build's own clean badge.
  - Member associations ("EVERY badge" update): the exact logo files ASAP already shows on asapdo.com for the Texas Apartment Association, Apartment Association of Greater Dallas, Apartment Association of Tarrant County and Houston Apartment Association, plus the full-colour American Staffing Association lockup, shown at or below native size on white plates in a "Member associations" row under the credentials showcase and in the footer. The National Apartment Association has no file on asapdo.com, so it appears as text.
  - Trademark: the ® badge and footer line stay.
- The trust row and footer now use the same marks.
- QA added: `_qa/home-1440-credentials-rising.jpg`, `home-1440-credentials-golden-hour.jpg`, `home-1440-member-associations.jpg`, `home-390-credentials-rising.jpg`, `home-390-credentials-reduced-motion.jpg`, `home-390-member-associations.jpg`, `home-1440-trust-row.jpg`, `footer-1440-marks.jpg`, `footer-390-marks.jpg`.

**Before launch:** these are official marks used in a concept mockup. Usage of each seal and logo must be confirmed with ASAP and with each organization's brand rules before going live. The Women Owned (WBENC) logo is used per Bradley; the certifier must be verified before launch. The members-only "ASA Member" lockup can replace the plain ASA logo if Evelyn supplies it.

## Badges and official seal files

Superseded in part by update 4 above: BBB, WBENC Women Owned, RealPage, ASA and the association logos now use their official files (supplied in `r2-assets/badges/`, nothing pulled from the web by this build). SAM.gov and the trademark stay as this build's own badges. Each badge and credential plate has an HTML comment (`MARK ...`) naming its source and the launch check.

Before going live, the official seal files must come from ASAP's own member logins: the BBB Dynamic Seal (from ASAP's BBB business login; BBB treats copied seals as fraudulent), the American Staffing Association member logo (members-only download), and the woman-owned certifier's mark once the certifying body is confirmed. RealPage publishes no credentialed-vendor badge, so that one stays as text.

## Placeholders, visibly marked on the page

- Online booking link (Employers, Contact)
- Atlanta recruiter name and direct line (Locations)
- Privacy policy body text (Privacy)
- Blog posts other than "Starting a New Career in the Apartment Industry"
- Photos for Isabel Rivera and Clarissa Espinoza (initials tiles marked "photo coming")
