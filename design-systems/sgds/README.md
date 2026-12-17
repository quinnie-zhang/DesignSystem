# SGDS — Singapore Government Design System

| | |
|---|---|
| Package | `@govtechsg/sgds-web-component` |
| Version used by Design Buddy | 3.34.0 (December 2026) |
| Version used by the showcase | 3.33.0 (see [showcase/README.md](showcase/README.md)) |
| Source and agent skills | https://github.com/GovTechSG/sgds-web-component (MIT) |
| Documentation | https://www.designsystem.tech.gov.sg/ |
| Figma UI kit | https://www.figma.com/design/ODMmF73pUDBrtH3sNjMM5U/ |

## Contents
- [`showcase/`](showcase/): one page that shows every SGDS component, HTML/CSS only.

## How Design Buddy uses SGDS
Design Buddy lives in the private `quinnie-zhang/design-buddy` repo:
- GovTech's 13 SGDS agent skills are bundled unchanged in `skills/sgds-*`, so component and token names come from the source.
- The rules to check are in `skills/buddy-rulebook/references/sgds/sgds-rules.md`.
- Prototypes compile only the `sgds:` utility classes they use, with `skills/code/scripts/build_sgds_css.sh`.

## Upgrading
Bump the version in the showcase URLs and in this table, and in the design-buddy repo's `skills/buddy-rulebook/references/sources.md`. To refresh the bundled skills, copy `skills/` from the new release of the SGDS repository.
