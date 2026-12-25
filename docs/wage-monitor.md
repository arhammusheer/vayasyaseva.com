# Compliance monitor

The minimum wage pages (`/minimum-wages/<state>`) show two things that the
states and the Centre change without warning: each state's minimum wages,
and what employers owe there (EPF, ESIC, Professional Tax, Labour Welfare
Fund, the contract labour licence). The compliance monitor fetches their
primary sources every morning from the cluster and tells the owner through
the notification hub when something changes. The owner then dispatches the update pull
request (Claude can draft it from the new document). It is PLAN §11 (owner
decision 4), widened to the employer dues on 16 October 2026.

The code is `scripts/wage-monitor/` (the name predates the wider scope).

## What it watches

Every source has a **topic**: `wages`, `epf`, `esic`, `pt`, `lwf`,
`licence`, `codes` or `locations`.

**Per state with a wage page** (`src/content/wages/<state>.json`):

- **Wages.** Every cited document in the dataset (SHA-256 against the
  snapshot, or on a first run the `sha256` in the dataset), and the
  department listing pages where a new notification first appears.
- **Professional Tax, Labour Welfare Fund, contract labour licence.** The
  state pages where a change would show, with a `match` pattern per topic,
  and the documents the employer dues cite for that state.

**National** (EPF, ESIC, labour codes): the EPFO circulars list, EPFO's home
page updates and press releases, ESIC's circulars and notifications, ESIC's
contribution rates page, the Ministry of Labour's gazette notifications, and
every gazette, EPFO and Ministry document `src/content/statutory.ts` or a
guide cites. The Ministry's site renders in the browser, so it is read
through its documents API (`format: "wp-documents"`): each post is an entry
keyed by its public page, and new ones are named in the alert rather than
fetched.

**Guides** (`src/content/guides/sources.ts`): every source is watched before
a guide can publish. India Code does not answer automated requests, so an Act
cited there is watched as its Gazette copy (`watchedAs`).

**Location page sources** (`src/content/locations`, about 77 links): checked
for loading only, on the first three days of each month (or `--locations`).
Their content is never compared, since estate profiles and district pages
change in ways that do not matter; a link that fails all three days raises
the usual "not loaded for 3 days" alert under "Location page sources".

`pnpm content:unit` fails if a published state has no source for wages, PT,
LWF or the licence, if EPF, ESIC or the codes have none, or if a document the
employer dues or a guide cite is not watched (`coverageProblems`).

Three kinds of source:

| Kind | Compared by |
|---|---|
| Document | The file's SHA-256. The text layer is extracted (`pdf-text.mjs`, no dependency) so the alert shows the lines that changed; scans have none, so the alert gives size and pages. |
| Listing | The documents it links (URL and link text), not its HTML, so menus and counters never alert. `match` keeps only relevant links. |
| Page | The lines of its text that match `match`, de-duplicated and sorted, so a page that reorders its text (ESIC's) is stable. For rate pages with no documents. |

Sources by state today (`scripts/wage-monitor/sources.json`):

| Scope | Wages | PT | LWF | Licence |
|---|---|---|---|---|
| Uttarakhand | Labour Department minimum wage notifications; circulars; home page notices | Circulars (PT pattern) | Acts and rules (LWF pattern); UP LWF Rules, 1972 | Acts and rules (OSH pattern) |
| Uttar Pradesh | Home page notices; Minimum Wages Act orders | Home page (PT pattern) | Home page (LWF pattern); UP LWF Rules, 1972 | Home page (OSH pattern) |
| Delhi | Current minimum wage rates | Notifications (PT pattern) | Delhi Labour Welfare Board circulars and orders; LWF contribution notification (page) | Notifications (OSH pattern) |
| Haryana | News and notifications (wage pattern) | News and notifications (PT pattern) | Same listing (LWF pattern); the LWF Act as amended by Haryana; the Board's 2026 ceiling notice (SGCMS copy) | Same listing (OSH pattern); draft OSH rules, 2026 |
| Punjab | Home page notifications; TaxByKK Punjab news (a lead: Punjab has no public e-gazette, and the final Code on Wages rules showed there first) | Development tax site downloads; the 2018 Act and 2021 amendment rules | Acts and rules (LWF pattern); LWF Act, 1965; Amendment Act, 2014 (PRS copy) | Acts and rules (OSH pattern); contract labour licence page |
| Andhra Pradesh | Labour Department site, read from its app bundle (`spa-bundle`: VDA notifications, contract labour wages, the wage sheets) | Tax on Professions Act (PRS copy); the 2013 amendment's slabs (LegitQuest copy: the Commercial Taxes Department's own schedule PDF is down) | Same site (LWF pattern); LWF Act, 1987; LWF Rules, 1988; G.O.Ms. 9 of 2020 | Same site (codes and contract labour pattern); OSH (AP) Rules, 2026 (G.O.Rt. 146); the other three final code rules |
| Telangana | Labour Department minimum wages page (wage sheets, price index notifications; its PDFs are linked through `forceDownload` scripts, which `documentLinks` reads); G.O.Ms. No. 6 of 2026 (copy matching the GOIR file); the state e-Gazette's list of every extraordinary gazette (wage and cost of living pattern); the three High Court cases on G.O. 6 (`tshc-case`, below) | Commercial Taxes Department: PT schedule, Act sections 5 and 7 (pages); its PT G.O.s list (a new date); e-Gazette (PT pattern) | Acts and rules listing (LWF pattern); the LWF Act, 1987 and LWF Rules, 1988 (LegitQuest copy) (pages); e-Gazette (LWF pattern) | Home page notices (draft and final labour code rules); procedures and fees page (Contract Labour Act licence); e-Gazette (codes and contract labour pattern) |
| Central sphere | Labour Bureau home page and its what's new list (VDA pattern); the Chief Labour Commissioner's minimum wages page (every VDA order); the Ministry's gazette notifications API (minimum wage, floor wage and VDA pattern); SGCMS and AscentHR leads | Not applicable (`notApplicable`, below) | Not applicable | OSH (Central) Rules, 2026 |
| Gujarat | Labour Commissioner's rates of minimum wages page (every notification); its News page (minimum wage and allowance pattern, in Gujarati: the special allowance circulars appear here first); SGCMS and AscentHR leads | Commercial Tax Department home page downloads (PT pattern); Surat Municipal Corporation's profession tax page (the Finance Department's notifications); the PT schedule, guideline and notifications cited | Gujarat Labour Welfare Board home page; the LWF Act, Form A-1 and the online resolution | Acts and rules page (shops and contract labour pattern); Gujarat OSH Rules, 2025 (LKS copy); Shops Act, 2019 and its 2026 amendment |
| West Bengal | Labour Commissionerate's minimum wages page, read from the JSON behind it (`wb-wages`, below): the main list, and the July 2026 circular for each employment; SGCMS and AscentHR leads | Directorate of Commercial Taxes: trade circulars, the Acts and Rules page, the notifications table (page); the Act, Rules, Finance Act, 2026 and Schedule cited | The LWF Act (PRS copy); the 2024 rates notification | Labour Department notice list (JSON): rules under the labour codes, four drafts of 13 July 2026 so far |
| National | | | | Labour codes handbook |

National EPF, ESIC and codes: EPFO circulars; wage ceiling circular and FAQs;
ESIC circulars, notifications and contribution rates; Social Security
(Central) Rules, 2026; S.O. 2698(E); the Code on Social Security, 2020; the
Code on Wages, 2019.

**Andhra Pradesh's labour site** (labour.ap.gov.in) is a single-page app: its
HTML is an empty shell and every notice, act and wage sheet is an object
literal in its main script (`/static/js/main.<hash>.js`), served from
`api.apfd.apcfss.in`. Its listings use `format: "spa-bundle"`: the monitor
fetches the shell, follows it to the current main script (the hash changes
with each release) and reads the documents the script links, labelled by
their notice text (`spaBundleLinks`, with `publicBase` the download prefix).
A shell without its script counts as a failed load. Each link is known by its
path from `labour/` on (`spaLinkId`, as the link's `id`), not by its full
URL: in November 2026 the department moved its downloads from
`user-defined-path/pdf-file-download/` (now HTTP 500) to
`user-defined-path/file-download/bucket/documents.socialwlfare.apcfss.in/`,
and a new `publicBase` changes every URL but no path. So a change of download
host raises no listing change and keeps each link's first-seen day; the URL
stays the address the monitor fetches. Snapshots written before this change
keyed these links by full URL; the monitor reads those keys as paths
(`migrateFirstSeen`), keeping the earlier day. The department publishes
its per-employment wage tables as Excel sheets, so those sources are watched
by hash like PDFs and hosted as they are.

**The central sphere** (`states.central`): the Centre's rates for its own
establishments and their contractors. Since S.O. 2451(E) of 12 May 2026
the Director General, Labour Bureau computes the VDA, and the October 2026
orders appeared on labourbureau.gov.in first (file last modified 30
September 2026) and on the Chief Labour Commissioner's page eight days
later, so both are wage listings; the Labour Bureau's are filtered to VDA
and minimum wage links, since its panel also carries CPI releases and
recruitment notices. Its October 2026 orders are scans with no text layer:
a change shows as a new hash, size and page count, not changed lines. The
eGazette files it cites (S.O. 2451(E), the Code on Wages (Central) Rules)
are fetched as documents with GET, as every target is; the eGazette answers
HEAD with 404, so never probe it with HEAD. The Centre levies no
Professional Tax or Labour Welfare Fund: they follow the state where the
work is done. `notApplicable` on a registry state names such a topic with
its reason, in place of a source; `coverageProblems` accepts it and
`registryProblems` allows it only for `pt`, `lwf` or `licence`, with a
reason. clc.gov.in times out from the cluster (connect timeout from a
`growth` pod on 29 November 2026, while labourbureau.gov.in, the Ministry's
API and the eGazette answered), so it goes through the relay.

**Gujarat** (`states.gujarat`): the Labour Commissioner (col.gujarat.gov.in)
publishes every notification on its rates page, but the half-yearly special
allowance circulars (Gujarat's VDA) appeared on its News page first: the
October 2026 circulars were on the News page and not on the rates page
when the page was built. So both are wage listings. The News page also
carries unrelated notices (certificates, election leave, recruitment), so
its listing keeps links whose text or path matches a minimum wage or
allowance pattern written in Gujarati script (લઘુત્તમ, વેતન, ભથ્થ, with the
spelling variants). The circulars are one- or two-page Gujarati scans with
handwritten numbers, so a change shows as a new hash, size and page count.
The rates page re-uploads files under new names with identical bytes (6 and
9 March, 15 and 16 May 2026), so a new link there may be an old document:
compare the hash. The state's firewall answers generic user agents, HEAD
requests and bursts with a block page served as HTTP 500 (a failed load,
not a change); the monitor's own user agent with GET loads, from this Mac
and from a `growth` pod (29 November 2026), so the host is fetched directly.
commercialtax.gujarat.gov.in sends its certificate without the Entrust OV
TLS Issuing RSA CA 2 intermediate, so that certificate is in `certs/` (taken
from col.gujarat.gov.in's chain, which includes it); one of its two
addresses sometimes timed out from the cluster, which the retry covers.
The Ahmedabad Municipal Corporation's profession tax page is not watched:
it timed out from the cluster and needs legacy TLS renegotiation from a
home connection. Gujarat's Code on Wages rules and its 20 May 2026
notifications were found only as third-party copies (cited with `via`).

**West Bengal** (`states.west-bengal`): the Labour Commissionerate moved from
lc.wb.gov.in to labour.wb.gov.in/lc, a single-page app, in 2026. Its lists
are public JSON under `lcp_api/minimum-wages/`: `get-minimum-wages-list`
(each half-year's list, public motor transport, daily-rated workers) and
`get-employment-wise-minimum-wages/<Month>/<Year>` (one entry per scheduled
employment). `format: "wb-wages"` reads both (`wbWageLinks`), and a listing's
`api` is the address fetched while `url` stays the page readers open. The
next half-year shows as a new line on the main list; add its own list here
then, in place of the last one. The site uploads one copy of a circular per
employment (81 files for eight documents in July 2026), so a new link can be
an old document. Circulars change every 1 January and 1 July and can be
dated after that (9 January 2026 for January 2026); public motor transport
changes in March and September. January 2026's files are listed on the new
site but return 404, so the dataset cites the Internet Archive's copies of
the old site. An employment with a null file has no published rate.

**Leads** (`pages` with `allowEmpty`): SGCMS's minimum wage posts and
AscentHR's notifications, one target per state with the state's name as the
pattern. A lead alerts on a new line only: posts age off these feeds every
week, and a line that scrolled off is not news (18 Oct 2026, after six
"page changed" alerts for exactly that). A lead's `ignore` pattern drops
lines that match the state but are not posts: AscentHR's state menu and
category tags ("Haryana", "Haryana , Notification"), which raised six alerts
on 19 October 2026 when the page first loaded in full. Delhi's AscentHR
excerpts often say "National Capital Territory" rather than Delhi, so its
pattern matches both. Compliance firms often post an order before the state does (UP's
brick-kiln and agriculture orders were never on uplabour.gov.in), so a new
line there is a prompt to find the order, not a source in itself. A week
with nothing on a state is not a failure.

**Telangana's e-Gazette** (tggazette.cgg.gov.in/homeAllGazetteSearch?type=1)
is one 11 MB page listing every extraordinary gazette since 2014 (about
8,000 rows, newest first), each linked as `viewDocument/<number>` with no
file extension; `documentLinks` treats those as documents and labels each by
its row (department, the first 45 characters of the abstract, the date). The
serial number in each label shifts as rows are added, but links are compared
by URL, so that is not a change. The list is incomplete: G.O.Ms. No. 6's own
issue (No. 111-A of 1 June 2026, per the High Court filings) and the January
2026 draft OSH rules are not in it, so a quiet gazette proves nothing; a new
row is still the earliest sign of a VDA or a revision. The Government Orders
portal (goir.telangana.gov.in) serves orders only through its search form
(ASP.NET postback), so it is not watched; the e-Gazette and the lead pages
stand in for it.

**High Court cases** (`format: "tshc-case"`, pages): the Telangana High
Court's cause list site answers a case lookup without a captcha
(causelist.tshc.gov.in/causelist/proxy-fetch-data?casedet=WP%28PIL%29%2F14%2F2023,
JSON). `tshcCaseLines` turns the record into lines: the status or disposal,
each interlocutory application with its order, each uploaded order with its
PDF (csis.tshc.gov.in/hcorders/<year>/<order no>.pdf) and each filing. The
next hearing date and the bench are left out, since they change at every
listing; the order that follows a hearing is the news. An empty answer (`[]`,
an unknown case number) is a failed load. Watched: W.P.(PIL) No. 14 of 2023
(the union's case, with its applications to suspend G.O. 6), W.A. No. 717 of
2026 and C.C. No. 2624 of 2023, heard together.

**Hosts that need help** (`sources.json`): `plainUserAgentHosts` refuse the
monitor's user agent and get a browser's: a whole Chrome string
(`BROWSER_USER_AGENT`), since tggazette.cgg.gov.in's firewall also rejects a
bare "Mozilla/5.0" with a 269-byte "Request Rejected" page whose support ID
changes on every request. Its cited gazettes had been stored as those pages,
so they were reported as changed every day from 13 to 19 December 2026.
`bareUserAgentHosts` get exactly "Mozilla/5.0": labour.rajasthan.gov.in's
firewall refuses both ours and the whole browser string with a 730-byte
"This page can't be displayed" page. `legacyTlsHosts` (SIIDCUL, the Punjab
Assembly, labour.mp.gov.in, silpasathi.wb.gov.in) need TLS legacy
renegotiation, which Node refuses by default and browsers allow.
`lenientHttpHosts` are read with Node's lenient HTTP parser:
mptax.mp.gov.in's Oracle Application Server 10g writes chunk sizes with a
trailing space, which fetch rejects. Certificates are checked as usual for
all of these.

**Formats added in December 2026.** `wb-wages` is described under West Bengal above. `lb-content` reads the Labour Bureau's
content API (`lb-web-api/api/v1/public/content/document`, JSON): since
December 2026 labourbureau.gov.in is a single-page app whose every address
returns the same HTML shell, so the central sphere's VDA lists are watched
there, one link per file at the site's own View address
(`public/media/<uuid>?inline=1`). `raw-lines` compares a page's raw HTML
lines instead of its visible text, for data inside a script
(gad.ap.gov.in's holiday calendar). NIC's ASP.NET e-Gazettes (Jharkhand,
Bihar) open every file by postback, so they have no links: they are
watched as pages of notice subjects, new ones only (`allowEmpty`).
India Code moved to indiacode.gov.in in December 2026 and dropped the old
handles; Acts cited there point at the new bitstream addresses, compared
by text, since India Code stamps every download afresh. Hosts
that send their certificate without its intermediate get the intermediate in
`certs/` (DigiCert Global G2 for gad.ap.gov.in, GlobalSign GCC R46 OV and R3
DV for Karnataka's GST and DPAR sites and Jharkhand's e-Gazette and
Shramadhan, December 2026).

**Files that change on every request.** A document with `compare: "text"`
counts as changed only when its text layer changes: Himachal's Rajpatra
(`OPENFILE1.aspx`) builds each gazette PDF afresh, with the same text and a
new hash every day. A scan with no text layer is still compared by hash. A
document with `follow: "<pattern>"` sits behind a viewer page: the monitor
fetches the viewer, then the first link matching the pattern, and compares
that file. Madhya Pradesh's labour site shows each Act at `ImageShow.aspx`,
whose `ShowPDF.axd` link carries a one-time `recID` (an old link returns an
empty body), so the file has no lasting address. HTML pages are watched as
pages, never as documents: their date stamps, visitor counters and form
tokens change daily (Delhi's labour pages, the UP fee page), so `ignore`
drops those lines.

**The relay** (`relayHosts`): Punjab's state data centre (DGG&IT,
pblabour.gov.in) drops every TCP connection from the cluster's hosting
network (Tier4Cloud, 202.66.172.0/23), found on 19 October 2026 after three
days of timeouts; it answers Indian home connections and Cloudflare. From
22 October 2026 EPFO (403 from its CloudFront firewall), ESIC (timeouts),
Karnataka's Labour Commissioner and Welfare Board (TLS resets) and Haryana's
labour sites (timeouts) did the same; each loaded from a home connection and
through a test copy of the relay called from the cluster (26 October). ESIC
takes about 20 seconds a request from anywhere, and Haryana's file host
sometimes returns 522 through the relay, which the monitor's retry covers.
From 20 November 2026 Andhra Pradesh's document server (api.apfd.apcfss.in,
an nginx 403) refused the cluster while the site's app bundle still loaded,
so the listing stayed clean and only the cited files failed; on 29 November
it loaded from a home connection and through the relay from a cluster pod
with matching hashes. clc.gov.in (the Chief Labour Commissioner, the central
sphere's wage listing and three cited files) timed out on connect from a
`growth` pod on 29 November 2026, twice, while it loaded from a home
connection; it was added to the relay that day, before any morning run had
fetched it (the Worker deploy is needed before merge). A run of "failed" rows for one host while its listing
reads clean is this pattern: check from home, then add the host here.
On 19 December 2026 the pattern was wide: 35 more state hosts (West Bengal,
Tamil Nadu, Odisha, Tripura, Jharkhand, Rajasthan, Maharashtra's GST site,
Telangana's tax site, Gujarat and Punjab tax, Karnataka's KSAT, e-Karmika,
CEG and DPAR, J&K and others) timed out from the cluster for 7 to 11 days,
about 100 sources, while every one loaded from a home connection. Most were
reference watchers added in December, so they had never loaded from the
cluster. All went to the relay.
The first full run after that (19 December, 32 failed) showed the relay
itself is intermittent: probes from a cluster pod the same hour loaded ESIC,
Karnataka's rate sheets and welfare board and the Gujarat PT guide on one try
and got 522 or 525 on the next, and Andhra Pradesh's file server and EPFO
answered 403 to a burst and 200 shortly after. So relayed requests get their
own policy (`RELAY_FETCH` in monitor.mjs): up to 100 seconds a request (a
Cloudflare 522 arrives after 20 to 40), three tries 15 seconds apart, and a
403 retried too. When a host still answers 520–526 after every try, the
host breaker skips its other URLs for the run, as for a timeout, so a host
that is really down (West Bengal's comtax.wb.gov.in answered 522 every time)
costs one URL's retries, not all of them.
EPFO through Cloudflare also refuses the monitor's user agent, so it is in
`plainUserAgentHosts` too. The monitor fetches those hosts through `vayasya-fetch-relay`, a Cloudflare
Worker in `scripts/wage-monitor/relay/`: `GET /?url=<source>` with the
shared secret in `x-relay-secret`. It fetches only the hosts in its
`ALLOWED_HOSTS` (kept equal to `relayHosts` by a test), checks every redirect
against them, and bypasses Cloudflare's cache. The monitor uses it only when
`FETCH_RELAY_URL` and `FETCH_RELAY_SECRET` are set, so a local run fetches
directly. Which Cloudflare location serves the Worker matters: called from
the cluster it reaches Punjab, called from Delhi it timed out (522), so test
from the cluster. Deploy and rotate:

```sh
vayasya-infra/cloudflare/run npx wrangler@4 deploy -c scripts/wage-monitor/relay/wrangler.toml
# rotate: one new value into the Worker and into vayasya-infra's
# apps/compliance-monitor/overlays/growth/secrets.sops.yaml (FETCH_RELAY_SECRET)
vayasya-infra/cloudflare/run npx wrangler@4 secret put RELAY_SECRET -c scripts/wage-monitor/relay/wrangler.toml
```

**Internet Archive captures** (`web.archive.org/web/<timestamp>id_/…`): Andhra
Pradesh no longer hosts most of its minimum wage notifications (2006 to 2012);
the Internet Archive kept the department's own files. A fixed capture cannot
change, so the dataset cites it with `via`, our hosted copy is linked first,
and the monitor neither fetches it nor counts it as unwatched (`ARCHIVED`).

**Copies from third parties** (`via` on a source): where the state never
published the document and a compliance firm did, the dataset cites that
copy, says so in `via`, and the monitor watches the file but not the firm's
article page.

**Location pages** quote some rates in prose (the NCR and Bengaluru hubs).
`pnpm content:unit` fails if one of those figures is not a current rate in a
wage dataset or `statutory.ts`, so a revision cannot leave them behind.

None of Uttarakhand, UP, Delhi or Haryana levies Professional Tax (Punjab's
equivalent is its ₹200 development tax), so its sources only catch a
new levy if the labour department announces it. Uttar Pradesh's labour site
links few documents; its final OSH rules came out on another host. Treat a
quiet PT or UP topic as weak evidence, not proof nothing changed.

## When it alerts

**The notification hub** (`--notify hub`, the cluster's destination and the
default when `NOTIFY_URL` is set): a day's new events are one hub event per
state and topic ("Minimum wages · Uttarakhand", "EPF · all states", "Labour
Welfare Fund · Delhi"). A change is `compliance.source_changed`, a push and
an email; a source that stopped or started loading again is
`compliance.source_unreachable` / `compliance.source_recovered`, in the
morning digest. The push names the state, the topic and a count; the email
body is the Markdown detail (`renderTopicMessage` in `report.mjs`), ending
with what to do: open the documents, and if the figures changed, dispatch an
update PR (`src/content/wages/<state>.json` for wages,
`src/content/statutory.ts` for the rest). A failed run is
`compliance.monitor_failed`. It needs `NOTIFY_URL` and `NOTIFY_INGEST_SECRET`.
See `docs/notification-hub.md`.

Every event has a fingerprint kept in the snapshot (`state.hub.reported`) for
400 days and carried from run to run, so the same change is never sent twice;
the hub event's dedupeKey hashes the fingerprints, so a retried run is one
notification.

| Event | Meaning |
|---|---|
| A cited document changed | The file at a watched URL is not the one last seen. Size, pages and the text lines added and removed. |
| A listing changed | A document appeared on or left a page. New files are fetched and described (size, pages, lines with figures); a cited file that left the page is called out. |
| A page changed | Watched lines were added or removed (for example a new ESIC rate). |
| Not loaded for 3 days | A source failed on three separate India days with no successful load in between. One alert. |
| Loads again | A source that raised the 3-day alert loads again. Sent only once the hub has heard from the monitor. |
| Monitor failed | The run itself failed (a bad registry, a crash). One a day; the CronJob's logs have the detail. |

A response that is not the source counts as a failed load, not a change: an
HTML page where a PDF used to be, a listing with no document links or fewer
than half its earlier links, a page with none of its watched lines, or a
page with no text at all (even a lead page, which may otherwise be empty). So a
bad day on a government site does not report everything as removed and then
new.

## Watches for other people

`scripts/wage-monitor/watches.json` lists pages we watch for someone outside the company (`watches.mjs`). They are read in the same daily run but stay apart from everything else: a change is never a compliance alert or a GitHub issue, and no page of ours depends on it. Each watch that changed sends one branded email that day to the people who follow it.

- A page is a table with a document link in each row. A link not seen before is new. The same link with another title, date or size is updated. `hash` also downloads the matching files, so a calendar replaced at the same address is caught.
- `more` lists the next pages of a long list, so a few missed runs lose nothing. Rows that move to a later page or drop off are not reported.
- `match` and `ignore` (title patterns) keep a busy page to what the reader needs; without them every entry is reported. For the Delhi High Court that is holidays, vacations and sitting days: tried on the 239 notices of 16 January to 24 December 2026, 19 fit, on 15 days, so one or two emails a month and none of the exam results, vacancies and transfers.
- The first run records and sends nothing. A page that fails, or lists no documents, keeps its snapshot, and after three days it is a line in our own digest.

**To add one:** add it to `watches.json` (page addresses only, no names or email addresses: this repo is public). Then add its recipients to a JSON file outside the repo and run `pnpm windmill:deploy --enable-notify --watch-recipients=<file>`. The file replaces the whole list, so keep every watch in it. Delete it afterwards. **To stop one,** remove it from both.

For the Delhi High Court, holidays declared at short notice are on General Notices (`/web/public-notice`). Its Announcements page carries only the daily judgment lists.

## Listing checks: keeping a quiet page current

A wage page goes stale 14 days after the later of its expected revision and
its last check (`wageStatus` in `src/content/wages/index.ts`): the "may have
been revised" notice shows under the H1 (see "Dates in titles" below). A state
whose revision is overdue and unpublished (Delhi from 1 October 2026) would
hit that 14 days after every hand check, at the April and October search
peaks, although the monitor reads its listing every morning. So a clean
morning counts as a check (owner, 29 October 2026), with the honesty rule
that only a fetch that actually read the department's listing counts.

`checks.mjs` decides, per state, after each run. A state is **checked
clean** that day when:

- every wage-topic listing of the state (the registry's and the dataset's
  `listing` pages; not the leads) loaded today and passed the usual sanity
  checks (an empty or half-empty listing is a failed load);
- no link on those listings was first seen after the dataset's `checked.on`
  (the monitor keeps a `firstSeen` day per link in the snapshot, keyed by
  `linkKey`: the URL, or for Andhra Pradesh's bundle the path, so a new
  download host is not a new link); and
- every cited wage document last seen matches the `sha256` in the dataset.

Otherwise the state is **blocked**: it keeps its last clean day (that read
was true) and the reasons, and stays blocked until someone reads the new
document and records a newer `checked.on` (with a `verification` line), as
for any alert. A new link stays new after the alert: it is compared with the
hand check, not with yesterday. A lost snapshot, or the first run after this
was added (links without a `firstSeen`), counts every link as seen that day,
so each state needs one hand check before its listing checks count.

The record, per state `{ on, datasetCheckedOn, blocked? }`, is kept in the
snapshot (`checks`) and published after each run (not on a dry run) to
`cdn.vayasyaseva.com/monitor/wage-listing-checks.json` with the archive's R2
credentials. The wage pages (hub, states, VDA) fetch it when they regenerate
(`src/lib/wage-listing-checks.ts`, cached a day) and use `on` as the last
check only when its `datasetCheckedOn` is the build's own `checked.on`, it is
after the hand check and not in the future. The state page then adds "The
state's listing showed nothing new on <date>." under the H1, and the title
and H1 carry that month. If the file cannot be read, the pages fall back to
the hand check. `pnpm content:check` knows only the hand check, so its
"re-check before" warning assumes the monitor stops counting.

### Dates in titles

`titleDate` (`src/content/wages/index.ts`, owner, 19 November 2026) dates a
state page's title and H1:

- the month of the last check ("November 2026") while that check is in the
  current month and the page is not stale, so a monitor that reads the
  listing every morning keeps the month current;
- otherwise the year the rates were last confirmed ("2026"), stale or not.

A title never shows an earlier month, and never loses its year. Before this,
titles carried the month of the last check, which still said "October 2026"
in late November while every state waited for its first hand check after
the 4 November listing-check baseline. A stale page also dropped its date
altogether. Delhi went stale on 13 November and lost "2026" from its title,
and its average position fell from 8-12 to 23-37 that week. The hub and the
VDA tracker keep the latest confirmed year too; they used to drop it when
any one state went stale. The notice under the H1 is what says a page may be
out of date.

**GitHub issues** (`--notify github`): one open issue per state titled
`Wage monitor: <State> sources changed`, label `wage-monitor`, with hidden
fingerprints. The manual **Wage monitor** workflow uses this.

## Running it

```sh
pnpm wages:monitor --dry-run --notify hub     # fetch and compare; print the summary and the hub events it would send
pnpm wages:monitor --dry-run --only delhi     # one state (national sources are always checked)
pnpm wages:monitor --dry-run --save-state     # also save the snapshot
pnpm wages:monitor                            # notify: the hub if NOTIFY_URL is set, else GitHub
pnpm wages:monitor --notify github,hub        # both
```

The hub needs `NOTIFY_URL` (in the cluster
`http://windmill.growth.svc.cluster.local:8000/api/r/webhook/vspl-notify`)
and `NOTIFY_INGEST_SECRET` (from `growth/windmill-notify`; keep it in the
SOPS secret, not in git). GitHub needs `GITHUB_TOKEN` and
`GITHUB_REPOSITORY`.

`--state <file>` sets the snapshot (default `.wage-monitor/state.json`,
git-ignored; about 650 KB with every source). Exit 0 means the run
completed; 2 means the monitor failed. The snapshot is saved only after
every alert was sent, so a failed run reports again the next day.

Hosts are fetched in parallel, each host's URLs in turn, 45 seconds per
request with one retry; a host that does not answer at all fails its other
URLs at once. egazette.gov.in sends an incomplete certificate chain, so the
monitor trusts the two Let's Encrypt certificates in
`scripts/wage-monitor/certs/` (the YR1 intermediate and Root YR cross-signed
by ISRG Root X1), and pblabour.gov.in and psdt.punjab.gov.in omit their
intermediates, so it also trusts Sectigo Public Server Authentication CA DV
R36 and GeoTrust TLS RSA CA G1 from the same folder, and
commercialtax.gujarat.gov.in omits Entrust OV TLS Issuing RSA CA 2;
mptax.mp.gov.in omits GeoTrust EV RSA CA G2 and manipurgovtpress.nic.in
SSL.com TLS Issuing RSA CA R1 (1 Dec 2026), both from the issuers' own AIA
addresses. www.labour.gov.in refuses descriptive user agents and ascent-hr.com
answers them with an empty page (since 18 October 2026), so both get a plain
one (`plainUserAgentHosts`).

## Where it runs

A Kubernetes CronJob in the `growth` namespace, `vayasya-infra`
`apps/compliance-monitor`: daily at 07:00 IST, from India, close to the
sources. Each run clones this public repository's `main` (so a merged change
to the registry or code takes effect the next morning), runs
`scripts/wage-monitor/index.mjs` with Node 24, and keeps the snapshot on a
small volume. It runs `--notify hub` and posts to the hub's ingest route
over cluster DNS (Windmill's network policy admits `app: compliance-monitor`).
Run it now:

```sh
kubectl -n growth create job --from=cronjob/compliance-monitor compliance-monitor-now
kubectl -n growth logs -f job/compliance-monitor-now
```

The **Wage monitor** GitHub workflow is a manual fallback with its own
snapshot in the Actions cache; it reports to GitHub issues.

## Our copies of the documents

Government portals move, replace and drop files, so we keep our own.

- **Hosted copies.** Every document a wage page cites is hosted at
  `cdn.vayasyaseva.com/sources/<state>/<id>-<sha8>.pdf`, compressed
  (grayscale, 120 dpi, JPEG quality 60: Hindi scans stay comfortably readable
  at about a tenth of their size), and the pages link it first, with the
  original beside it. `scripts/wage-monitor/host-copies.mjs` checks each file
  against the dataset's `sha256`, compresses it, uploads it and writes `copy`
  and `copyKb` back. Run it in each update PR after adding a source:

  ```sh
  ../vayasya-infra/cloudflare/run env CLOUDFLARE_ACCOUNT_ID=3f03827748ac33418f1176adaa436f26 \
    node scripts/wage-monitor/host-copies.mjs
  ```

- **Originals.** The bytes as retrieved sit beside them at
  `sources/original/<sha256>.pdf`, one object per hash, never overwritten.
  The daily run stores every PDF it fetches there (`archive.mjs`), cited or
  newly listed, once `R2_ARCHIVE_ACCOUNT_ID`, `R2_ARCHIVE_BUCKET` (`cdn-vspl`),
  `R2_ARCHIVE_ACCESS_KEY_ID` and `R2_ARCHIVE_SECRET_ACCESS_KEY` are set; the
  summary says how many it checked and stored. `r2.mjs` signs the requests
  itself, since the CronJob runs Node with no packages.

## Adding a state or a source

1. Add the state's wage dataset (`src/content/wages/<state>.json`) and its
   employer dues (`src/content/statutory.ts`); cited documents are watched
   automatically once listed.
2. Add the state to `scripts/wage-monitor/sources.json`: its wage listing
   pages (every `listing` the dataset uses), and at least one source each
   for `pt`, `lwf` and `licence`. Add every new document `statutory.ts`
   cites under the state's or `national`'s `documents`.
3. Host our copies (`host-copies.mjs`, above).
4. Run `pnpm content:unit` and `pnpm wages:monitor --dry-run --only <state>`
   and check each source finds what you expect. After merge, the next
   morning's run records the new listings as a baseline.

The reference pages beyond the wage states (1 Dec 2026): Professional Tax
in every state that levies it (`src/content/pt`), the Labour Welfare Fund
pages (`src/content/lwf`) and the holiday pages (`src/content/holidays`) cite
documents of states with no wage dataset. Those sit under the registry's
`reference` key, by topic (`pt`, `lwf`, `holidays`):

- `documents`: every file those pages cite (the coverage check fails until a
  new one is here, and it must be https);
- `listings` and `pages`: where a NEW notification would first appear: each
  state's tax or welfare board notifications page, and each government's
  holiday orders page. A web page is watched as a `page` by its own lines,
  not as a `document`: its form tokens change its hash on every request. An
  error page sent with a 200 counts as a failed load. A new matching link or line alerts like a wage
  listing. Wage states keep their own PT and LWF watchers under
  `states.<slug>`.

Not machine-watchable on 1 Dec 2026, so checked by hand: Manipur and Sikkim
PT (a search form; a self-signed certificate), Maharashtra and West Bengal
LWF (pages rendered in the browser or from an API), and the holiday orders
of the central government, Uttarakhand, Karnataka, Andhra Pradesh and
Maharashtra (script-rendered sites, search forms, a broken certificate).

Pages that need a person anyway: each reference page carries the date it was
checked. `scripts/lib/reference-freshness.mjs` lists the ones unchecked for
180 days, and holiday pages still without the year's list once the year has
begun; `content:check` warns (C15), and on Mondays the monitor sends the same
list to the hub as `compliance.recheck_due` (the daily digest email).

Sources are public government pages, and the leads public pages of
compliance firms. The registry and the messages hold URLs, document titles
and the text of public orders only.

## The data files

The same datasets are served as data, free to use with attribution (owner,
29 November 2026). They are static files, not an API: they change with a
deploy that changes a dataset or the registry, so they stay out of the
OpenAPI document (which covers the submission routes and their contracts)
and are listed in llms.txt, llms-full.txt and the hub's JSON-LD (a Dataset
whose parts are the state pages' Datasets) instead.

| File | What |
|---|---|
| `/en-in/minimum-wages/<state>/rates.json`, `rates.csv` | A state's current rates, one record per rate, with its citation |
| `/en-in/minimum-wages/rates.json`, `rates.csv` | Every published jurisdiction's records (the same shape, each with its own `cite`), and in JSON the hub's citation, the oldest and latest checks and each jurisdiction's page, files, check and next expected revision |
| `/en-in/minimum-wages/changes.json`, `changes.xml` (Atom) | One entry per revision, newest first, from each table's current rates and its `history` |

Only jurisdictions the hub lists (published in English) are in the files
across states. Every file sends `Link: <page>; rel="cite-as"` (the state
page, or the hub) and is cached for an hour at the edge.

A revision is a set of periods of one jurisdiction that start on the same
day under the same instrument. For an earlier period the instrument is the
history entry's `source`. For the rates in force it is the table's first
source, unless that one already fixed an earlier period or predates it (a
basic-rate notification under a newer VDA order, as in Uttarakhand); then it
is the table's newest source, leaving out corrigenda (`currentInstrument` in
`src/lib/wage-feeds.ts`). `change` is `vda` when the instrument is an
allowance order (its title begins with a dearness allowance, a special allowance (Gujarat) or the cost of
living index), and `rates` otherwise, read as "Rates revised" with the
notification: the data does not say more. Fetches are counted as
`data_fetch` (docs/marketing-stack.md).
