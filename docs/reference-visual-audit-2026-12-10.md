# Reference pages: visual audit, 10 Dec 2026

Every resource page (82 URLs: /resources, the five state-by-state hubs and their state pages, EPF, ESIC, Bonus, Gratuity, the labour codes guide, How we check, VDA, plus three Shops and Establishments pages still in review) captured from a local production build as a scroll journey, one screen at a time, at 1280×800 and 390×844. Six reviewers each read one topic against the brand rules and docs/ai-slop-registry.md. The worst findings were checked against the captures by hand. No console errors, broken images or failed pages.

## Shared causes (fixing these clears most of the list)

1. **`.wage-table td { font-family: mono; white-space: nowrap }` (globals.css ~4120).** Every table cell is one unbroken JetBrains Mono line, sentences included. This one rule causes:
   - tables cut off at the wrapper edge on desktop: LWF hub (2065px in 1040: "Who it covers" reads "Factori…"), PT hub (1343 in 1040: "Salary abov…"), VDA (1277 in 1040; 1793 in 710 inside the folds), holidays 2026 list (843–986 in 760 on central, Odisha, Tamil Nadu, UP, West Bengal), Andhra Pradesh and Telangana dues (1127 in 1040);
   - the "What employers owe" table on every wage state page: the first column starves to about 85px and wraps to 8–15 lines, while the figure columns sit half empty;
   - mono used for words everywhere: holiday names, "Rates not online", "Nothing", "Deducts and pays it", "20 or more workers; intimation below 20". That breaks the figures-only rule and is the largest off-brand note.
   Fix: Hind for text cells, mono only on the figure itself, wrapping allowed, explicit column widths on the dues and hub tables.
2. **The header is 94% white with a 10px blur (globals.css ~1099).** That is the frosted glass the brand rules ban, and text ghosts through it on every scrolled screen, site-wide. Over dark bands it also stays on the light theme for a moment, so it shows as a grey bar (the guide, Delhi wages, /resources).
3. **`.col-split { display: none }` below 640px hides half the facts on phones:** LWF hub "who it covers" and "due" (and the state sections were written assuming the table carries them), PT hub "who pays", the holiday "Kind" column (Punjab's 27 restricted days and Assam's 39 look like public holidays), Shops and Establishments "valid".
4. **`.ref-split-amount` equations wrap on phones**, leaving "+" and "=" floating away from their numbers: LWF state pages, Karnataka PT, the holiday "3 + 5 = 8" mix.
5. **`.wage-inline-link { display: inline-flex; min-height: 44px }` inside running text** drops the last line about 12px lower in every hero "How we check" line and FAQ link, and orphans a full stop on West Bengal holidays.
6. **About 150–250px of empty space before "Sources (n)"** on nearly every page, with a short rule floating in it: it reads like the page ended.
7. **Uppercase tracked micro-labels** in table headers, the guide's phone labels, and the gold eyebrows in the CTA band and footer (a registry tell).
8. **SVG figure text scales with the viewBox**, so on phones labels are 5–8px: the Haryana LWF curve, Bonus month bars, Gratuity and ESIC labels.

## Broken on a single page

- **Professional Tax, Punjab:** the bands figure renders empty under "₹200 a month, for income-tax payers." (Punjab has no slabs; pt-state.tsx renders the ladder unconditionally).
- **Gratuity:** the calculator form is crushed into a 287px column on desktop: chips stack one per line while the results column sits empty.
- **Minimum wages, Gujarat:** an unbroken 41-character order number in Sources pushes the phone page 43px sideways once Sources is opened.
- **Minimum wages hub:** the breadcrumb sat outside the hero at x=0. Fixed on this branch (it appeared when the hub moved under Resources).
- **LWF, Madhya Pradesh and Chandigarh:** the figure contradicts its headline (MP: "at least ₹2,500 a half-year" over bars showing ₹60; Chandigarh: three units in one figure).
- **PT, Kerala and Tamil Nadu:** calculator presets out of order (₹5,000 · ₹2,000 · ₹40,000) with an unrealistic monthly salary preselected.
- **Shops and Establishments, all states:** the working-day caption says "grey the rest interval" but the rest block is dark slate.
- **Gratuity:** the chart example uses Haryana's wage, the calculator below defaults to Andhra Pradesh.
- **Shops and Establishments hub, phone:** the Fee column is cut ("as the Rules se") by a 9rem min-width on each cell.

## Tables to resize

Fit with a width or type fix: LWF hub, PT hub, holidays 2026 (wrap names, lift the 760px cap so both years match), VDA, dues tables, minimum wages hub on phone (417 in 350), Karnataka and UP headline matrices on phone (363 in 350: the last digit hides under the fade; 16px figures fit), SE hub on phone, AP garment/handloom/agriculture and Karnataka foundries/forestry folds.
Need a different layout on phones (4+ zone columns): AP cinema and paper, Karnataka spinning, dyeing and garments. Suggested: row header on its own line, figures beneath at 14px.

## Attention on the scroll

- LWF hub: 17 sections of gold-underlined citations make a wall of gold well past 20%; the guide's "Documents cited" is the same.
- Three gold numerals on consecutive screens (hero, equation, calculator) on LWF and PT pages; the gold hero figure changes role from state to state (PT, Shops and Establishments).
- Long eye travel: the full-width PT bands figure (label at x=56, value at x=1224), the holiday "Kind" column 400px right of the names, calculators that run heading → input → result across three columns.
- Repetition: Shops and Establishments states the hours limit three times in a row and the hub states "any size / 10 / 20" four times; Karnataka LWF says "₹150" four times on one screen.
- Central wages: about 120 Area A/B city names as a solid block between the table and its note.
- Hub rows that open a page don't look like links (PT, Shops and Establishments; /resources "All states").

## Content to decide

- Seven holiday pages (Assam, Delhi, Haryana, Kerala, Maharashtra, Manipur, Punjab) are headed "Holidays in X, 2027." but only have the 2026 list; one FAQ says "not on 2 December" while the hero says 9 December.
- Shops and Establishments: the labour codes block ("eight hours", "after 7 p.m.") reads as a contradiction of the state rule without a "whichever is more favourable" line.

## Keep

Ruled hero fact columns with one gold figure; literal headings; "The rules." as ruled label/answer rows with no cards; the holiday month chart (one gold bar); the Karnataka PT 12-month figure; the to-scale working-day bar; the phone dues strip; quiet "Rates not online" rows.

## Fixed the same day

Shared causes 1–8 and every single-page item above, except: the five
4+-zone tables inside Andhra Pradesh and Karnataka employment folds (they
still scroll inside their fold, with the fade cue), the attention items, and
the two content decisions. Re-shot after the fixes: no page overflows,
tables scrolling sideways 34 → 14 (all inside those folds), holiday pages up
to 520px shorter on phones. The footer's gold labels and the legal pages'
table headings keep their capitals: they are outside the reference pages.
