# VClip Storefront

A polished, dependency-free frontend for VClip's direct-licensing business-card experience.

## Product shape

The public site is intentionally simple:

- **San Francisco** — the focused city collection.
- **Bay Area** — the broader regional collection.
- **Custom footage** — a direct brief when the archive does not contain the shot.
- **License inquiry** — no fake checkout; selected preview shots travel into the inquiry.

The frontend is finished around a small public catalog contract. The private VClip pipeline remains responsible for deciding which masters are publishable and for generating customer-safe preview assets/metadata.

## Run locally

```bash
python3 -m http.server 4173
open "http://localhost:4173/#/"
```

or double-click `START_VCLIP.command` on macOS.

## Checks

```bash
npm test
npm run build
```

There are no npm runtime dependencies. `npm run build` validates `data/storefront.json` and creates `dist/`.

## Routes

```text
#/                              Home
#/collection/san-francisco      San Francisco collection
#/collection/bay-area           Bay Area collection
```

## Backend integration

Replace `data/storefront.json` with a generated public catalog using the schema documented in `STOREFRONT_CONTRACT.md`. A clip can optionally provide `previewUrl` and `posterUrl`; the UI automatically switches from still-image preview to real video when `previewUrl` exists.

The inquiry form supports three modes, in order:

1. `brand.inquiryEndpoint` — POST JSON directly to a backend.
2. `brand.contactEmail` — open a prefilled `mailto:` draft.
3. Neither configured — copy a complete inquiry to the clipboard for development/testing.
