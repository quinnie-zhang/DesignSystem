# SGDS Component Showcase: CDN version

One page that shows every component in
[GovTechSG/sgds-web-component](https://github.com/GovTechSG/sgds-web-component/tree/master/src/components).
No React and no build step.

This version loads SGDS from the jsDelivr CDN, so it needs internet.
For the version that works offline, see [`../sgds-showcase-offline/`](../sgds-showcase-offline/).

## Run

Open `index.html` in a browser. Or serve the folder:

    npx serve .        # or: python3 -m http.server

## Files

| File | Purpose |
|------|---------|
| `index.html` | All 51 component demos, one `<section>` each |
| `css/showcase.css` | Page layout only (index, demo boxes, code viewer). Uses SGDS tokens such as `--sgds-bg-default` so it follows day/night themes |
| `js/showcase.js` | Small helpers: builds the left index and filter, "View code" and copy, night-mode switch, opens the modal, drawer and toast demos |

SGDS is loaded from jsDelivr, pinned to **v3.33.0**:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@govtechsg/sgds-web-component@3.33.0/themes/day.css" />
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@govtechsg/sgds-web-component@3.33.0/themes/night.css" />
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@govtechsg/sgds-web-component@3.33.0/css/sgds.css" />
<script src="https://cdn.jsdelivr.net/npm/@govtechsg/sgds-web-component@3.33.0/index.umd.min.js"></script>
```

To upgrade, change `3.33.0` in the four URLs in `index.html`.

## Notes

- **Avatar** and **Status Dot** are on the GitHub `master` branch but not in any npm release yet
  (checked up to 3.33.1-rc.0). Their sections hold the correct markup and will render after an upgrade.
- Night mode adds the `sgds-night-theme` class to `<html>`.
- Known library quirk in 3.33.0: a `checked` `<sgds-checkbox>` inside `<sgds-checkbox-group>` throws on load,
  so the group demo starts unchecked.
