# Claims register

Every public claim the site makes about Vayasya Seva, with its tier under `docs/claim-policy.md` (PLAN §10.1 item 4, §10.2). Tiers: **A** directional (what we aim for or do as practice), **B** measured (needs a reference period and data, reviewed quarterly, removed after 12 months without a refresh), **C** contractual or registration fact (checkable against a document).

The owner signs off each line by filling in **Signed off** (name or role, date). A claim with no sign-off stays live only where it repeats a line the owner already approved; new claims wait for sign-off. Directional claims are re-confirmed every 12 months, measured ones every quarter. Cluster claim blocks live in `src/content/registry/clusters.ts` and expire 6 months after sign-off on their own.

Last compiled: 16 October 2026, for the national phase 1 pull request; business pages updated for the site restructure and the owner feedback round (FAQs, national compliance) the same day.

## Employer and payroll

| Claim (as worded on the site) | Pages | Tier | Evidence or approval | Signed off | Review by |
|---|---|---|---|---|---|
| The workers are on our payroll; we pay wages, deposit EPF and ESIC where they apply, supervise the crew and replace absentees | Home (benefit 3 and the agency FAQ, its one home since 16 Oct 2026), /services (engagement step 3: "on our payroll"), llms.txt | C | Owner decision 3 (VSPL is employer of record); EPF and ESIC registrations | | 16 Oct 2027 |
| We deposit EPF and ESIC every month and share the challans for your review | /compliance | C | Monthly challans | | 16 Oct 2027 |
| Attendance and wage registers, wage slips and challans are open for your monthly review and for audits | Home compliance band, /compliance, /services ("the month’s records sent to you") | A | Practice; owner to confirm | | 16 Oct 2027 |
| Registered under EPF and ESIC; GSTIN, Udyam and CIN as shown | Footer (CIN, GSTIN), /about (CIN, GSTIN, Udyam), /compliance (EPF and ESIC line) | C | Registration certificates | | On any change |
| Every shift is a full 8 hours; no part-time work | Home meta description, jobs pages, llms.txt | C | Owner decision 15 | Owner, 16 Oct 2026 | 16 Oct 2027 |
| Contract labour licence: "Ask us for the registration and licence details before you sign" | /faq, guides | A | Says what to ask | Owner, 16 Oct 2026 | 16 Oct 2027 |
| Where the state and the crew size need one, we apply for the contractor's licence for your site | Home compliance band, /compliance, /faq | A | Owner confirmed, 16 Oct 2026 | Owner, 16 Oct 2026 | 16 Oct 2027 |
| Professional Tax and Labour Welfare Fund deducted and deposited (PT also filed) where the site's state levies them | Home compliance band, /compliance, /faq | C | Owner confirmed, 16 Oct 2026; state PT and LWF registrations as each state starts | Owner, 16 Oct 2026 | On each new state |

## Workers and jobs

| Claim | Pages | Tier | Evidence or approval | Signed off | Review by |
|---|---|---|---|---|---|
| There is no fee to apply (and not to get work) | All jobs pages, wage pages | C | Owner direction | | 16 Oct 2027 |
| We typically call within a few days when there is suitable work | /jobs FAQ, confirmation screen (3 languages) | A | Practice; becomes B once callback times are measured | | 16 Apr 2027 |
| The reference comes on WhatsApp, or by SMS from VAYSPL (may show as VM-VAYSPL); references start with VS-J- | Confirmation screen, jobs hubs ("After you apply"), /privacy §10 | C | WhatsApp Utility template vspl_application_received (Meta, submitted 20 Oct 2026); DLT sender and template 227115 | | On any template change |
| We tell you the site and the shift before you join | Jobs FAQ | A | Practice | | 16 Oct 2027 |
| "Most of our work is here" / "some of our work is around Roorkee, Bhagwanpur and Bahadrabad" | /jobs/haridwar, /jobs FAQ. /locations/haridwar now says only "We also take requirements from units in Bhagwanpur, Bahadrabad and Roorkee"; home no longer says it | A | Owner to confirm current work in all three areas | | 16 Apr 2027 |
| You are on our payroll; we pay your PF and ESIC where they apply | Role and hub pages (3 languages) | C | As the payroll line above | | 16 Oct 2027 |
| We track each worker’s training and how long they stay (no figures) | Home benefit 2, contract labour explainer (review) | A | Owner positioning note; any figure is B and needs data | | 16 Oct 2027 |
| Questions on WhatsApp at +91 78958 50598 (messages only) | Under every jobs form (5 languages), llms.txt | C | Owner decision, 29 Nov 2026; the WhatsApp Business number that sends the acknowledgements | Owner, 29 Nov 2026 | On any number change |
| Applicant details are shared with the client company where we propose someone, partner firms, and (once placed) as the site and the law need; automated tools may read and sort applications | /privacy §10, /jobs/privacy (5 languages) | C | Owner decision, 29 Nov 2026 | Owner, 29 Nov 2026 | 29 Nov 2027 |

## Minimum wage alerts

| Claim | Pages | Tier | Evidence or approval | Signed off | Review by |
|---|---|---|---|---|---|
| Get an email when this state's rates change; one email when a new notification changes them, nothing else | Each wage state page (the signup line and its dialog), the confirmation email | A | Owner decision, 10 Nov 2026. Sending is by hand (`pnpm alerts:send <state>`) after the wage update is live, so the claim holds only if every wage update PR is followed by a send: docs/rate-alerts.md | Owner, 10 Nov 2026 | 10 May 2027 |
| We use this address only for these alerts; every email has a link to stop them; stopping deletes the address; an unconfirmed address is deleted after 7 days | The signup dialog, /alerts, /privacy §2, the emails | C | Built so: the list is separate from leads and Twenty (leads/schema.sql alert_subscribers), unsubscribe deletes the row, pending rows are purged | Owner, 10 Nov 2026 | 10 Nov 2027 |

## Business enquiries

| Claim | Pages | Tier | Evidence or approval | Signed off | Review by |
|---|---|---|---|---|---|
| We aim to reply within one working day (Monday to Saturday, IST) | /contact (page and sent message) only; cut from the CTA bands and the Setu band, 16 Oct 2026 | A | PLAN §8.1; owner decision, 24 Nov 2026: one working day, matching the call-back (was two working days); becomes B after 90 days of first-reply data | | 16 Jan 2027 |
| We aim to call you within one working day (Monday to Saturday, IST) | /contact: the short call-back form and its sent message; the API's answer to a call back; the staff email tells the team to phone within it. Nowhere else | A | Owner decision, 10 Nov 2026 (chosen over two working days and no time); becomes B after 90 days of first-call data | Owner, 10 Nov 2026 | 10 Feb 2027 |
| We'll tell you whether we can staff it (a site elsewhere in India) | /contact form hint, llms.txt; cut from home, wage pages and with /industries | A | Owner decision 3 | | 16 Oct 2027 |
| A site visit before a crew starts (site assessment request; engagement step 1) | /contact, /services | A | Owner to confirm | | 16 Oct 2027 |
| Priced per manday as standard (wages, applicable EPF and ESIC and our service charge, billed monthly); per piece or per kg contracts on request | Home FAQ, /faq, loading and unloading FAQ | C | Owner correction, 16 Oct 2026 | Owner, 16 Oct 2026 | 16 Oct 2027 |
| We put a supervised crew on your floor and keep it running, for a season or for years | Home hero | A | Practice; owner to confirm | | 16 Oct 2027 |
| We're set up for crews of about 20 workers or more, on 8-hour shifts, for three months or longer | Home FAQ, /faq (back by owner request, 16 Oct 2026) | A | Owner decision 6 | Owner, 16 Oct 2026 | 16 Oct 2027 |
| Our supervisor runs attendance, shift allocation and replacements on site | /faq | A | Owner confirmed | Owner, 16 Oct 2026 | 16 Oct 2027 |
| We train each worker on your tasks with your team | /services/factory-labour FAQ | A | Owner confirmed | Owner, 16 Oct 2026 | 16 Oct 2027 |
| The crew checks loads against the challan and reports shortages | /services/loading-unloading-labour FAQ | A | Owner confirmed | Owner, 16 Oct 2026 | 16 Oct 2027 |
| We supply certified forklift operators | Loading and unloading roles and FAQ | C | Owner correction, 16 Oct 2026 | Owner, 16 Oct 2026 | 16 Oct 2027 |
| A cleaning routine agreed per area, checked by our supervisor through the shift | /services/housekeeping FAQ | A | Owner confirmed | Owner, 16 Oct 2026 | 16 Oct 2027 |
| A site visit before a crew starts | /locations/haridwar and Selaqui FAQs (Haridwar in 3 languages), /faq | A | Owner confirmed | Owner, 16 Oct 2026 | 16 Oct 2027 |
| Crew size, supervisor and rate agreed before anyone starts; workers inducted to your site before day one; a supervisor on site | /services engagement steps | A | Practice; owner to confirm | | 16 Oct 2027 |
| We staff manufacturing plants, warehouses and logistics hubs, FMCG and consumer goods lines, offices and campuses, and hospitality-linked sites | /services#sectors (moved from /industries) | A | Owner to confirm current work in each sector | | 16 Oct 2027 |
| Setu keeps attendance, payroll inputs and EPF and ESIC records, with reports in a format agreed with the client | /vayasya-setu | A | Practice | | 16 Oct 2027 |

## Compliance help (owner direction, 16 Oct 2026)

| Claim | Pages | Tier | Evidence or approval | Signed off | Review by |
|---|---|---|---|---|---|
| We work out what is due, guide employers to put it right, and connect them with the Vayasya Network of CAs, labour lawyers and compliance consultants | /compliance#help, wage state pages, /faq, /contact?type=compliance | A | Owner direction, 16 Oct 2026 | Owner, 16 Oct 2026 | 16 Oct 2027 |

## Locations (owner direction, 16-17 October 2026)

| Claim | Pages | Tier | Evidence or approval | Signed off | Review by |
|---|---|---|---|---|---|
| VSPL supplies supervised crews on its own payroll in Uttarakhand (Selaqui and the rest of the state), Bengaluru (Peenya, Bommasandra–Jigani–Attibele, Electronic City–Whitefield, Hoskote–Narasapura) and Delhi NCR (Gurugram–Manesar, Noida–Greater Noida, Faridabad–Ghaziabad, Delhi estates and Kundli) | /locations and its hubs and area pages | C | Owner: VSPL is the employer of record nationally (in writing) and can lawfully supply crews in all these states today; publish as normal. The pages claim no registration, licence, tenant, headcount or shift pattern | Owner, 17 Oct 2026 | 17 Apr 2027 |
| Area facts (developers, sizes, sectors, transport, state rules) | Same | C | Each page's `sources` (official first; secondary sources marked in the research notes) | Pending: owner spot-check | 17 Apr 2027 |

## Wages and guides

| Claim | Pages | Tier | Evidence or approval | Signed off | Review by |
|---|---|---|---|---|---|
| Every wage figure, with its notification and dates | /minimum-wages and state pages (hi-IN in review) | C | `src/content/wages/<state>.json`, `verification` array; daily source monitor | Pending: add `checked.by` per state | Each revision date |
| We pay the workers we deploy at least the notified rate for their employment and skill | Uttarakhand wage page | C | Payroll records | | 16 Oct 2027 |
| We re-check each state around every revision date; we fix confirmed errors and show the date | Wage pages, /minimum-wages/how-we-check (moved from /about#editorial) | A | Practice; monitor runs daily once merged | | 16 Oct 2027 |
| Employer dues per state (EPF, ESIC, PT, LWF, contract labour licence, wage payment date) | Wage state pages ("What employers pay in …") | C | `src/content/statutory.ts`, each row cited to a Gazette, EPFO, ESIC or state source; checked 16 Oct 2026; re-check by 21 Nov 2026 (ESIC due date saved only until then; UK and Delhi OSH rules in draft) | Pending: owner or CA to confirm the table | 21 Nov 2026 |
| UP-law Labour Welfare Fund (Uttarakhand, UP): no contribution; quarterly payment of fines deducted from workers and of wages, gratuity or house allowance unpaid two years after falling due (not PF); one year to claim from the first Board notice | Wage state pages, Uttarakhand and Uttar Pradesh, "Who pays what" | C | U.P. Labour Welfare Fund Act, 1965, ss. 2(12) (U.P. Act 17 of 1978), 3(2)(a), 6 (India Code, https://www.indiacode.nic.in/bitstream/123456789/17134/3/english_14_of_1965.pdf; not reachable by the compliance monitor, so cited by section); 1972 Rules r. 3(iii) (watched); U.P. Act 23 of 2024 checked (changes only the employee definition and s. 8(3)); checked 17 Oct 2026 | Pending: owner or CA to confirm | 21 Nov 2026 |
| Haryana and Punjab minimum wages (one statewide rate each; Haryana from 1 Apr 2026, Punjab from 1 May 2026) and employer dues (Haryana LWF 0.2% up to ₹35 worker / ₹70 employer, yearly by 31 Dec, no PT; Punjab development tax ₹200 a month, LWF ₹5 / ₹20 a month half-yearly) | /minimum-wages/haryana and /minimum-wages/punjab (published 17 Oct 2026, owner); wage hub; Delhi NCR location pages | C | Official Gazette copies (haryana.json, punjab.json, hashes watched); LWF Acts from the departments; Haryana LWF ceiling from a third-party copy of the Board notice (HLWB/REV/2026/3436); Punjab LWF 2014 amendment from PRS (Bill 1 of 2014 on punjabassembly.gov.in confirms it; that host fails Node's TLS so is not cited); Punjab's July 2025 bill to raise LWF to ₹10/₹40 found only in news, shown on the page as pending; Haryana next revision 1 Apr 2027 per draft rule 5; Punjab staff categories A-D shown; checked 17 Oct 2026 | Pending: owner or CA sign-off before publishing; open questions in each dataset's verification | 21 Nov 2026 |
| Andhra Pradesh minimum wages (75 notifications, two with no rates online; any manufacturing ₹13,432.35 unskilled and contract labour ₹12,856.05 from 1 Oct 2026, basic + VDA on 1,958 index points) and employer dues (PT ₹150/₹200 a month above ₹15,000; LWF ₹30 / ₹70 a year by 31 Jan; contract labour licence at 50+ under the final OSH (AP) Rules, 2026; ESIC in all 26 districts) | /minimum-wages/andhra-pradesh (published 22 Oct 2026, owner); wage hub; VDA tracker; Professional Tax and LWF hubs | C | VDA notification G/3186486/2026 (department); the department's per-employment wage sheets; 68 final notifications from the Internet Archive's copies of the department's own files, compared row by row (sheet errors corrected to the notification, named in each group's note); PT slabs from the Commercial Taxes Department's schedule page (Internet Archive, June 2022) and the 2013 amendment (LegitQuest copy); LWF from G.O.Ms. 9 of 2020 quoting the 2015 amendment; checked 22 Oct 2026 | Pending: named checker; beedi (2006 vs 2011 notification) and the PT due date, see andhra-pradesh.json verification | 1 Apr 2027 |
| Telangana minimum wages (G.O.Ms. No. 6 of 30 May 2026: one table for 76 employments, Zone I/II/III, unskilled ₹16,000 / ₹15,000 / ₹14,000 basic from 1 Jun 2026, no VDA declared; 8 committee-method employments with no rates; in force, a union's applications to suspend it pending in the High Court) and employer dues (PT ₹150/₹200 a month above ₹15,000, paid by the 10th with Form V; LWF ₹2 / ₹5 a year, due 31 January; contract labour licence rules in draft, the department still on the 1970 Act forms; ESIC in all 33 districts) | /minimum-wages/telangana (published 24 Nov 2026); Professional Tax and LWF hubs (published); Hyderabad location pages (wage FAQ links the page) | C | G.O.Ms. No. 6 (GOIR file, SHA-256 equal to the United Consultancy copy we host); High Court records for W.P.(PIL) 14/2023, W.A. 717/2026, C.C. 2624/2023 (orders of 20 Jul, 4 Aug, 20 Aug 2026: no order suspends G.O. 6; the State told the court it was gazetted on 1 Jun 2026); PT schedule (G.O.Ms. 82 of 2013), Act ss. 5, 7, G.O.Ms. 1629 of 2011 (10th) from tgct.gov.in; LWF Act s. 2(4), s. 10 and Rules r. 6; ESIC Annexure A (31 Mar 2026); checked 24 Nov 2026. Open: outcome of the 20 Nov 2026 hearing, no VDA under the order, the 10% protection clause not worked out, a named checker | Owner, 24 Nov 2026 (asked for publication with the Hyderabad pages) | 24 Feb 2027 |
| Central sphere minimum wages (the 19 Jan 2017 notifications S.O. 186(E) to 193(E): basic rates, categories, Areas A/B/C; VDA from 1 Oct 2026 by the Labour Bureau's orders File No. 6/1/2026-VDA of 30 Sep 2026, issued under S.O. 2451(E) of 12 May 2026; construction unskilled ₹840 / ₹704 / ₹565 a day in Areas A/B/C; six day-rate tables and stone mines piece rates; monthly figures derived as day × 26 under rule 3(2) of the Code on Wages (Central) Rules, 2026, and labelled so; who the central sphere covers (Code on Wages s. 2(d)) and the state-rate-if-higher clause in five of the seven notifications; S.O. 2451(E)'s supersession wording stated as written, not interpreted) and employer dues (contract labour licence under OSH Code s. 45 and OSH (Central) Rules rr. 87 to 94, wage payment and principal's liability rr. 93, 98, 99, Form XVIII and XVII returns; no central PT or LWF, which follow the state of work) | /minimum-wages/central (published 29 Nov 2026); hub row, VDA tracker, rates.json/csv, llms.txt; Delhi page (one line linking it) | C | Labour Bureau orders (scan, every figure read from page images; SHA-256 e43fd12e…); CLC April 2026 orders (images; 39d6cdfb…); 2017 Gazette notifications (text layer; 104b6a66…); S.O. 2451(E) (51a4b988…); G.S.R. 343(E) rr. 3, 4; G.S.R. 345(E) rr. 86 to 99; OSH Code s. 45; Code on Wages ss. 2(d), 17, 69(2); checked 29 Nov 2026. Open: a named checker, HRA additions to Areas A and B since 2017 not compiled, no floor wage found, the supersession wording | Owner, 29 Nov 2026 (asked for the page to be built and published) | 28 Feb 2027 |
| Gujarat minimum wages (basic day rates of eleven notifications in force: the 46 scheduled employments of 27 Mar 2023 by Zone I/II and skilled/semi-skilled/unskilled, sweeping and cleaning Areas A/B/C, ship-breaking, agriculture, brick, tobacco and bidi, jari, ready-made garments, salt, with piece rates as printed; special allowance from 1 Oct 2026 ₹72.50 and ₹158.50 a day by the Labour Commissioner's circular of 5 Oct 2026; 46-employment unskilled ₹524.50 / ₹513.50 a day in Zones I/II; sugarcane ₹476 a ton and agarbatti (2009) with no allowance clause; monthly figures derived as day × 26 under rule 3(2) of the Code on Wages (Gujarat) Rules, 2021, and labelled so; 1 Apr 2026 figures as history; the 20 May 2026 Code on Wages notifications and the 2026 contract labour circulars stated as written, not interpreted) and employer dues (PT ₹200 a month above ₹12,000, monthly Form 5 by the 15th, collected by the local body as notified in 2008; LWF ₹6 / ₹12 a half-year before 15 Jul and 15 Jan for 10+ persons, online only; Shops Act 2026 amendment: 20+ workers, 10-hour day, 144 h overtime a quarter, from 16 Dec 2025; contract labour licence under the Gujarat OSH Rules, 2025 rr. 46 to 52; bonus limit ₹21,000 by GR/2026/57) | /minimum-wages/gujarat (published 29 Nov 2026); hub row, VDA tracker, rates.json/csv, changes feed, llms.txt; Professional Tax and LWF hubs; bonus page | C | Labour Commissioner's files on col.gujarat.gov.in, every figure read from page images (46 notification 92829864…; Oct 2026 circular 1d2ddff0…, Gujarati); PT notifications GHN-35 (2022), GHN-9 (2008), GHN-77 (2023) (SMC copies) and the Commercial Tax schedule and guideline; LWF Act ss. 2(4), 6-B and Form A-1 (GLWB); S&E Act 2019 and Amendment Act 2026 (official text); third-party copies cited with `via`: Code on Wages (Gujarat) Rules, 2021 (LKS), 20 May 2026 notifications (Simpliance), Gujarat OSH Rules, 2025 (LKS); checked 29 Nov 2026. Open: a named checker; the nine municipal corporations of January 2025 and sweeping's Area B; the Act's ₹3 / ₹6 LWF against the Board's ₹6 / ₹12 (raising notification not found); later changes to the 2008 PT designation not checked; the competent-authority wording of the October circular against GR/2026/55 | Owner, 29 Nov 2026 (asked for the page to be built for publication) | 28 Feb 2027 |
| Guide statements of law | Guides (review) | C | Cited to Gazette texts; named legal reviewer pending (decision 9) | Pending | 6 months after review |

## Removed on 29 November 2026 (owner decisions)

- Pay figures on jobs pages ("₹600+ a day" on the Punjab hubs since 24 Oct 2026, "₹580+ a day" on the Uttarakhand hubs and the entry role pages since 29 Nov 2026, and the llms.txt pay notes): removed. The headline counted the employer's PF and ESI on top of the minimum wage.
- Privacy promises with no legal basis: "we do not share your details with another company", "no automated decisions", unfinished forms "used only to fix the forms", "no remarketing", and the consent banner's 180-day Allow All.

## Removed or moved in the restructure (16 October 2026)

Business pages were cut to one job each. These claims left the site, or now live on one page only:

- "We're set up for crews of about 20 workers or more…" (home FAQ): cut in the restructure, then restored on home and /faq when the owner asked for more questions the same day.
- The principal employer's exposure ("Partly. As the employer, we pay…") and the licence line: cut from /compliance; for the contract labour act guide.
- "Registration documents available for your review", the EPF, ESIC, GST and MSME "Registered" rows (home band, /about, /compliance) and the contact page's three assurances: cut. /about shows the numbers; /compliance has one EPF and ESIC line.
- Onboarding ("we put each worker on our payroll with identity documents…") and "Your reviews and audits" on /compliance: folded into the four record rows.
- The payroll paragraph on /about, /compliance, /haridwar-sidcul and the service landings, and the agency FAQ on those pages: cut (home only).
- Data entry and ERP operators, civil works, fabrication, machinery maintenance, equipment and tools, and seasonal ramp-up as services: cut from /services, with the unlinked rows. Seasonal peaks stay a factory-landing FAQ; materials and equipment a housekeeping FAQ.
- "Not legal advice" on /minimum-wages/how-we-check: cut (Terms 2.2 covers it).
- "Every shift is 8 hours" hint on the crew form: cut (the form's shift question remains).
- Retired with their pages: /industries (sector blurbs, staffing patterns, FAQ), /how-we-operate (four stages), /services/contract-labour in three languages and /services/warehouse-labour, and the Hinglish service landings. Each 308s to its successor.

## Not on the site until signed off

- Current deployed headcount and multi-shift patterns (a scale line for buyers): B, needs the figure and its date.
- Night shifts and a supervisor on every shift: A or C once the owner confirms.
- EPF establishment code and ESIC employer code on /compliance and /about: C, owner to approve publishing the numbers.
