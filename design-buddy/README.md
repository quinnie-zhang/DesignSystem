# Design Buddy (v0.2.1, phase 1)

Helps Singapore Government design teams design, code, check, fix and hand off digital services that follow:

- **SGDS v3** — Singapore Government Design System (`@govtechsg/sgds-web-component`)
- **WCAG 2.2 Level AA**
- **Digital Service Standards (DSS)**, part of IM8
- **UX heuristics and content design**

Target build platform: **OutSystems Developer Cloud (ODC)**. Power Apps is planned for a later phase.

## Skills

| Skill | Use it to |
|---|---|
| `/design-buddy:code` | Turn a user story, brief or screenshot into a compliant HTML/CSS prototype using SGDS components and tokens |
| `/design-buddy:verify` | Check a screenshot, HTML file or Figma link against the rulebook |
| `/design-buddy:fix` | Generate a corrected version with a change log |
| `/design-buddy:report` | Produce a shareable compliance report (scorecards, findings, WCAG matrix, DSS checklist) |
| `/design-buddy:odc-handoff` | Package a prototype for ODC developers: theme CSS, build map, acceptance criteria |
| `buddy-rulebook` | Shared rules used by all skills (loaded automatically) |
| `sgds-*` (13 skills) | GovTech's official SGDS skills, bundled: components, tokens, utilities, layouts, templates, forms, writing |

Typical flow: **user story → code → verify → fix → (test with users) → report → odc-handoff**

## Rulebook

Version **1.1 (December 2026)**, in `skills/buddy-rulebook/references/`, grouped by category:
- **INTL** `intl/wcag22-aa.md`: the 55 WCAG 2.2 A/AA criteria (12 Dec 2024 version), mapped to DSS IDs
- **SG** `sg/dss-controls.md`: DSS BD, TL, TX, PR, UU controls (DSS control catalog)
- **SG** `sg/dss-profiles.md`: control levels 0/1/2 for High Impact (≥1M visits a year) and Others
- **SG** `sg/ss618-older-adults.md`: older-adult checks OA-1 to OA-10, based on SS 618:2016 themes (advisory)
- **SG** `sg/im8-notes.md`: IM8 context, AI-use rules, IM8 Reform security catalog pointer
- **SGDS** `sgds/sgds-rules.md`: what to check for SGDS 3.34.0 use
- **UX** `ux/ux-heuristics.md`: usability, content and form rules
- `severity.md`: severity levels, scoring and verdicts
- `sources.md`: every source, with its version, date and URL

**Owner:** assign one person to keep the rulebook current. When SGDS, the DSS or WCAG changes, update the reference file, bump the rulebook version in `buddy-rulebook/SKILL.md`, and re-share the plugin.

## Scripts
- `skills/code/scripts/build_sgds_css.sh` — compiles one static stylesheet (SGDS tokens + foundation + only the `sgds:` utilities used) for prototypes and the ODC theme. Needs Node/npm.
- `skills/verify/scripts/html_audit.py` — static HTML checks (labels, alt text, landmarks, mandatory SGDS chrome, hardcoded colours, inline styles…) and a contrast-ratio helper. Python 3, standard library only.

## Limits
- Results are an **AI-assisted pre-implementation design check**, not a certified accessibility audit or DSS sign-off.
- Keyboard behaviour, focus, screen-reader output and performance need the built product: use automated scanning (e.g. Oobee), manual assistive-technology testing, and usability testing with representative users.
- Use dummy data only; follow IM8 and your agency's AI-use policy.

## Bundled third-party content
The `sgds-*` skills are copied unchanged from GovTech's `sgds-web-component` repository (v3.34.0, https://github.com/GovTechSG/sgds-web-component), MIT License; see `licenses/SGDS-MIT-LICENSE.txt`. To refresh them, copy `skills/` from a newer release of that repository.
