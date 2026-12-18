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
| Video generation | No new generations | `assets/film/*` (webp frame sequences) | The day film uses the shared AI B-roll from `r2-assets/footage/` (made earlier by another builder); see update 5. ElevenLabs video was not called (schema bug and the credit rule). |
| design-arsenal resources | GSAP 3.12.5 + ScrollTrigger (vendored); Fontshare (Gambetta); Google Fonts (Figtree); Motion Primitives text-effect idea for the word-by-word review reveal (now faster and quieter); 60fps.design for motion pacing | `assets/js/gsap.min.js`, `assets/js/ScrollTrigger.min.js`, `assets/fonts/*` | Fonts self-hosted woff2. |
| Claude Design System artifact (round 3) | Quiet Daylight tokens, type, badges, plates, buttons, usage rules | https://claude.ai/artifact/RJsHVTSkhA8gax6JNirUKR | Design canvas type. |
| Claude Design canvas artifact (round 3) | Homepage mock, desktop 1440 and phone 390 artboards | https://claude.ai/artifact/Vncn9zdVsoVpPf8PJmzW5u | Uses the round 3 design system. |
| Built-in browser QA | Local QA at 1440x900 and 390x844: the day forward and back (dawn, 7:00, 9:00, 11:00, 2:00, 4:00, dusk), trust row, reviews, team gather, all 10 pages, reduced motion (matchMedia forced in a temporary copy, since deleted), EN/ES toggle, request form confirmation | `_qa/*` (58 shots) | Fixed during QA: hero text could stay hidden when animation frames were paused (hero text is now never hidden), the hero photo pushed the H1 below the fold in reduced motion (photo now last), six-across badges were cramped (now three columns, two on phones), a faint sun dial, an untranslated screen-reader note on the BBB badge. |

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

## Update 5: the day film (centerpiece)

The pinned day story is now a photoreal "day film", scrubbed by scroll in both directions:

- **Timelapse base:** one property, the illustrative aerial, carries the whole day. It is colour-graded by hour (dawn rose, clear midday, golden afternoon, violet dusk), lit by a sun-angle light sweep, and drifts slowly like a timelapse camera. The beat photos no longer swap in, so it reads as one place from sunup to sundown.
- **Footage windows:** at each hour a soft-edged (feathered iris) window opens over the property and scrubs through real footage frames: 7:00 grounds (Porter / Groundskeeper), 11:00 HVAC (General Maintenance), 2:00 make-ready (Make Ready), 4:00 the leasing tour (Leasing Agent). 9:00 opens the leasing-office still (Receptionist). Each window carries an opaque caption chip, "Illustrative footage" plus the ASAP role, wiped in like the text plates. The windows sit under the same hour grade as the property.
- **Footage source:** shared AI B-roll in `r2-assets/footage/` (illustrative, never ASAP staff or clients). Each clip was checked frame by frame for lettering:
  - `hvac.mp4` shows garbled lettering on the drill, so only frames 105 to 120 are used (the panel swinging open after the drill has left the shot). No drill frames and no blur anywhere.
  - Grounds, make-ready and leasing have no readable lettering. The kitchen appliances in the leasing clip carry no visible brand marks.
- **Frames:** ffmpeg extracted the frames, and Python/PIL encoded them as webp sequences in `assets/film/<clip>/d/` (640x360) and `assets/film/<clip>/m/` (384x216, used on phones). That is 31 frames each for grounds, make-ready and leasing, and 16 for HVAC: about 1.0 MB on desktop and 0.47 MB on phones in total. The canvas cross-blends neighbouring frames so the scrub stays smooth.
- **Loading:** nothing of the film loads until the visitor starts scrolling the day, and each clip loads only as its hour approaches. The hero aerial is a responsive webp (480/640/803) preloaded at high priority, all scripts are deferred, and below-the-fold marks and the founder portrait lazy-load.
- **Reduced motion:** the day becomes a readable stack. Each hour shows a still from its footage, captioned "Illustrative footage" and the role, and the stills only load in that mode.
- **Lighthouse (homepage):** run locally through a gzip static server like raw.githack.
  - Mobile: performance 92 (FCP 1.4 s, LCP 3.3 s, TBT 0 ms, CLS 0), accessibility 100 after the fixes below, best practices 100.
  - Desktop: performance 100.
  - SEO scores low only because every page is noindex, which the brief requires.
  - Fixed along the way: the team section lead was navy on dusk, the language button's accessible name now includes its visible text, and the unrevealed words in the reviews stay at 3:1 or better.
- **QA added:** `_qa/home-1440-0700-porter.jpg`, `home-1440-1100-maintenance.jpg`, `home-1440-1400-make-ready.jpg`, `home-1440-1600-leasing-tour.jpg`, `home-390-0700-film.jpg`, `home-390-1100-film.jpg`, `home-390-1600-film.jpg`, `home-1440-reduced-motion-film-stills.jpg`.
- **Video generation:** still none. The footage is the shared B-roll; no new generations were started.

## Update 6: all seven association logos, one compact centred row

- Added the official National Apartment Association member logo (colour web file, `assoc-naa-member-logo.png`, from NAA's member logo usage page, naahq.org/member-logo-usage). Following NAA's rules, it is used only in colour, never altered, always at least 100px wide (enforced in CSS, 104px on phones), and only on a white plate, never on a dark background.
- Added the Fort Worth Apartment Association logo (`assoc-fwaa-logo.png`, from livefw.org). It is shown in full colour exactly as supplied, with no change to its shape and no crop.
- NAA is no longer text-only. All seven memberships now show as logos: TAA, AAGD, HAA, ASA, AATC, FWAA and NAA.
- Layout fix: the "Member associations" block under the credentials showcase and in the footer is now ONE compact, centred row of white plates. All plates are the same height (76px in the showcase, 64px in the footer, 56px on phones). It sits on one line at desktop width and wraps 4 + 3, centred, at 390px, instead of stacking two-wide down the left.
- Homepage height (scrollHeight): 1440 wide, 14,220 to 14,232px (now two more logos in the same single row); 390 wide, 20,743 to 20,605px (credentials section 1,601 to 1,477px).
- QA: `_qa/46` to `_qa/49` (showcase and footer, at 1440 and 390).
- As with every mark here: confirm usage with ASAP and each association before launch.

## Update 7: Registered Federal Contractor, trademark, "not apartments-only" and Industries (one commit)

- **Final credential marks (gold):** the "Registered Federal Contractor" seal and the registered-trademark shield come from `r2-assets/marks` (original vector art, no government insignia). This template uses the gold versions because they suit the golden-hour palette. Both are used as supplied, via `<img>`, with no recolour or crop. Sizes:
  - Seal: 72px in rows; 140px in the credentials showcase and the Government section.
  - Shield: 120px tall everywhere, so its lettering reads.
  - A light sheen plays on hover only, and is off under reduced motion.
- **Federal Contractor badge** (replaces the SAM.gov badge in the trust row, credentials showcase, footer, About and the Government section). It links to https://sam.gov/entity-information (opens in a new tab, with screen-reader text). Lines:
  - "Registered Federal Contractor"
  - "Certified Woman-Owned Business · SAM.gov UEI JMNYVB2WKJH7"
  - Muted: "CAGE 6LMN3 · NAICS 561320 · Cert. No. WBENC #——". The certificate number is a visibly unfilled slot with an HTML comment; Evelyn's number goes there and is never invented.
  - Never "WOSB", "Small Business" or "SB".
  - Full Spanish.
- **Trademark badge:** "Registered Trademark", "ASAP PERSONNEL® · U.S. Reg. No. 8,164,721", linked to USPTO TSDR serial 99065897 (registered Mar 10, 2026). The footer's separate trademark sentence was absorbed into it.
- **Government section facts:**
  - Legal name ASAP PERSONNEL, INC.
  - UEI and CAGE
  - NAICS 561320 Temporary Help Services
  - Registered since 2011; active through September 2027
  - Link to SAM.gov entity information
- **Government roles** (UPDATE 9b), everywhere: manufacturing, call center, administrative, sales, warehouse, payrolling. Engineering, quality control and automotive are removed in EN and ES.
- **Not apartments-only** (UPDATE 8): every exclusivity claim is removed in EN and ES (meta, OG, hero sublines, About, founder heading, Job seekers). Apartments stay the lead specialty.
- **Industries** (UPDATE 9):
  - New "Industries we staff" section on Home, after the apartment story.
  - New `industries/index.html`, linked from the main nav, the footer and the home section. There is no separate site-map file in this build.
  - Seven industries in order: Multifamily first, then Manufacturing, Call centers, Administrative, Sales, Warehouse and Payrolling services. Each has one plain factual line, type and icons only, no new imagery.
  - Titles, meta descriptions and OG text were rewritten, with Spanish versions swapped in by the EN/ES toggle (`data-es-content`).
- **Rebalanced so the bigger marks do not add length:**
  - Desktop: the badge grid is two rows, with the shield spanning both rows and the seal spanning two columns.
  - Phones: badges are compact full-width rows, with RealPage and ASA paired; footer link columns sit side by side.
  - Desktop nav is slightly tighter, with the header phone as an icon button above 1360px, so eight items fit in EN and ES.
- **QA:** `_qa/50` to `_qa/59`.

## Badges and official seal files

Superseded in part by update 4 above: BBB, WBENC Women Owned, RealPage, ASA and the association logos now use their official files (supplied in `r2-assets/badges/`, nothing pulled from the web by this build). SAM.gov and the trademark stay as this build's own badges. Each badge and credential plate has an HTML comment (`MARK ...`) naming its source and the launch check.

Before going live, the official seal files must come from ASAP's own member logins: the BBB Dynamic Seal (from ASAP's BBB business login; BBB treats copied seals as fraudulent), the American Staffing Association member logo (members-only download), and the woman-owned certifier's mark once the certifying body is confirmed. RealPage publishes no credentialed-vendor badge, so that one stays as text.

## Placeholders, visibly marked on the page

- WBENC certificate number in the Registered Federal Contractor block ("Cert. No. WBENC #——", dashed slot plus an HTML comment). It awaits Evelyn's number.

- Online booking link (Employers, Contact)
- Atlanta recruiter name and direct line (Locations)
- Privacy policy body text (Privacy)
- Blog posts other than "Starting a New Career in the Apartment Industry"
- Photos for Isabel Rivera and Clarissa Espinoza (initials tiles marked "photo coming")

## Round 4: multi-industry

Build: `cd _source && node build/site.mjs` (writes all 11 pages). OG image: `python3 _source/canvas-design/og.py`.

- **Positioning:** ASAP now reads as a staffing company for manufacturing, warehouse and distribution, call centers, administrative and office, sales and apartment communities (multifamily), plus payrolling services, in EN and ES on every page. All "lead specialty", "apartments first", "people who know apartments" and "built around apartments" lines are gone.
- **The day, reconceived (data-driven):** the hours now live in `DAY` in `_source/build/content.mjs`. The order is: 6:00 AM warehouse doors open, 7:00 production line, 8:00 call center, 9:00 front desk and office, 11:00 sales calls, 2:00 PM apartment make-ready and maintenance, 4:00 PM leasing tour, and 6:30 PM payroll handled. Sundown at 7:30 PM closes the day.
  - `assets/js/day.js` reads `data-at` and `data-h` from the beats, so the clock, the timing of each plate and window, and the scroll length (5.6 screen heights on desktop, 6.2 on phones) all follow the data.
  - Scrolling works in both directions.
- **Background:** the frame now shows a neutral sky. It follows the hour's colours, and the sun rides a dotted arc over a row of industry line icons. The apartment aerial and the "Illustrative scene" label fade in only around the apartment hours (`data-scene="apartment"`, at 0.60 to 0.70). The aerial loads lazily and is no longer preloaded.
- **Windows:** the two apartment hours keep the existing footage (`makeready`, `leasing`) with its "Illustrative footage" caption.
  - Every other hour opens a typographic window in the warm daylight style: line icon, hour, industry and roles. These have no imagery and no caption.
  - Under reduced motion, the same cards appear as stills in the readable stack.
- **Footage slots:** to add footage to an hour, add webp frames to `assets/film/<clip>/d/NN.webp` (640x360) and `assets/film/<clip>/m/NN.webp` (384x216). Number the frames from `00` with two digits, using the same count in both folders. Then add `clip: '<clip>', n: <count>` to that hour in `DAY` and rebuild.
  - Reserved names: `warehouse` (6:00), `production` (7:00), `callcenter` (8:00), `office` (9:00), `sales` (11:00), `payroll` (6:30 PM).
  - The `hvac` and `grounds` sequences stay on disk, unused.
- **Hero:** "Staffing for every shift, sunup to sundown." with a multi-industry lead. There is no apartment photo in the hero, either in motion or in reduced motion.
- **Inner pages:** the apartment photo strips on Job seekers, Employers, About and Locations are replaced by a typographic industry panel (or by no panel).
- **Roles and forms:** the 12 roles from the brief's table, filtered by industry on Home and Job seekers.
  - The request form now has an Industry select, a payrolling checkbox ("I already have the person, I need payrolling"), roles grouped by industry, nine skills, and "Company name" and "Work site address".
  - On the contact form, "Hiring for a property" is now "An employer".
- **Copy changes:**
  - Industries: six equal tiles (apartments fifth) and Payrolling as a separate full-width "Service" tile.
  - Employers: "Why employers call ASAP" and "Four ways to work with ASAP", with payrolling added.
  - Founder block: "Evelyn Touchette founded ASAP in 2010, and grew it across industries." The LinkedIn quote is removed.
  - Footer: "Staffing for every shift since 2010."
  - Trust row and the credentials sun: neutral wording.
  - Blog: "Staffing and career notes." The real apartment posts are unchanged.
- **SEO:** new titles and descriptions per the brief (EN and ES). Twitter card tags, og:type, og:site_name, og:image size and alt text, a keywords meta, and EmploymentAgency JSON-LD on every page (knowsAbout and makesOffer list all six industries plus payrolling; areaServed; branches), plus BlogPosting JSON-LD on the article.
- **OG image:** regenerated by `_source/canvas-design/og.py` with a typographic industries panel instead of the aerial photo.
- **QA (Playwright, 1440x900 and 390x844, all 11 pages):**
  - No console errors. The only network failures are the hotlinked BBB seal, which cannot be reached from this sandbox and falls back to the local copy.
  - No horizontal overflow. One existing 12px overflow on Employers in ES at 390 (the government heading) was fixed.
  - The EN/ES toggle swaps the title, H1 and lang on every page.
  - Reduced motion shows all 10 plates as a readable stack.
  - The day was scrubbed forward and back, and the clock, plates and aerial matched at every hour.
  - Shots: `_qa/r4-*.jpg`.
- **Remaining apartment mentions (text audit):** every one falls in one of these places:
  - the apartment hours and the apartment industry tile, roles, job filter and form group;
  - industry lists where apartments appear as one of six peers (meta, hero, leads, founder history);
  - Yoseph's verbatim review ("properties");
  - association names;
  - the real blog post titles and the one live article;
  - the apartment training-classes card on Job seekers.

### Round 4: stock footage in the day film

- **Hours now on footage** (Pexels License, free for commercial use; re-encoded 1280x720/25 fps pack in `/home/user/footage`):

  | hour | clip folder | source | span used | d / m weight |
  |---|---|---|---|---|
  | 6:00 AM warehouse | `warehouse` | https://www.pexels.com/video/5100054/ (associate with tablet walking a pick aisle) | 0.4–13.6 s | 321 KB / 175 KB |
  | 7:00 AM production | `production` | https://www.pexels.com/video/7480064/ (operator at a CNC router, bright shop) | 0.3–14.7 s | 316 KB / 158 KB |
  | 8:00 AM call center | `callcenter` | https://www.pexels.com/video/8201423/ (two agents with headsets) | 0.2–5.6 s | 275 KB / 156 KB |
  | 9:00 AM front desk | `office` | https://www.pexels.com/video/8691678/ (desk: typing, picking up the desk phone) | 0.3–7.3 s | 313 KB / 156 KB |
  | 11:00 AM sales | `sales` | https://www.pexels.com/video/7691547/ (client meeting, hand offered at the end) | 7.5–14.95 s | 333 KB / 189 KB |

  - Rejected: warehouse-6079421 (TOYOTA logo on the forklift, readable), sales-6285666 (Apple logo on the laptop), manufacturing-4941455 (dark, machine lettering), office-8691678 after 7.5 s (a notebook reads "Call Centre Scripts"), office-8465132 (reads as a meeting, not a front desk).
  - 6:30 PM payroll stays typographic: none of the clips shows payroll honestly.
  - 31 frames per clip, evenly spaced over the span; ffmpeg extract → PIL: hour grade baked in (6 AM warmest/softest: warmth .075, sat .86, contrast .90, lifted blacks; easing to near neutral by 11 AM), Lanczos resize to 640x360 / 384x216, Gaussian 0.6 / 0.35 px to tame stock-footage detail, WebP method 6 with quality stepped down (60 → 33) to about 10.5 KB (d) and 5.2 KB (m) per frame. Each clip weighs in line with the existing ones (grounds was 389 / 158 KB). Every frame was checked on contact sheets for logos, garbled text and awkward faces.
- **Code:**
  - `DAY` hours get `clip`, `n: 31` and `stock: true`; sales and production also get `fx` (the horizontal focus of the cover crop in narrow phone windows, read by `day.js`).
  - Fix: footage windows used to sit inside `.photos`, whose opacity only rises around the apartment hours, so adding `clip` alone would not have shown footage at the other hours. Stock windows (`.film.film-stock`) now render above the grade overlays, beside the typographic cards, with a fully feathered iris on desktop. The apartment clips stay inside `.photos` with the live grade.
  - Copy now matches the footage: 9:00 "A receptionist picks up the first call and greets the first visitor…", and 11:00 adds "and the client meetings" (EN and ES).
- **Captions and credit:**
  - Stock hours: "Stock footage" / "Video de archivo" plus the role. Apartment hours keep "Illustrative footage".
  - A section note under the day: "Footage in the day story is stock footage and illustrative scenes. The people shown are not ASAP staff or clients." (EN and ES).
  - Home footer legal line: "Stock footage: Pexels" / "Video de archivo: Pexels", linked to pexels.com.
- **Removed:** `assets/film/hvac` and `assets/film/grounds` (nothing referenced them).
- **Loading:**
  - No film is requested on first load, at either viewport.
  - Each clip loads as its hour approaches: d/ on desktop, m/ on phones.
  - Reduced motion loads only the seven middle stills (`d/15.webp`).
- **QA (Playwright, 1440x900 and 390x844):**
  - The day was scrubbed forward and back over all eight hours. At every hour the clock, the plate, the window and the caption match.
  - ES toggle checked on the captions, the note and the credit.
  - The reduced motion stack shows seven footage stills with captions, plus the payroll card.
  - No overflow.
  - The only console errors are the BBB seal hotlinks (blocked in the sandbox; they fall back to the local copies).
  - Shots: `_qa/r4-day-{1440,390}-{0600,0700,0800,0900,1100,1400,1600,1830}.jpg`, `-0800-back`, `-0900-es`, `-note`, `-footer-credit`, `-reduced-motion-stack`.

## 6 Dec 2026
- WBENC certificate number removed everywhere (the "Cert. No. WBENC #——" slot). No public source lists it; add it back only from Evelyn's certificate. The Certified Woman-Owned line stays.
- Credentials arc: the four logo plates share one size and logo box; federal seal on top, BBB | Woman-Owned and RealPage | ASA mirrored (cred.js lays them out by pair, not angle). Phones and tablets: seal first, then two equal pairs.
- Federal Contractor badge now links to the public DLA CAGE record (https://cage.dla.mil/Search/Details?id=2098088: CAGE 6LMN3, UEI JMNYVB2WKJH7, Active, SAM expiration 09/23/2027). SAM.gov needs a login; visitors only click "I Agree" on the DLA banner, then land on the record.
- Fed badge (Bradley, 6 Dec, final): no link and no verify note; UEI, CAGE and NAICS shown as plain text. CAGE/SAM links removed everywhere.

## Round 5 (8 Dec 2026): AI & Automation Consulting
A separate second niche beside staffing (Bradley chose the name and headline "Less busywork. More business."). Homepage section `#ai` in this build's own design language, an "AI consulting" nav link, a footer link, an "AI and automation consulting" choice on the Contact form, and a schema.org Offer. Copy lives in `_source/build/ai-copy.json` (EN + ES). By design it lists no specific deliverables (no custom software, model building or IT support) and always carries the honesty line: "If it's outside our lane, we'll tell you upfront and point you to someone who can." The inquiry form is front-end only, like every form in the preview. The header nav steps down to the menu button earlier to make room for the extra link.

## Round 6 (18 Dec 2026): header fit guard + staffing lingo
- Header fit guard (`hdr-fit.js`, loaded on every page from the build source): measures the header and steps down only when items don't fit, at any width, zoom or language. Step 1 shrinks the phone number to an icon; step 2 folds the nav into the Menu button. Re-runs on resize, font load and the EN/ES toggle. CSS for both steps is at the end of the site stylesheet (`html.hdr-fit-1`, `html.hdr-fit-2`).
- Staffing-industry vocabulary (Bradley asked the site to speak the industry's language): pre-screened talent, W-2 employees / fully insured, flexible staffing, temporary staffing, temp-to-hire, buyout (convert a temp to your payroll), payrolling & employer of record, job order / headcount, scale up for peak season / backfill / special projects, light industrial, logistics, customer service, clerical. EN + ES. No invented numbers (no fill rates, no speed promises).
