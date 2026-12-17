# design-prototype

Design systems and the designs made with them.

| Folder | What's in it |
|---|---|
| [`design-systems/`](design-systems/) | One folder per design system. Currently: [SGDS](design-systems/sgds/) (Singapore Government Design System) |
| [`designs/`](designs/) | Designs and prototypes made with Claude and Design Buddy, one folder per project |

Design Buddy, the Claude plugin that creates and checks these designs, lives in its own private repo: `quinnie-zhang/design-buddy`.

## Adding a design system
1. Create `design-systems/<name>/` with a `README.md`: version, sources, Figma link and licence.
2. Add its showcase or token files there.
3. If Design Buddy should check against it, add a rule file in the design-buddy repo (`skills/buddy-rulebook/references/`) and list it in the rulebook's `SKILL.md` and `sources.md`.

## Adding a design
Create `designs/<project>/` with `README.md`, `prototype/` and `screenshots/`. See [designs/README.md](designs/README.md).

All prototypes use fictional data and are labelled as prototypes. They are not live government services.
