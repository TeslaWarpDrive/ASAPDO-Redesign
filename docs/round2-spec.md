# Round 2 build spec: ASAP Personnel redesign

This is the single source of truth for the four round-2 builds. Read it end to end before writing code. Facts come only from [`content/facts.md`](../content/facts.md) plus the "Verified public additions" listed in section 6.

Round 1 (Broadsheet, Blueprint, Front Porch, Dispatch) is retired. Round 2 shares **no** code, palette, fonts, layouts, motion libraries setups or ideas with round 1 or across the four builds. The only thing carried forward is the *calibre* of Blueprint's scroll-build: a scene that assembles itself as you scroll.

---

## 1. Who comes to this site, and why (the CEO view)

A staffing site isn't browsed. People arrive with a job to do, often on a phone, often in a hurry. Design every page around these five visits, in this order of business value:

| # | Visitor | What just happened | What they need in 10 seconds | Win condition |
|---|---|---|---|---|
| 1 | **Property manager in a pinch** | A leasing agent quit, a tech no-showed, turn season hit | "Apartments only", "you cover my area", one tap to call or request | A call to the nearest branch, or a submitted request form |
| 2 | **Regional manager evaluating vendors** | Comparing staffing partners for a portfolio | Proof: since 2010, RealPage Credentialed, insured, associations, how screening works | Request form or "talk to us" |
| 3 | **Job seeker** (often on a phone, often bilingual) | Needs work near home, now | Jobs by area and role, how to apply, Spanish | Tap into the Avionte apply link or the app |
| 4 | **Current ASAP employee** | On assignment, needs time sheet / pay / login | A visible utility door, two taps max | Reaches the time sheet, login or app |
| 5 | **Career changer** | Curious about apartment-industry work | What the roles are, that temp-to-hire is a real way in, training classes | Applies or calls |

Rules that follow from this:
- **The phone number is a primary CTA**, not footer text. Every page shows a tap-to-call for the nearest branch.
- **Equal weight for job seekers and employers** on the homepage. Current employees get a utility door, never the hero.
- Spanish is a first-class path, not a widget.

---

## 2. What the top competitor sites have that ASAP doesn't (the 7 gaps)

From a teardown of 23 competitor sites (apartment specialists, Texas firms, nationals). The best-looking: Instawork, Wonolo, Kelly, Insight Global, Robert Half, The Liberty Group, BGSF, Direct Placement.

1. **A hero with one big idea and a picture filling about half the screen.** ASAP today: small corner text, a faint line drawing, only an "About Us" button.
2. **One signature headline style used on every section.** ASAP today: italic caps, hollow outlined letters and a mismatched serif body.
3. **One committed brand color you'd recognize with the logo covered.** ASAP today: mostly pale gray.
4. **People or the product shown big.** ASAP today: no people above the fold; one stock handshake lower down.
5. **Both doors as solid buttons in the first screen.** ASAP today: below the fold, small "Learn More" links.
6. **Proof directly under the hero** (logo strip, stat band, ratings). ASAP today: partner logos only at the very bottom.
7. **Finished, tight layouts with subtle motion.** ASAP today: half-empty sections, swoosh dividers, ~10px all-caps nav.

And the gap nobody has filled: **none of the 23 has a real scroll-driven centerpiece.** Every build must catch up on all 7 and then pass them on effects.

---

## 3. Design principles (all four builds)

1. **Two doors, first screen, on a phone.** "Find work" and "Request staff" as equal solid buttons plus tap-to-call, visible at 390px. No pop-up, chatbot, cookie sheet or banner over the hero.
2. **Say "apartments only" in the H1.** The specialty is the headline.
3. **One signature scroll effect that tells the business story,** plus several secondary effects (Bradley wants lots of effects). Effects never cover text and never block reading or navigation.
4. **Real faces, real places.** Real ASAP team headshots for staff. AI photos and video are allowed for scenes, settings and workers-at-work, but never presented as ASAP staff, named clients or reviewers.
5. **Speed you can see.** The request-staff form is reachable from the homepage in one tap; job listings with role chips are on the homepage.
6. **Proof as one clean band:** Since 2010 · RealPage Credentialed Vendor · general liability and workers' comp insured · every candidate personally interviewed · apartment association logos. Named worker reviews. No logo wall, no unfiltered review feed.
7. **Three doors, not two.** A tidy "Current employees" utility (time sheet, login, app, refer a friend), separate from the sales story.
8. **Designed English / Español toggle** on ASAP's own copy (no Google Translate).
9. **Fast and big-type by default.** Static-first, flawless at 390px, Lighthouse performance ≥ 90 on mobile for the homepage with effects on.

---

## 4. Non-negotiables

### Type and contrast (designed for the owner and every visitor)
- Body text **18px minimum**, 19–20px preferred. Nothing below 15px anywhere, including nav, labels, captions and footer.
- Display headlines large and heavy; line length ≤ 70 characters.
- **WCAG AA minimum everywhere, AAA (7:1) for body text.** No text over busy imagery or video without a solid or scrimmed backing that passes.
- Real buttons, 48px minimum touch targets, plain labels ("Find a job", "Request staff", "Call 972-432-6667").

### Motion
- Every effect has a `prefers-reduced-motion` fallback that shows the **finished state** (all content visible, nothing waiting on scroll).
- No content is reachable only by animation. Pinned sections must not trap keyboard or screen-reader users.
- Video: muted, `playsinline`, with a poster frame; pause control on anything that loops longer than 5s.

### Content carried from round 1 (must exist in every build)
- **EN / ES toggle** (translate ASAP's own copy; keep proper nouns, addresses, phone numbers unchanged).
- **Request Staff form** with ASAP's real fields: role (Receptionist, Leasing Agent, Manager, Assistant Manager, Lead Maintenance, General Maintenance, Make Ready, Porter / Groundskeeper), extra skills (Bilingual, Tax Credits, HVAC, EPA, CPO), start date, schedule, assignment length, property and contact info, and the **exact SMS consent text** from facts.md. Front-end only; show a confirmation state, never claim a message was sent to a real inbox.
- **Job listings:** a jobs section filterable by role and branch area, linking out to the real Avionte apply URL. Listings shown as role categories, never invented openings with fake pay.
- Full site map: Home · Job Seekers · Employers (with Request Staff) · About and Team · Locations · Current Employees · Blog (index and article) · Contact · Privacy and SMS terms.

### Brand and legal
- **Logo used exactly as supplied.** No recoloring, redrawing, cropping, effects or animation of the logo itself. On dark backgrounds, place it on a white/light container.
- **No agency or designer credits anywhere** (no "Website Design by", no footer credit links).
- **No design-concept banner.** Pages carry `<meta name="robots" content="noindex">` only.
- Real facts only. No invented stats, clients, testimonials, ratings, awards or certifications.
- Never publish any employee-login or password details for the paystub portal; link to it only.

### Founder story
A full-width chapter on About (and a teaser on Home) for **Evelyn Touchette, CEO & President**, using only published facts:
- "Over 30 years of recruiting experience"; "a woman minority business owner" (asapdo.com).
- Founded ASAP in 2010; apartment industry only.
- Her own public words (LinkedIn): "Specializing in the Apartment Industry, helping managers find great quality personnel."
- Her real headshot, large, with high-contrast text (fixes today's small white-on-slate card).
- **Never state or imply her age.**
- Tone: ambitious, growth, results, gratitude. Not "cozy".

---

## 5. Mood board decisions (taste calls, made)

From the 8-site mood board on the review page:

| # | Site / effect | Verdict | Where it goes |
|---|---|---|---|
| 2 | Apple AirPods: pinned scroll storytelling | **Love** | B's chapters, A's pinned chart |
| 3 | Stripe: animated shader gradient | **Love** (subtle) | B hero, A proof band |
| 5 | Apple Vision Pro: scroll-scrubbed video | **Love** | B's signature |
| 8 | Jesko Jets: scroll-zoom through layered photos | **Love** | C's parallax layers, D's door zoom |
| 4 | Cuberto: magnetic buttons, cursor labels | Yes, subtle | A and B CTAs; desktop only |
| 6 | Disrupt: kinetic typography | Yes, one moment per page | D's signature and manifesto |
| 1 | Igloo: 3D scene built by scroll | Concept yes, WebGL weight no | C's scene assembles in layered 2D/SVG, not 3D |
| 7 | Lusion: floating 3D objects | **No** | Gimmicky for a trust business |

Why: property managers trust calm, cinematic, Apple-grade motion that *explains* something. They distrust novelty for its own sake.

---

## 6. Verified public additions to facts.md

Allowed in builds (verified from public sources, Dec 2026):
- BBB accredited since 8/11/2014, A+ rating (bbb.org ASAP Personnel profile).
- Supplier member of the Apartment Association of Greater Dallas (AAGD) since 2020; supplier partner of the Fort Worth Apartment Association (FWAA); listed in the Houston Apartment Association buyers guide.
- Company slogan: "Right People, Right Now!"
- Monthly leasing classes: "the First Thursday of the Month" (ASAP social posts).

Still waiting on ASAP (use neutral wording until confirmed): a stated response-time promise; a Google rating; the exact minority / women-owned certifying body; any real employer quotes.

---

## 7. The four builds

Each build: its own branch `round2/<slug>`, its own folder `builds/r2-<slug>/` with committed static output (raw.githack preview), its own design system, its own fonts and palette. Every build uses AI photo and/or video where it helps.

### A · Every Seat Filled — clean corporate
**Idea:** a property's whole on-site team, shown as a team chart that ASAP fills seat by seat.
- **Signature scroll effect: the team chart that fills itself.** Section pins. Eight seats (Manager, Assistant Manager, Leasing Agent, Receptionist, Lead Maintenance, General Maintenance, Make Ready, Porter / Groundskeeper) start empty and dashed. Each scroll step fills one seat with a role card that slides in from the nearest branch marker, then reveals its skill chips (HVAC, EPA, CPO, Bilingual, Tax Credits). Ends on "Fully staffed" and opens the request form with the seats the visitor tapped pre-selected. Tapping any seat at any time selects it.
- **Secondary effects:** hairline proof band that draws itself in with a soft shader shimmer (Stripe-like, very subtle) · magnetic two-door buttons (desktop) · job list that re-sorts with FLIP animation when filtered · EN/ES crossfade · sticky header that condenses into a two-button bar on phones · number-free branch cards that lift on hover with a live open/closed status from office hours.
- **Look:** bright white, ASAP navy, one clear blue, a green "filled" signal. Crisp modern grotesk display + humanist sans body. Daylight AI photography of Texas communities; real team headshots.
- **Wins because:** turns "we staff apartments" into one picture a property manager gets in a second.

### B · The Turn — premium modern (Apple / Stripe level)
**Idea:** an Apple-style film of one vacant apartment becoming move-in ready, played by your scroll.
- **Signature scroll effect: scroll-scrubbed make-ready.** One apartment, camera locked, pinned full-screen, rendered as an image sequence on canvas. Scroll plays it forward: empty and dim after move-out → paint → repairs → cleaning → staging → lights on → keys handed over at golden hour. Each chapter names the ASAP role doing that work (Make Ready, General Maintenance, Porter, Leasing Agent). Scroll back to rewind. Frames from AI video generation; poster frame and static chapter stack for reduced motion.
- **Secondary effects:** brand-navy shader gradient hero (Paper Shaders) · bento proof grid with soft cursor spotlight · headline that fills word by word · an example "placement confirmed" card that floats in (labelled as an example) · cursor label "View role" over job cards · smooth view transitions between Job Seekers and Employers · Apple-style pinned chapter for the founder story.
- **Look:** deep night-navy sections alternating with bright white; ASAP's own blue #4054B2 as accent. Large, tight premium grotesk.
- **Wins because:** it's the scroll-build idea done photoreal; nobody in the category has anything close.

### C · Sunup to Sundown — warm, people-first
**Idea:** scrolling is one workday at an apartment community, told through the people who keep it running.
- **Signature scroll effect: a day at the property.** A layered illustrated community (5+ parallax depth layers) assembles as you enter it, then the sun arcs across the sky as you scroll and the light shifts dawn → midday → golden hour. Each hour brings a role on stage: 7:00 porter on the grounds, 9:00 leasing office opens, 11:00 maintenance call, 2:00 make-ready finished, 4:00 new resident gets keys. Real ASAP worker reviews appear along the way. Ends at dusk with the real ASAP team.
- **Secondary effects:** reviews that reveal word by word · team as one big warm group composition of real headshots that gathers on scroll · photos that gently brighten and lift on hover · EN/ES toggle with soft text morph · founder chapter with a slow scroll-zoom into Evelyn's portrait · branch cards with each branch's real photo-or-illustration and hours.
- **Look:** sky gradients (dawn peach → clear blue → amber) with ASAP navy text; soft friendly serif display + clean sans body; illustration plus real team photos.
- **Wins because:** sells ASAP's people and gratitude, which no competitor does well.

### D · Right People, Right Now — bold kinetic
**Idea:** the owner's ambition as a website: huge type, motion, and ASAP's own slogan as the centerpiece.
- **Signature scroll effect: video inside the slogan.** "RIGHT PEOPLE. RIGHT NOW." fills the first screen in giant letters. On scroll each word becomes a window showing a different role at work (AI video: leasing tour, HVAC repair, make-ready, groundskeeping). The letters pull apart, the video fills the screen, then settles into the role menu for both audiences. Static fallback: the slogan in solid type over a still.
- **Secondary effects:** manifesto paragraph that fills as you scroll · slow marquee of roles and skills (pausable) · scroll-zoom through a leasing-office door into the job board · ASAP ⭐ as a section marker that spins on hover · bold full-screen request form with big tap targets · kinetic page-title reveals.
- **Look:** midnight navy, pure white type, one hot coral accent; high contrast, not moody. Heavy condensed display at poster scale + clear sans body.
- **Wins because:** matches how ASAP actually talks (urgent, upbeat) and is the most memorable site in the category while staying readable.

---

## 8. Required tool log (every build)

Each build commits `builds/r2-<slug>/TOOL-LOG.md` with one row per tool: what it was used for, the output file(s), and a one-line note. A build is not done until every **required** row is filled.

| Tool | Required for | Expected use |
|---|---|---|
| **frontend-design** skill | A B C D | Layout, type and component craft for every page |
| **theme-factory** | A B C D | Generate and lock the build's palette + type system (export tokens) |
| **canvas-design** | A B C D | At least one original static asset per build (C: illustrated scene layers; others: OG image, section art or icon set) |
| **Canva** | A B C D | Brand-kit check against the logo, plus social / link-preview images |
| **Video generation** | B D required; A C optional | B: make-ready frame sequence. D: role clips for the slogan. A/C: optional ambient clips |
| **AI image generation** | A B C D | Scene photography / illustration plates (never fake staff or clients) |
| **design-arsenal** (TeslaWarpDrive/design-arsenal) | A B C D | Name the specific resources used (e.g. GSAP ScrollTrigger, Paper Shaders, text effects) |
| Claude **Design System** artifact | A B C D | One per build: tokens, components, usage rules |
| Claude **Design** canvas | A B C D | Homepage mock (desktop + phone) before coding |
| Browser QA | A B C D | Screenshots at 390px and 1440px of every page, reduced-motion on and off |

---

## 9. Definition of done (per build)

- [ ] All pages in the site map exist and share the build's system.
- [ ] Homepage first screen at 390px shows: H1 with "apartment", Find work, Request staff, tap-to-call. Nothing overlaid.
- [ ] Signature effect works forward and backward, on touch and trackpad, and has a reduced-motion fallback.
- [ ] At least 4 secondary effects, each with a reduced-motion fallback.
- [ ] Body ≥ 18px, nothing < 15px, contrast checked (AA everywhere, AAA body).
- [ ] EN/ES toggle on every page; request form with SMS consent; job listings linking to Avionte.
- [ ] Founder chapter uses only the facts in section 4. No age.
- [ ] Logo untouched. No agency credit. No concept banner. `noindex` present.
- [ ] Only facts from facts.md + section 6. No invented numbers, quotes or clients.
- [ ] TOOL-LOG.md complete. Built static output committed. raw.githack link checked in a real browser.
