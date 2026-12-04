# TOOL-LOG: r3-every-seat-filled (concept A, "Every Seat Filled", round 3)

Round 3 revises round 2's concept A (`builds/r2-every-seat-filled`, left untouched on its own branch). The look stays the same: white, ASAP navy, one blue, a green "filled" signal, Schibsted Grotesk and Fira Sans. What changed: three more homepage scroll moments, Evelyn's content (credentials, government contracts, trademark), and a trust row of badges.

| Tool | Used for | Output file(s) | Note |
|---|---|---|---|
| frontend-design skill | Round-3 plan and build. Three new homepage moments: journey ticket, credential seal and coverage map. Also the trust row, badges, government-contracts section and page, and the About credentials story | `_source/build.mjs`, `assets/css/site.css`, `assets/js/moments.js`, `assets/js/site.js`, all 11 pages | Each moment explains something real about ASAP: how a request becomes a filled seat, the credentials, and where the branches serve. Scroll scrubs each one, so it runs both forwards and backwards. The HTML is written in the finished state, so reduced motion or no JS shows each moment complete. A moment pins only when it fits the screen; on phones it plays as it scrolls past instead. |
| theme-factory skill | Palette and type carried over unchanged from round 2 (custom theme "Every Seat Filled") | `_source/theme/every-seat-filled-theme.md`, `_source/theme/tokens.json`; round-3 additions in `_source/design-system/project/tokens.json` (v2) | Three tokens added for the new moments: `navy-ink-soft` #dbe3f0 (seal text on navy), `landed` #7fd8aa (seal ticks on navy) and `land-dot` #a7b4c8 (map land dots). Each pair was checked: text on navy passes AAA, and decorative dots carry no meaning on their own. |
| canvas-design skill | Link-preview plate refreshed with a quiet row of credential tags (names as text, no seal art) | `_source/art/seat_study.py`, `_source/art/seat-study-philosophy.md` (round-3 note), `assets/img/og.png` (1200x630) | Rendered locally with PIL using the site's self-hosted fonts. The logo is unaltered on white. |
| ElevenLabs creative tools | Not used this round | none | The round-3 brief says not to start ElevenLabs generations (credits are low). The tools also load with a bare schema in this session, so array and object parameters fail (for example, `creative_get_generations`). No generations were started. The site reuses the round-2 scene photos (AI scenes; never presented as ASAP staff or clients). |
| Video generation | Optional for A | none | Not used: optional for concept A, and ElevenLabs is off-limits this round. |
| Canva | Not used this round | none | Same schema bug: `export-design` and `get-assets` fail with "Expected object/array, received string", and generate-image returns only thumbnails. Per the brief, no time was spent on it. The round-2 brand check stands: the logo's navy samples at #0f2849 against the #092954 token. |
| Claude Design System artifact (round 3) | Tokens v2; components Button, Seat, Chip, BranchCard and Cover, plus new TrustBadge, JourneyTicket, CredentialSeal and CoverageMap; usage rules for moments and badges | `_source/design-system/project/` | https://claude.ai/artifact/E1DfJFxQQ1sgX7u7mehc3J |
| Claude Design canvas (round 3) | Homepage mock, desktop 1440 and phone 390, in the round-3 section order: trust row, chart, journey, seal, coverage | `_source/mock/project/` (`canvas.json`, `Main.dc.html`, `Phone.dc.html`) | https://claude.ai/artifact/22kTbYYwbspKBJwYuGx1nd |
| design-arsenal | Reference resources | `assets/js/gsap.min.js`, `ScrollTrigger.min.js`, `Flip.min.js`, `assets/js/moments.js` | Round 3 adds three GSAP ScrollTrigger patterns: a scrubbed proxy tween (journey and map), a scrubbed timeline using `svgOrigin` rotations and stroke-dashoffset draws (seal), and lazy mounting with IntersectionObserver followed by `ScrollTrigger.refresh()` to protect mobile CLS. The Hallmark "AI tells" list was checked again: no caps eyebrows, no arrow suffixes. |
| Shared AI scene photos (`r2-assets/photos`) | Not needed | none | The site already uses the round-2 photos from this concept. Every scene photo is illustrative only; none is captioned or presented as ASAP staff, clients or properties. |
| Browser QA | Headless Chrome (puppeteer-core, the installed Chrome) at 390x844 and 1440x900, motion and reduced motion, all 11 pages, first screen and full page. Small-type audit, where every text node must be 15px or larger, found no failures and no page errors. Moment progress shots run forwards, then backwards. ES toggle checked on the new content, including the seal's SVG `textPath` labels | `_qa/*.jpg` (88 files: 11 pages x 2 widths x motion/reduced x first screen and full page); `_qa/moments/d1440-*.jpg` and `_qa/moments/m390-*.jpg` (m1 journey, m2 seal, m3 coverage at 10 to 99% and back) | I used headless QA because other builders kept navigating the shared built-in browser pane. The built-in browser is used for the raw.githack check. |
| Lighthouse 12 (npx) | Home page, mobile profile | not committed | With gzip, as raw.githack and real hosting serve: Performance 0.94 to 0.95, LCP 2.9 s, CLS 0 to 0.003, TBT 0 to 110 ms. On the uncompressed local Python server: Performance 0.85. Accessibility 1.0 and Best practices 1.0. Fixes made along the way: lazy mounting the moments (CLS dropped from 0.44 to 0), removing `will-change` on the ticket, a responsive WebP hero with preload, and the language button's label now containing its visible text. |

## Credential marks (round 3, updates 4 and 5): required notes
**Official marks are used in a concept mockup. Each seal and logo must be confirmed with ASAP, and against each organization's brand rules, before launch. The Women Owned (WBENC) logo is used per Bradley's decision; the certifier must be verified before launch.**

Bradley asked for "EVERY single badge". All marks are the exact files in `r2-assets/badges`, copied unchanged into `assets/badges/` (no recolor, redraw, crop or distortion). They are shown at or below native size, or scaled proportionally.

| Mark | File | Where |
|---|---|---|
| BBB Accredited Business (ASAP's own seal, business ID 90251690) | `blue-seal-96-50-…png` (badges), `blue-seal-120-61-…png` (seal legend) | Trust row (Home, Employers), seal section legend, footer, About, Government page. Links to the BBB profile. Local copies of BBB's Dynamic Seal files are used so offline previews work; at launch the same file can be hotlinked from `seal-dallas.bbb.org/seals/` to keep the rating date current. |
| WBENC "Women Owned" | `wbenc-women-owned.png` (black artwork, white plate) | Trust row, seal legend, footer, About, Government page. Label: "Certified Woman-Owned Business". |
| RealPage | `realpage-logo.svg` (white plate) | Trust row, seal legend, footer, About. Label: "Credentialed Vendor". |
| American Staffing Association | `asa-logo.svg` (white artwork, navy plate) in the badges; the full-colour `assoc-asa-logo.png` on a white plate in the member-association rows | Badges and association rows. Label: "Member". |
| TAA, AAGD, AATC, HAA | `assoc-*.png` (the files ASAP shows on asapdo.com), at native size on white plates | "Member associations" row in the trust row (Home, Employers), under the seal section, and in the footer. NAA and FWAA have no file, so they are text. |
| SAM.gov, ® trademark | none exists | Our own clean badges, unchanged. |

The seal animation is unchanged: each legend mark brightens as its credential locks into the seal. The marks are fully shown in the finished state and with reduced motion.

## Placeholders still marked in the build
- Atlanta recruiter
- Booking links
- Privacy policy text body
- Blog article full text
- Team photos for Isabel Rivera and Clarissa Espinoza (initials tiles)
- Credential marks: in place, but each needs confirming with ASAP before launch (see above)
