# Bus Driver's Vocational Licence (BDVL): Malaysian driver application

**User story:** A local bus company applies for a Bus Driver's Vocational Licence for a Malaysian driver who holds a Work Permit. An LTA officer reviews the application on a dashboard and approves it, asks for more information, or rejects it.

| | |
|---|---|
| Design system | SGDS 3.34.0 |
| Made with | Design Buddy v0.2.1 (`code` skill), rulebook v1.1 |
| Date | 17 December 2026 |
| Data | Fictional. Every page shows a "Prototype" notice |

## Run it
Open `prototype/company-apply.html` or `prototype/officer-dashboard.html` in a browser. Both use `prototype/bdvl.sgds.css`, and load SGDS components from jsDelivr (pinned to 3.34.0).

## Screens
| File | What it shows |
|---|---|
| `company-apply.html` | Before you start (eligibility, documents, time, fee), a 4-step form (driver details, licence and work pass, documents, review), confirmation with reference number and next steps |
| `officer-dashboard.html` | Summary counts, searchable and filterable review queue, review drawer with eligibility checks, details, documents and a decision (approve, request info, reject with confirmation) |

## Requirements used
From LTA's public BDVL guidance (GoBusiness and OneMotoring, retrieved December 2026): valid Class 3/3A Singapore licence held continuously for at least 1 year; LTA medical examination and background checks; for Work Permit holders, a Work Permit stating "Bus Driver" (or Bus Captain), an employment letter, or the MOM in-principle approval letter.

## Checks run
- Design Buddy HTML checker: 0 findings on both pages.
- Rendered in headless Chrome at 1280 px and 375 px: no horizontal scroll, no console errors.
- Flows clicked through: empty-step validation and error summary, valid step 1 → step 2, officer reject → confirm → status and counts update.
- Not yet run: full `verify` report, screen-reader pass, keyboard pass on the drawer and modal.

## Assumptions and open questions
- The company applies on the driver's behalf and logs in with Corppass. The live BDVL process starts on GoBusiness; confirm where this flow sits.
- Fee and processing time are placeholders: "[To confirm with LTA]".
- Is the officer dashboard an internal system (no Official Government Banner needed) or a .gov.sg page?
- Which DSS profile applies: High Impact or Others?
