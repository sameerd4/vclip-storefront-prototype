# VClip Storefront Prototype

A no-build, interactive storefront prototype for curated drone-footage packages.

## Included

- Search-first landing page
- Circular category rail inspired by stock-footage discovery UX
- Package cards, favorites, filters, and sorting
- Package detail page with a large preview stage and purchase panel
- Included-clip grid with a lightbox
- Responsive desktop and mobile layouts
- Your supplied San Francisco aerial imagery
- Zero npm dependencies and zero build step

## Open it

### One click on macOS

Double-click `START_VCLIP.command`.

### Terminal

```bash
cd /path/to/vclip-storefront-prototype
python3 -m http.server 4173
open "http://localhost:4173/#/"
```

Stop the server with `Control-C`.

## Routes to try

```text
#/                                      Home
#/search?q=golden%20hour                Search results
#/package/san-francisco-golden-hour     Package detail
```

## Prototype scope

This version is deliberately plain HTML, CSS, and JavaScript so the visual direction can be judged immediately. Once the look and navigation feel right, the component model can be moved into Next.js and connected to real package metadata, web preview videos, Stripe checkout, and signed master downloads.
