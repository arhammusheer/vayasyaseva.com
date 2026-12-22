# Brand Rules -- VSPL

`/brand` publishes the logo files, three logo rules, the type specimens and the core colours (Gold and Neutral); `globals.css` holds every token. Everything else about the visual identity is internal and lives in section 3 of this file. Claims follow `docs/claim-policy.md`; copy and design slop follow `docs/ai-slop-registry.md`.

---

## 1. Position

A labour contractor and manpower supply company for factories, warehouses and facilities. The workers are on our payroll. Registered office in Haridwar; manpower in every market listed under `/locations` (Bengaluru, Delhi NCR, Haridwar, Jalandhar–Kapurthala, Uttarakhand), none of them first or default (owner direction, 17 Oct 2026). A site elsewhere in India is taken on only once we've checked we can recruit, pay and supervise people there. Home page title and H1 since 16 October 2026: "Labour Contractor and Manpower Supply Company" / "Contract labour for factories, warehouses and facilities". Each market's place terms live on its own `/locations/<market>` and `/jobs/<market>` pages.

---

## 2. Voice

| Attribute | Rule |
|-----------|------|
| **Plain** | Say what we do in concrete terms: roles, sites, records. |
| **Factual** | Every claim must be supportable. No invented numbers, timelines or superlatives. |
| **Respectful** | Refer to people as workers, the workforce or the team. Never as "resources" or "headcount" in brand voice. |
| **Steady** | Calm, not excited. No "best", "leading", "No. 1". |

### Indian English (owner, 10 Dec 2026)

The site is read by Indians: HR, payroll and plant staff, and blue-collar workers. Everyday words are the ones they use at work, never Western or American ones. `pnpm lint:slop` lists the common slips under "Western words".

| Not | Write |
|-----|-------|
| take-home | in-hand |
| paycheck, pay stub | salary, salary slip (wage slip for workers) |
| raise | increment, hike |
| résumé | biodata (workers), CV (office staff) |
| vacation, time off, sick days | leave, sick leave |
| day off (the weekly one) | weekly off; comp off for a day given back |
| cafeteria | canteen |
| zip code, cell phone | PIN code, mobile |
| labor, federal | labour, central |
| crew, Request a crew | workers, team or manpower; the button is "Request manpower" |

**Sentences, not only words** (owner, 22 Dec 2026, after screenshots of new pages: "gone on the western slang path again"). Chatty Western lines are out even when each word is fine. Write as a tender, a vendor quotation or an HR circular does, in plain short sentences. `pnpm lint:slop` fails on the listed Western words.

| Not | Write |
|-----|-------|
| Behind on PF? Missed months | PF pending? Pending dues |
| put it right | regularise |
| What the team covers; what gets done | Scope of work |
| on a routine set to your premises | as per your site's cleaning schedule |
| washrooms restocked | washroom cleaning and refilling |
| Do you bring materials? | Do you provide cleaning materials and machines? |
| puts a reliever in | arranges a reliever |
| Want these workers supplied? Request a quote | Need contract labour in Karnataka? Get quotation |
| Who pays; Left out; Paid late | Applicability; Exempted; Late payment |
| within 30 days of your first hire | within 30 days from joining of the first employee |
| ₹200 a month; 12% a year | ₹200 per month; 12% p.a. |
| grounds staff | gardeners, gardening staff |
| tell us and we'll tell you plainly | share the address and we will confirm |

Good models: housekeeping tenders of ICMR and ISEC in Bengaluru (scope of work, personnel deployed, supervisor, reliever, consumables, as per attendance).

"Crew" left the copy on 10 December 2026 (owner): Indian buyers say manpower, workers or labour. Ids, CSS classes and the form's `requestType: "crew"` keep the old word; they are never shown. "Dock" is a brand choice; ask the owner before changing it.

### Search vocabulary

Buyers search for "labour contractor", "labour supplier", "manpower supplier" and "manpower services". Use these terms where a buyer would look for them: titles, headings, service descriptions and FAQs that answer those searches. Don't use them as taglines, and don't use them to describe individual people.

#### Where each search term goes on a location page (27 Oct 2026)

Buyers type every mix of the same few words: Bangalore or Bengaluru, labour or labor, contractor, supplier, supply, manpower, workers. Google usually treats labour and labor, or contractor and contractors, as the same search, so no page needs every combination; it needs each **family** in a visible place that fits. One family per slot, never a list of variants (Google's spam policies; `docs/ai-slop-registry.md` A2.13).

| Slot | What goes there | Bengaluru hub, as built |
|---|---|---|
| Title | "Labour Contractor and Manpower Supplier in" + the spelling people search | Labour Contractor and Manpower Supplier in Bangalore |
| Meta description | Opens with "Labour supplier" or "Manpower supplier", names the city as searched, and "contract workers" or "manpower" | Labour supplier for factories ... in Bangalore: supervised contract workers in Peenya ... |
| H1 | "Labour contractor and manpower supplier in" + the official name | Labour contractor and manpower supplier in Bengaluru. |
| Lede | "contract workers" | Supervised contract workers for factories ... |
| Paragraph | The old or other name once, as a fact | Bengaluru, named Bangalore until 2014, ... |
| First FAQ | "Are you a manpower supplier in" + the searched spelling; the answer says "contract labour" | Are you a manpower supplier in Bangalore? |
| Schema | The place's other names as `alternateName` (`src/markets/schema-org.ts`) | Bangalore |

Estate pages keep "Labour contractor" or "Contract labour" in the H1. Their titles add the city as searched where it fits in 55 characters ("..., Bangalore"), and each description opens with one of "Manpower supplier", "Labour supplier" or "Supervised ... workers", varied across the cluster rather than repeated.

The searched spelling goes in the title and description (what the results page shows and bolds); the official name stays in the H1, body and breadcrumbs. Other spellings by market: Bangalore (Bengaluru), Vizag (Visakhapatnam), Gurgaon (Gurugram), Secunderabad (twin city of Hyderabad), Dehra Dun (Dehradun).

Left out on purpose:

- **"labor"** (US spelling): never in visible copy; the site is Indian English and Google matches it to labour. Search Console shows whether that holds.
- **"near me"**: answered by the Google Business Profile and the searcher's distance, not page text.
- **agency, consultancy, placement**: not on location pages (see below).
- **"thekedar"** and other Indian-language terms: only on reviewed translations (Haridwar's Hindi pages).

Done on the Bengaluru and Hyderabad pages first (27 Oct 2026). The other markets follow once Search Console shows the effect at 28 days (`docs/seo-growth-plan-2026-09.md`, owner and account work, step 4). `pnpm content:check` (C2d) holds every location title to 55 characters, descriptions to 140 to 160, and agency words out of titles and H1s.

#### We are a contractor, not a staffing agency

Vayasya Seva supplies the workforce. Workers are on our rolls: we pay wages, deposit EPF and ESIC, supervise the workers on site and replace absentees. A staffing agency or placement consultancy finds candidates for the client to hire and steps away. Buyers use the agency words too; answer them in body text and FAQs with the difference, and say plainly which one we are. We never describe ourselves as an agency. (Owner's direction, 16 October 2026.)

| Term | Where it may appear |
|---|---|
| labour contractor, contract labour, manpower supply, manpower supplier, manpower company, manpower contractor, labour supplier, manpower outsourcing | Titles, H1s, headings, body, FAQs |
| manpower agency, manpower consultancy, staffing agency, staffing company, placement agency, job consultancy | Body text and FAQs only, always next to the difference ("we supply and manage the workers ourselves"). Never in a title, an H1 or a tagline, and never to describe Vayasya Seva as one. |

Say it the same way each time: **"We're a manpower contractor, not a placement agency: the workers are on our payroll, and we manage attendance, wages, EPF and ESIC."**

Since 16 October 2026 the contractor point has one home: the home page, as benefit 3 ("Our payroll, our paperwork.") and the agency FAQ below. The agency FAQ appears on the home page only (`src/content/agency-faq.ts`); service landings, the location pages, `/services` and `/compliance` carry no agency FAQ and no payroll paragraph. Other pages get at most one line that mentions the payroll, where the page needs it (the `/services` engagement steps), and never repeat the agency answer. The agency FAQ:

> **Are you a manpower agency or a staffing company?**
> We’re a manpower contractor. An agency sends you candidates to hire. We supply the workers, keep them on our payroll, supervise them on site, replace absentees and handle wages, EPF and ESIC. You get a working team and one invoice.

"Compliance consultancy" and "compliance consultants" name the compliance help service and the Vayasya Network (CAs, labour lawyers, compliance consultants); they never describe the manpower business. (Owner direction, 16 October 2026.) One page carries "consultants" in its title and H1, because it is about that service: `/compliance/pf-esi-consultants-bengaluru` (owner, 22 December 2026).

Job-seeker pages may use "job consultancy" and "placement" in the same way: say we hire people onto our own rolls and place them at client sites, and that there is no fee.

| Do | Don't |
|----|-------|
| "Contract labour and manpower for factories in SIDCUL and across Haridwar." | "We provide the best manpower solutions instantly." |
| "Applicable EPF and ESIC records are available for your review." | "We guarantee seamless compliance." |
| "Based in Haridwar, supporting SIDCUL industry." | "India's leading workforce company." |

### Place names: SIDCUL is in Haridwar

SIDCUL Haridwar is the State's Integrated Industrial Estate, inside Haridwar city (Ranipur / BHEL area). SIDCUL, now SIIDCUL, is also the state corporation that runs seven estates across Uttarakhand, so "SIDCUL" alone is ambiguous. Never write the two as separate places ("Haridwar and SIDCUL", "Haridwar–SIDCUL").

| Use | English (en-IN) | हिंदी (hi-IN) | Hindi (hi-Latn-IN) |
|---|---|---|---|
| Short label: titles, headings, footer, breadcrumbs | SIDCUL Haridwar | सिडकुल हरिद्वार | SIDCUL Haridwar |
| Coverage in running text | in SIDCUL and across Haridwar | सिडकुल और पूरे हरिद्वार में | SIDCUL aur poore Haridwar mein |
| First mention on the local page | SIDCUL Haridwar, the State's Integrated Industrial Estate in the Ranipur and BHEL area | सिडकुल हरिद्वार, रानीपुर और BHEL क्षेत्र का एकीकृत औद्योगिक क्षेत्र | same as English |

Both words are search terms in their own right: keep "SIDCUL" and "Haridwar" together in titles. Haridwar's page is `/locations/haridwar` like every market's (17 Oct 2026; `/haridwar-sidcul` 308s to it in each language); its title and H1 keep both words. Schema models SIDCUL Haridwar as a `Place` with `containedInPlace` Haridwar.

---

## 3. Visual rules not covered by `/brand`

- Gold is the only accent; keep it under 20% of the visible surface. Use Gold 700 for text on light backgrounds.
- Controls follow the Vayasya product kit (owner, 22 Dec 2026). The corner is a quarter of the height: `--corner-s` 8px (up to 38px high), `--corner-m` 10px (40 to 46), `--corner-l` 12px (48 to 54), `--corner-xl` 14px (56 and up). Fields take the same corner as a button of their height. Never pills.
- Gold buttons are medium weight and flat, with a light top edge. A hover changes the colour; a press gives a little (98.5%). Nothing lifts.
- A field in use has a Gold 600 edge and a soft gold halo.
- Quiet sections sit on the warm canvas (`--canvas`), never a cool grey. Lines are ink at low strength (`--border`, `--line-strong` on fields); neutral parts of a figure use `--fill-light` and `--fill-mid`.
- Three speeds of movement: `--motion-fast` 120ms (hover, press), `--motion-base` 160ms (a change in place), `--motion-slow` 220ms (something arriving), all on `--motion-ease`.
- No drawn sample documents on the site (owner, 22 Dec 2026).
- Prefer photography of real industrial sites. No stock handshakes.
- Icons come from lucide-react. The only exceptions are third-party marks (such as LinkedIn), drawn inline.

The rest of this section moved off `/brand` on 16 October 2026 (the page keeps downloads, three logo rules, specimens and the Gold and Neutral ramps). The values mirror the tokens in `globals.css`.

### Logo rules beyond the three on `/brand`

- Over imagery, place the mark on a calm solid plate first.
- If it is too small to read clearly, use a larger placement rather than forcing it smaller.
- A product name sits beside the mark in Anek at weight 500, in one weight. Use the supplied lockup file.
- Setu has no colour of its own: in a lockup the name takes the text colour of its surface.
- Below 64 px, use the heavier cuts of the same drawing: `public/brand/logos/vspl-medium.svg` for 32–48 px and `vspl-small.svg` for 16–24 px. Favicons, extension icons and email marks use them.
- The master is the refined mark (cleanup_8, live 25 Nov 2026). Its history and the scripts that rebuild it and its cuts are in `docs/brand/logo-candidates/`. Never redraw it.
- Copies live outside this repo too, so update them together:
  - ID, Setu and Matra in `vayasyaseva/platform` (`staging`), plus the legacy app's favicon on `main`;
  - the browser extension (`vayasyaseva/harness`);
  - the CDN: `cdn.vayasyaseva.com/logo/vspl.svg` (BIMI, SVG Tiny-PS on a white square) and `logo/logo.png` (Cloudflare Access sign-in);
  - the Word letterhead templates.

### Type rules

- Anek carries headings and high-emphasis lines only; it is not a reading face.
- Hind carries everything people read: paragraphs, labels, interface copy.
- JetBrains Mono is for values that need alignment or character distinction: IDs, tables, figures.
- Sentence case by default. No new fonts or local fallbacks to fix a surface quickly.
- Every script has its own cut of the two families; a new script takes the matching Anek and Hind cuts, never another family:

| Script | Display (Anek) | Body (Hind) | Pages |
|---|---|---|---|
| Latin | Anek Latin | Hind | Every page |
| Devanagari | Anek Devanagari (Hind SemiBold on web headings, to keep a first Hindi visit light) | Hind | हिंदी pages |
| Gurmukhi | Anek Gurmukhi | Hind Jalandhar | ਪੰਜਾਬੀ pages |
| Kannada | Anek Kannada | Hind Mysuru | ಕನ್ನಡ pages |
| Telugu | Anek Telugu | Hind Guntur | తెలుగు pages (added 24 Nov 2026) |

Indic scripts take no letter-spacing and a 1.3 heading line-height (`globals.css`). Web files are script-only subsets with a `unicode-range` (`scripts/build-web-fonts.py`), so a page downloads only the scripts it shows.

| Level | Family | Weight | Size / line | Use |
|---|---|---|---|---|
| Display | Anek Latin | 500 | 40 / 48 | Page titles, hero statements |
| Heading | Anek Latin | 500 | 30 / 38 | Section headings |
| Body | Hind | 400 | 18 / 30 | Reading copy, interface text |
| Data | JetBrains Mono | 500 | 14 / 22 | Tables, identifiers, aligned values |

### Extended palette

For chart series, document templates and theme options in Setu. They never identify a product line, and the website does not use them as accents.

| Step | Saffron | Indigo | Forest | Slate |
|---|---|---|---|---|
| 50 | #FFF6ED | #F4F7FD | #F1FAF6 | #F7F8FA |
| 100 | #FFE9D3 | #E7EDF8 | #DBF2E8 | #EDEFF3 |
| 200 | #FDCFA8 | #CEDAF0 | #B9E4D1 | #D8DCE4 |
| 300 | #F9B379 | #A8BDE4 | #8CCFB1 | #B8BFCC |
| 400 | #F38E46 | #7D98D5 | #5FB58F | #919BAB |
| 500 | #E06C24 | #5B77C4 | #3D966F | #6F7A8D |
| 600 | #BA511A | #445FA8 | #2E7A58 | #556073 |
| 700 | #8F3F17 | #374B85 | #256146 | #434C5D |
| 800 | #6E3215 | #2D3E6C | #204D38 | #353C4A |
| 900 | #552811 | #273558 | #1B402F | #2A303C |
| 950 | #301306 | #151D33 | #0F261C | #171B22 |

### State colours

Semantic status only, never decorative: Success #1F7A4D, Info #215EA6, Warning #A45E0C, Danger #B42318, Pending #556073, Locked #4A4458 (frozen or final; waiting on nobody).

### Dark surfaces

The brand has no separate dark palette: dark mode is the Neutral and Gold ramps turned over. Text pairings clear 4.5:1 on their surface; gold text uses 300, never 500. Setu's dark theme is built from exactly these.

| Role | Token | Hex | Contrast |
|---|---|---|---|
| Canvas | Neutral 950 | #020617 | |
| Surface | Neutral 900 | #0F172A | |
| Muted and rules | Neutral 800 | #1E293B | |
| Text | Neutral 50 | #F8FAFC | 19.3:1 on canvas |
| Secondary text | Neutral 300 | #CBD5E1 | 12.0:1 on surface |
| Placeholder | Neutral 400 | #94A3B8 | 7.0:1 on surface |
| Brand text | Gold 300 | #F4CD6D | 11.7:1 on surface |
| Focus | Gold 400 | #EBB74A | 11.0:1 on canvas |

---

## 4. Client logos

Client logos (ITC Limited, Wipro, Unilever) need documented usage approval. See `docs/content-approval-workflow.md`.
