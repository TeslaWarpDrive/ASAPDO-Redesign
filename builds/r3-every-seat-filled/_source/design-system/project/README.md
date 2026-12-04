# Every Seat Filled

The design system for ASAP Personnel's concept A, revised for round 3. One picture carries the brand: an apartment community's on-site team drawn as a chart of eight seats, and ASAP filling them. Everything else stays quiet, white and exact so that picture reads first.

## Voice
- Plain, confident, specific. "Request staff", "Find work", "Call 972-432-6667". Sentence case everywhere; no all-caps labels.
- Facts only from the approved list: since 2010, Certified Woman-Owned Business (for over 10 years), BBB Accredited Business with an A+ rating, Registered on SAM.gov for government contracts, RealPage Credentialed Vendor, American Staffing Association member, ASAP Personnel® registered trademark, general liability and workers' comp insured, every candidate personally interviewed. No invented numbers, ratings or promises.
- Every line exists in English and Spanish. Proper nouns, addresses and phone numbers never change.

## Colour
- **paper** is the ground; **mist** marks an alternate section. Never cream.
- **navy** is the ink (ASAP's own logo navy). **slate** for secondary text.
- **blue** is the only action colour: buttons, links, focus, a seat the visitor tapped.
- **green** only ever means *filled*: a seat with a person in it, an office that is open now. If it is green, it is done.
- **hairline** for rules; **seat-dash** draws an empty seat.

## Type
- **Schibsted Grotesk** (display, 700-800, tight tracking) for headings and seat role names.
- **Fira Sans** (body, 19px/1.55) for everything people read. Floor: 18px body, 15px anything.

## Shape and depth
- Radius: radius-s chips and inputs, radius-m buttons/seats/cards, radius-l photo frames.
- One shadow, **lift**, navy-tinted, for things that just arrived (a filled seat) or that you are pointing at (branch card hover).
- Lines are hairlines; an empty seat is a 2px dashed seat-dash outline.

## Components
- **Button**: primary (blue), secondary (navy outline), call (green dot + number). 48px min height. Magnetic on fine pointers only.
- **Seat**: empty (dashed), filled (white card, green check, skill chips), selected (blue ring, "Requested"). A real `<button aria-pressed>`.
- **Chip**: skill chips (HVAC, EPA, CPO, Bilingual, Tax Credits) and role filters.
- **BranchCard**: branch name, address, tap-to-call, live open/closed status computed from Mon-Fri 8-5 local time.

## Motion
- One signature moment: the pinned chart. Each scroll step fills one seat, sliding the card in from the nearest ASAP branch marker. Reversible.
- Secondary: proof-band hairlines draw with a faint shader shimmer, FLIP re-sort of jobs, EN/ES crossfade, condensing header, magnetic buttons.
- prefers-reduced-motion: every effect shows its finished state; the chart renders fully staffed, unpinned.

## Imagery
- Daylight AI photography of Texas apartment communities and workers at work, never presented as ASAP staff or clients. No readable signage.
- Real ASAP headshots for the team. Missing photos get an initials tile, marked as a placeholder.
- The ASAP logo PNG is used exactly as supplied, on white.

## Round 3: more homepage moments, same calm
Bradley wanted more of the seat-fill "wow" without losing the calm. Three more scroll moments, each explaining one real thing, each distinct in kind of motion:
- **Journey** (travel): a request ticket rides a hairline track through four stations: call or form, personal interview, match, on site. Rows on the ticket tick green as it passes each station. Pins on desktop; on phones it plays as you scroll through.
- **Seal** (convergence): four credentials spin in on a ring and lock into one seal around a white "Since 2010" core, on the one navy section of the page. The legend beside it gets a green dot as each lands.
- **Coverage** (reveal): Texas and Georgia (inset) draw in as dot maps, then each branch's service area blooms in blue in turn: Dallas, Mid-Cities, Houston with The Woodlands, Atlanta.
- All three are scrubbed (forwards and backwards), pin only when they fit the screen, mount only as they approach (no layout shift at load), and are authored in their finished state for reduced motion and no-JS.

### New components
- **TrustBadge**: a 48px monogram disc (double ring, navy on white) plus the organization's name in text. Six of them: BBB Accredited Business A+ (links to the BBB profile), Certified Woman-Owned Business, SAM.gov Registered, RealPage Credentialed Vendor, American Staffing Association member, ASAP Personnel® registered trademark. Never imitate an official seal; an HTML comment marks where ASAP's official seal file swaps in before go-live.
- **TrustRow**: the six badges in a 3x2 grid under the hero, in the footer (on navy) and on Employers. Hairlines draw in, a faint shimmer sits behind.
- **JourneyTicket**, **CredentialSeal**, **CoverageMap**: the three moments above.

### Colour use, added
- Navy as a ground appears once on the homepage, for the seal. Text on it is white or #dbe3f0; the seal's "landed" signal is a soft green (#7fd8aa).
- On the map, slate-gray dots are land and blue dots are areas served. Blue still never means anything decorative.
