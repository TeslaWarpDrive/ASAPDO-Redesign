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
| Browser QA (built-in browser, `mcp__Claude_Browser__*`) | Every page at 1440 and 390; signature effect forward, backward and end state; reduced motion; EN/ES; job filter pairing; request form pre-selection | `_qa/*.jpg` (34 files) | See QA notes below. |

## QA notes
- Screenshots: `_qa/1440-*.jpg` and `_qa/390-*.jpg` for all 11 pages (home, job-seekers, employers, government, about, locations, current-employees, blog, blog article, contact, privacy).
- Signature effect: `1440-match-pair2-gliding`, `1440-match-reversed-pair1-placed` (scrolled back from pair 2 to pair 1: pair re-assembles exactly), `1440-match-pair4-splitting`, `1440-match-doors`, `390-match-pair1-gliding`, `390-match-doors`.
- Reduced motion: emulated with the build's `?motion=reduce` QA hook (mirrors `prefers-reduced-motion`; the real media query drives the same code path). `1440-home-reduced-motion-match`, `390-home-reduced-motion`, `390-home-reduced-motion-doors`, `390-match-reduced-motion-static`: no pinning, all four pairs shown placed, both doors visible. Inner pages have no scroll effects, so their reduced-motion first screens are identical to the motion-on shots listed above.
- EN/ES: `1440-home-es`, `1440-jobs-paired-es`.
- Checked: no horizontal overflow at 390 (scrollWidth 390); smallest CSS font size 15px, body 19px; noindex on every page; no agency credit, no concept banner; logo PNG untouched on white.
- Fixed during QA: inner-page asset paths, nav overflow in Spanish, seam overlapping the placed band, phone seam position, checkbox pill layout, dimmed job cards (replaced opacity with a dashed state to keep AA).

## Credentials and badges (ROUND3-BRIEF updates 1–3)
- Trust row under the hero, repeated in the footer of every page, on Employers and on About (with the story behind each): BBB Accredited Business · Rated A+ (links to the BBB profile), Certified Woman-Owned Business (for over 10 years, no certifying body named), SAM.gov Registered · Government contracts (links to the Government page), RealPage · Credentialed Vendor, American Staffing Association · Member, ASAP Personnel® · Registered trademark.
- Badges are finished text badges in this build's system with our own brass ring mark. No official seal artwork was copied or pulled from the web. Each badge carries an HTML comment (`<!-- badge:BBB ... -->` etc.) marking where the official file is swapped in.
- **Before go-live, the official seal files must come from ASAP's own member logins:** BBB Dynamic Seal (ASAP's BBB business login), ASA member logo (members-only download), and the woman-owned certifier's mark once ASAP confirms the certifying body.
- Government contracts: badge in the hero trust row, a line beside the employer CTA on Home and Employers linking to the dedicated `government/index.html` page (in nav, footer and site map), and an anchored `#government` section on Employers.

## Placeholders (visibly marked)
- Privacy policy body text (privacy page, dashed card).
- Isabel Rivera and Clarissa Espinoza: initials tiles marked "Photo coming soon".
- Blog: only "Starting a New Career in the Apartment Industry" has a full article (written only from facts.md); the other eight titles are listed with a marked note that they move over at launch.
- No booking links or Atlanta recruiter are shown, so no placeholder needed for those.

## raw.githack verification
Opened `https://raw.githack.com/TeslaWarpDrive/ASAPDO-Redesign/40a8b8eb22d82a9e1ef809e57dec171414ebf2df/builds/r3-the-match/index.html` in the built-in browser: home renders with Spectral/Figtree fonts and photos, the pinned match sequence runs live (pair 2 assembling at 37% of the track), the Hire staff nav link opens Employers, and About shows all 10 headshots loaded (2 marked initials tiles). This TOOL-LOG note was committed afterwards; the site files are unchanged in that commit.
