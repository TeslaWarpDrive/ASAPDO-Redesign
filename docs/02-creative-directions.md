# Four creative directions

Rules that apply to all four. Each build keeps the ASAP Personnel logo (palette tweaks allowed). Each uses only [`content/facts.md`](../content/facts.md), covers the full site map in the [audit brief](01-audit-brief.md), meets WCAG AA, respects reduced motion and works at phone width. Builds share **no** code, fonts, palette, layout system or motion library with each other.

---

## A · "The Broadsheet"
**One line:** ASAP as the apartment industry's paper of record. Trust through heritage and editorial authority.

- **Mood:** A weekend business section. Calm, confident, quietly expensive.
- **Palette (light):** newsprint `#F4EFE6`, ink navy `#0B1F3A` (from the logo), Texas-brick accent `#B5472B`, hairline rules `#1A1A1A` at 15%.
- **Type:** Instrument Serif (headlines), Source Serif 4 (body, with drop caps), Archivo Narrow small caps (datelines and labels).
- **Layout:** A 12-column newspaper grid with hairline column rules. The masthead reads "ASAP PERSONNEL · Addison, Texas · Since 2010". Pages map to sections: reviews become **"Letters"**, the team page becomes **"The Masthead"**, roles become **"Classifieds"** grouped by trade, and the blog becomes **"Columns"**.
- **Signature interaction:** An **edition switch** under the masthead toggles *Job Seeker Edition* and *Employer Edition*. The front page re-typesets itself: headlines, lead story and sidebar change, and the columns reflow with a FLIP animation.
- **Imagery:** Halftone and engraving-style illustrated plates of apartment communities and tradespeople. No stock photos.
- **Motion:** Almost none. Ink-in reveals on headlines, plus the edition flip.
- **Tools:** frontend-design skill, Hallmark and Design Taste checks (design-arsenal), canvas-design for the illustrated plates, Footer.design for the "colophon" footer. Plain HTML, CSS and a small amount of JS.

## B · "Blueprint"
**One line:** ASAP knows how a property actually runs, shown as a working architectural drawing set.

- **Mood:** Precise, technical, competent. Builds on the line-art building already on their homepage.
- **Palette (dark):** blueprint navy `#0A1B3D`, linework `#CFE6FF`, grid `#CFE6FF` at 8%, signal-yellow CTAs `#FFC845`.
- **Type:** Archivo Expanded (display), Archivo (body), JetBrains Mono (dimension callouts and sheet labels).
- **Layout:** Every page is a numbered drawing sheet (A-101 Home, A-201 Employers…) with a title block in the corner, dimension lines and callout leaders pointing at content.
- **Signature interaction:** An **isometric cutaway of an apartment community** in the hero. Scrolling builds it floor by floor. Hover or tap a space and it lights up with the role ASAP staffs there: leasing office, maintenance shop, make-ready unit, pool (CPO), grounds. Each space links to "Request this role" or "Apply for this role".
- **Imagery:** Line drawings only, all SVG. No photos except team headshots, which get a duotone line treatment.
- **Motion:** GSAP ScrollTrigger drives the building sequence. Lines draw on with stroke-dash animation.
- **Tools:** GSAP skills and a Paper Shaders grid-noise background (design-arsenal), the artifact-diagramming approach for SVG mechanics, frontend-design skill. Vite with vanilla TypeScript.

## C · "Front Porch"
**One line:** A women- and minority-owned Texas company whose people are the product. Meet them.

- **Mood:** Warm, sunlit, approachable, proud. Feels like walking into a branch office.
- **Palette (light, warm):** cream `#FFF8EE`, terracotta `#D9663B`, sage `#8FA98B`, navy `#092954` for text and logo. Soft grain gradients.
- **Type:** Cabinet Grotesk (display) and General Sans (body), both from Fontshare, rounded and friendly. One handwritten accent for recruiter sign-offs only.
- **Layout:** Big real headshots, an asymmetric collage, soft 24px corners, cards that sit like photos on a table. Evelyn Touchette's story leads the About page.
- **Signature interaction:** **"Find your person."** Pick a branch on an illustrated Texas and Georgia map. The recruiters at that office slide in, and each card flips to show tenure and fun fact ("Lili proudly loves pickles"). Each card has a real "Book a time" link to that branch's Outlook booking page. Reviews look like pinned notes. An **EN / ES** toggle translates ASAP's own copy.
- **Imagery:** Their real headshots, plus warm generated illustrations of everyday apartment-life scenes (leasing tour, maintenance fix, pool day).
- **Motion:** Springy and tactile: card flips, gentle hover tilts, animated icons.
- **Tools:** Motion Primitives, AnimateIcons and Grainient (design-arsenal), image generation (Canva / ElevenLabs) for illustrations, theme-factory for the palette system, frontend-design skill. React with Vite.

## D · "Dispatch"
**One line:** "ASAP" taken literally. A modern operations console that gets staff to a property fast.

- **Mood:** Fast, sharp, tech-forward. The confidence of a company that runs a tight ship.
- **Palette (dark):** near-black `#07090F`, deep navy panels `#0F1A2E`, white text, electric lime signal `#C8F560`. Logo reversed to white.
- **Type:** Mona Sans variable (the width axis stretches on interaction) and Geist Mono for status data.
- **Layout:** Bento-grid console panels. A live status rail across the top ("Addison · Open · Mon–Fri 8–5", the local time, and each branch's open or closed state).
- **Signature interaction:** **The hero is the request.** A 60-second, step-by-step version of their real Request Personnel form: role chips, extra skills, start date, schedule, assignment length. On submit, a signal line on a shader-lit map routes the request to the nearest branch. The job-seeker side mirrors it ("Get placed": pick a role and area, then hand off to the Avionte apply link or the app).
- **Imagery:** No photos in the hero. Shader map, glass panels, data typography. Team appears as a "crew roster".
- **Motion:** Paper Shaders hero, text-scramble labels, Liquid Glass panels, crisp micro-interactions.
- **Tools:** Paper Shaders, Trickle UI text effects, Liquid Glass and Canvas UI (design-arsenal), frontend-design skill, web-artifacts-builder patterns. Astro with islands.

---

## How they differ at a glance

| | A Broadsheet | B Blueprint | C Front Porch | D Dispatch |
|---|---|---|---|---|
| Mode | Light, paper | Dark, blue | Light, warm | Dark, black |
| Type | Serif | Wide grotesk + mono | Rounded humanist | Variable sans + mono |
| Imagery | Halftone plates | SVG line drawings | Real photos + illustration | Shader and data |
| Hero idea | Edition switch | Building cutaway | Meet your recruiter | Request form as hero |
| Stack | HTML/CSS | Vite + TS + GSAP | React + Motion | Astro + shaders |
| Sells | Heritage | Expertise | People | Speed |
