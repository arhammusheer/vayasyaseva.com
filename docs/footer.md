# The footer

One template (`src/components/layout/footer.tsx`), three plans: business, resources, jobs. Set by the owner, 22 December 2026, after the old footer had grown one link at a time.

## The template

| Part | Job |
|---|---|
| Brand | The logo, one line on who we are for this reader, and how to reach us |
| Columns | What this reader looks for next. One column follows the page |
| Doors | One line to each of the other two sections |
| Legal | Company name, CIN, GSTIN, privacy, terms |

## Who gets what

| | Business | Resources | Jobs |
|---|---|---|---|
| Reader | A plant or office that needs workers | HR and payroll staff checking a rate or a rule | A job seeker |
| Phone | Yes | Yes (never on Privacy and Terms) | Never |
| Columns | Services, Company, Locations | This state, By state, Same in every state, Tools | Jobs, Jobs for, Places |
| Follows the page | A region's page lists its industrial areas | A state's page lists that state's other topics | None |
| Follows the visitor | Their region's areas once we are sure of it, else their region first; their state's wages; "Jobs in" their place | Their state's topics on pages about no state; "Need workers in" their state; "Jobs in" their place | Their place and their work on top; Apply opens their place's form |
| Doors | Resources, Jobs | Manday rate, Jobs | For businesses |
| Extra in the legal row | LinkedIn, company profile, Brand, For AI assistants | About us | None |

## Rules

- A link earns its place by a reader's need, or because the page has few other links to it.
- Never list another section's topics. Its door is enough.
- The column that follows the page (`footer-place.tsx`) is how area and state pages link to their neighbours. Do not add a list of all of them.
- The page comes before the visitor, and the visitor before the general version. With no signal, and for search engines, the footer is the general one.
- No market is singled out. The order is fixed, and the visitor's own market moves to the front.
- Jobs places are named in full ("Jobs in Haridwar", `JOBS_AREA_LABEL`): the link says what the page is.
- The footer does not replace links in the page text. State pages link to the state's other topics and to nearby states above the sources (`src/content/registry/state-topics.ts`).
- Jobs: no link to fees or fraud pages. Places are one row that opens on a phone.
- Registered address: Privacy and Terms only.
