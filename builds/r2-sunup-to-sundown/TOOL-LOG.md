# Tool log: Sunup to Sundown (round 2, concept C)

An honest record of every tool the brief asked for, what it made, and where its output lives. Paths are relative to this folder.

| Tool | Used for | Output | Note |
|---|---|---|---|
| frontend-design skill | Design plan (palette, type scale, layout, principles) and the self-critique passes during build and QA | Whole site; `assets/css/site.css`, `assets/js/day.js` | Plan checked against the generic defaults in the skill before coding: no cream/terracotta, no ALL-CAPS eyebrows, no numbered markers except the real clock hours. |
| theme-factory skill | Custom theme "Sunup to Sundown" (none of the 10 presets fit). Sky gradients (dawn peach, clear blue, amber, dusk) with ASAP navy text; Gambetta + Figtree | `_source/theme-sunup-to-sundown.md`, `assets/css/tokens.css` | Contrast checked: navy on white 14.42:1, navy on amber 7.08:1, white on dusk 13.27:1. |
| canvas-design skill | Design philosophy "Solar Register", then the original illustration system: the layered apartment community, role figures, vignettes, branch art, a register plate, page-head strips and the link-preview image | `_source/canvas-design/solar-register-philosophy.md`, `assets/img/solar-register.png`, `assets/img/strip-*.png`, `assets/img/og.png`, inline SVG layers built by `_source/build/scene.mjs` and `art.mjs` | All rendered locally (SVG, then PNG via resvg). Figures are faceless and generic; no readable signage. The logo is embedded unaltered on a white plate in `og.png`. |
| Canva | Brand-kit check; a link-preview design; an AI image test | Design DAHcuuJ-Loo ("Social link-preview image") | No ASAP brand kit exists (the only kit belongs to an unrelated org, read only). Export failed with a tool schema error ("Expected object, received string at format") on two tries, so nothing from Canva ships. Asset upload by file returned 415; logo upload from URL worked (MAHcumDw40U). |
| AI image generation | Canva generate-image: one scene (a porter at dawn), job MAHcupq98_4 | Thumbnail only (about 200 px) | Full-resolution download was not available, so no AI imagery is in the build. Following the coordinator's notes on credits and a download bug, no ElevenLabs generations were made. Chrome access was later approved, but no generations existed to retrieve, so it was not used. |
| Video generation | Not used | None | Optional for concept C. The day-cycle scroll is the motion piece. |
| design-arsenal resources | GSAP 3.12.5 + ScrollTrigger (vendored); Fontshare (Gambetta); Google Fonts (Figtree); oklch / Realtime Colors approach for the contrast pairs; Motion Primitives text-effect idea for the word-by-word review reveal; 60fps.design and Footer.design for motion pacing and footer structure | `assets/js/gsap.min.js`, `assets/js/ScrollTrigger.min.js`, `assets/fonts/*` | Fonts are self-hosted woff2. No round-1 fonts. |
| Claude Design System artifact | Tokens, fonts, Button, TextPlate and HourMarker components, cover | https://claude.ai/artifact/MumBw7NmP2PL4v7C1Y7pRV | Published before another builder overwrote the shared scratch folder. Re-checked after: live tokens still read "ASAP Sunup to Sundown". |
| Claude Design canvas artifact | Homepage mock, desktop 1440 and phone 390 artboards | https://claude.ai/artifact/HCRcLqgqWd2SqrgT37B34o | Uses the design system above. |
| Built-in browser QA | Local QA at 1440x900 and 390x844: the full scroll day forward and back, reduced motion (matchMedia forced in a temporary copy, since deleted), all 10 pages, EN/ES, jobs filter, request form, founder zoom, console | `_qa/*.jpg` (20 shots) | Fixed during QA: nav wrapping at 1440, an invisible white-on-white button on the dusk team section, horizontal overflow from the team-gather start positions on phones, role figures hidden behind plates on phones, the founder portrait scrolling away instead of holding, and a portrait zoom that upsampled the 341 px source (now 300 px at 1.12x max). |

## Placeholders, visibly marked on the page

- Online booking link (Employers, Contact)
- Atlanta recruiter name and direct line (Locations)
- Privacy policy body text (Privacy)
- Blog posts other than "Starting a New Career in the Apartment Industry"
- Photos for Isabel Rivera and Clarissa Espinoza (initials tiles marked "photo coming")
