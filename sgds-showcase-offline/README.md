# SGDS Component Showcase: offline version

One page that shows every component in
[GovTechSG/sgds-web-component](https://github.com/GovTechSG/sgds-web-component/tree/master/src/components).
No React and no build step.

This version bundles SGDS in `vendor/sgds/`, so it works without internet.
For the version that loads SGDS from the jsDelivr CDN, see [`../sgds-showcase-cdn/`](../sgds-showcase-cdn/).

## Run

Open `index.html` in a browser. Or serve the folder:

    npx serve .        # or: python3 -m http.server

## Files

| File | Purpose |
|------|---------|
| `index.html` | All 51 component demos, one `<section>` each |
| `css/showcase.css` | Page layout only (index, demo boxes, code viewer). Uses SGDS tokens such as `--sgds-bg-default` so it follows day/night themes |
| `vendor/sgds/` | Local copy of SGDS v3.33.0 (see below) |
| `js/showcase.js` | Small helpers: builds the left index and filter, "View code" and copy, night-mode switch, opens the modal, drawer and toast demos |

SGDS v3.33.0 is bundled in `vendor/sgds/`, so the page needs no CDN and works offline.
Only the sample photos in a few card and avatar demos come from the internet.

```
vendor/sgds/
├── index.umd.min.js      all components
├── LICENSE.txt           SGDS MIT licence
├── themes/  day.css  night.css  root.css  responsive.css  deprecated.css
└── css/     sgds.css  reboot.css  grid.css
```

The CSS files `@import` each other by relative path, so keep them in this layout.

### Upgrading SGDS

Inside `sgds-showcase-offline/`:

    npm pack @govtechsg/sgds-web-component@<version>
    tar xzf govtechsg-sgds-web-component-<version>.tgz
    cp package/index.umd.min.js package/LICENSE.txt vendor/sgds/
    cp package/themes/{day,night,root,responsive,deprecated}.css vendor/sgds/themes/
    cp package/css/{sgds,reboot,grid}.css vendor/sgds/css/
    rm -rf package govtechsg-sgds-web-component-*.tgz

Then update the version badge in `index.html`.

## Notes

- **Avatar** and **Status Dot** are on the GitHub `master` branch but not in any npm release yet
  (checked up to 3.33.1-rc.0). Their sections hold the correct markup and will render after an upgrade.
- Night mode adds the `sgds-night-theme` class to `<html>`.
- Known library quirk in 3.33.0: a `checked` `<sgds-checkbox>` inside `<sgds-checkbox-group>` throws on load,
  so the group demo starts unchecked.
