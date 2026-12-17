# DesignSystem

Design systems, an AI design buddy that works with them, and the designs it produces.

| Folder | What's in it |
|---|---|
| [`design-systems/`](design-systems/) | One folder per design system. Currently: [SGDS](design-systems/sgds/) (Singapore Government Design System) |
| [`design-buddy/`](design-buddy/) | Design Buddy, a Claude plugin that designs, codes, checks, fixes and hands off screens against SGDS v3, WCAG 2.2 AA, the Digital Service Standards (DSS, under IM8), SS 618 and UX rules |
| [`designs/`](designs/) | Designs and prototypes made with Design Buddy, one folder per project |

## Adding a design system
1. Create `design-systems/<name>/` with a `README.md`: version, sources, Figma link and licence.
2. Add its showcase or token files there.
3. If Design Buddy should check against it, add a rule file under `design-buddy/skills/buddy-rulebook/references/` and list it in the rulebook's `SKILL.md` and `sources.md`.

## Adding a design
Create `designs/<project>/` with `README.md`, `prototype/` and `screenshots/`. See [designs/README.md](designs/README.md).

## Installing Design Buddy
Zip the plugin folder and add it in Claude (Explore › Plugins, if your organization allows plugins):

```bash
cd design-buddy && zip -r ../design-buddy.plugin . -x "*.DS_Store"
```

All prototypes use fictional data and are labelled as prototypes. They are not live government services.
