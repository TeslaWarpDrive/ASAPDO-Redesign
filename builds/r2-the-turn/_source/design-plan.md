# The Turn: design plan (frontend-design pass, locked before coding)

## Tokens
See theme/night-turn.theme.md (theme-factory custom theme "Night Turn") and theme/tokens.json.
Fonts: Funnel Display (display, 700-760, -0.035em) + Funnel Sans (body 19px/1.6). Self-hosted woff2.

## Principles
1. One bold thing: the make-ready film. Everything around it is quiet, big type, generous space.
2. Night chapters alternate with Paper chapters: Hero (Night) > Proof (Paper) > The Turn film (Night) > Statement fill (Paper) > Two doors (Mist) > Jobs (Night) > Founder teaser (Paper) > Worker reviews (Paper) > Branches (Mist) > Employee utility + footer (Night).
3. One accent: ASAP Blue #4054B2 (Blue Light #A9B5FF on Night). No gradients as decoration except the hero shader.
4. Left-aligned editorial layout on a 12-col grid, max 1240px content; display type at 64-120px desktop, 44-56px phone.
5. Copy is plain and specific. Sentence case. No all-caps eyebrows, no arrows appended to buttons.
6. Logo always on a white plate (header pill and footer plate). Never altered.

## Home wireframe (desktop)
```
[white header pill: LOGO | Job seekers  Employers  About  Locations  Employees | EN/ES | Call 972-432-6667]
NIGHT + navy mesh shader
  H1 (88-120px): "Staffing for apartment communities. Only apartments."
  sub (21px)                                        [floating EXAMPLE card: "Placement confirmed"]
  [Find work] [Request staff] [Call 972-432-6667]
PAPER  bento proof grid (cursor spotlight)
  [Since 2010 (wide)] [RealPage Credentialed Vendor] [GL + workers' comp insured]
  [Every candidate personally interviewed (wide)] [BBB accredited A+ since 2014] [TAA HAA AATC AAGD NAA ASA]
NIGHT  THE TURN (pinned full screen, canvas image sequence, ~600vh scroll)
  chapter caption bottom-left on a solid scrim card: role chip + 1 line; progress rail of 6 chapters right
  0 Move-out  1 Paint: Make Ready  2 Repairs: General Maintenance  3 Cleaning: Porter / Groundskeeper
  4 Staging + lights: Make Ready  5 Keys at golden hour: Leasing Agent
PAPER  statement that fills word by word (64px)
MIST   two doors: Job seekers card | Employers card (equal)
NIGHT  jobs: role chips + area chips, role cards ("View role" cursor label) > Avionte
PAPER  founder teaser: Evelyn large photo + LinkedIn quote > About
PAPER  three named worker reviews
MIST   branches: 4 cards with tap-to-call
NIGHT  current employees utility row + footer
```
Phone (390px): header = logo plate + menu + call icon button; hero H1 ~46px, the three buttons stacked full width, all inside first screen; film is full-bleed canvas cropped to centre with caption card under the frame area.

## Secondary effects (each with reduced-motion finished state)
- Paper Shaders MeshGradient hero (static gradient image fallback)
- Bento proof grid with soft cursor spotlight (no spotlight on touch / reduced motion)
- Statement headline that fills word by word on scroll (fully filled under reduced motion)
- Example "Placement confirmed" card floats in, labelled "Example" (static under reduced motion)
- "View role" cursor label over job cards (desktop pointer only)
- Cross-document View Transitions between Job seekers and Employers (instant under reduced motion)
- Apple-style pinned founder chapter on About (stacked, unpinned under reduced motion)
- Magnetic primary buttons on desktop (off for reduced motion)
