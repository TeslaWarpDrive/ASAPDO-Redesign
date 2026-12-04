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
| **Browser QA** | Screenshots of all 11 pages at 390 and 1440, with reduced motion on (`-rm`) and off (`-motion`), plus timeline frames at the start, middle, Today and doors stops | `_qa/*.jpg` (52 files) | Captured with headless Chrome through a small stdlib CDP script (`_source/cdp_shots.py`) using exact device metrics and real `prefers-reduced-motion` emulation. Interactive checks ran in the built-in browser: timeline forward and back, tick buttons, keyboard focus pulling a panel into view, EN/ES toggle, job filters, request form confirmation. |

## Signature effect: the pinned horizontal timeline
- The section pins (sticky stage). Vertical scroll or swipe moves a horizontal track through eight stops: 2010 founding (Evelyn's real portrait over an illustrative empty unit; "BBB record: business started 2/12/2010"), 2014 BBB Accredited (8/11/2014, A+, linked), 2020 AAGD supplier member, then four **Today** panels for undated facts (FWAA and HAA partners; four branches on the ring map; woman-owned for over 10 years, RealPage, SAM.gov; first-Thursday leasing classes), ending in the two doors and tap-to-call.
- Each stop rests briefly, then glides. Its three depth layers settle at different speeds: the photo lags, the year numeral leads, and the caption rises and fades in.
- It is driven by scroll position, so it plays backwards exactly. It works with touch and trackpad.
- **Keyboard:** a "Skip the timeline" link sits before it. Tick buttons jump to each stop. Focusing any link in a panel scrolls that panel into view. Tab order is the normal document order, so there is no trap.
- **Reduced motion or no JS:** a vertical list in its finished state (the default CSS). JS only adds the live mode.
- No dates invented: undated facts are labelled "Today".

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
- Six badges appear as finished text badges (no placeholder labels) in the trust row under the hero, in the footer, and on Employers, About and Government contracts: BBB Accredited Business, A+ (links to the BBB profile); Certified Woman-Owned Business; SAM.gov Registered, government contracts; RealPage Credentialed Vendor; American Staffing Association member; ASAP Personnel® registered trademark. Each badge carries an HTML comment marking where the official seal file goes. **Official seal files (the BBB Dynamic Seal from ASAP's BBB account, the ASA member logo from the member login, and the certifier's mark once the woman-owned certifying body is confirmed) must come from ASAP's member logins before going live.** No official seal art was copied from the web.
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
- Official seal artwork: see above.
- The OG image path is relative, so social scrapers need an absolute URL at launch.
