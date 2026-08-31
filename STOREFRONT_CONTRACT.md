# VClip storefront data contract v1

`data/storefront.json` is the only content dependency the frontend needs. It is deliberately smaller than the private VClip catalog.

## Top level

```json
{
  "schemaVersion": 1,
  "brand": {
    "name": "VClip",
    "eyebrow": "Independent aerial archive · Bay Area",
    "headline": "Finish the project.",
    "subhead": "...",
    "contactEmail": "",
    "inquiryEndpoint": ""
  },
  "collections": []
}
```

## Collection

```json
{
  "id": "sf",
  "slug": "san-francisco",
  "title": "San Francisco",
  "eyebrow": "The city collection",
  "statement": "...",
  "countLabel": "37 canonical masters",
  "scopeLabel": "SF only",
  "accent": "sun",
  "featuredLabel": "Mission Bay · Downtown · Waterfront",
  "proof": ["4K masters"],
  "images": [
    {"src":"/previews/...jpg","alt":"...","position":"50% 50%"}
  ],
  "clips": []
}
```

A collection should provide at least three presentation images.

## Public clip

```json
{
  "id": "VCLIP_...",
  "title": "Mission Bay warm light",
  "area": "Mission Bay",
  "daypart": "Evening",
  "orientation": "Landscape",
  "duration": "0:08",
  "image": "/posters/VCLIP_....jpg",
  "posterUrl": "/posters/VCLIP_....jpg",
  "previewUrl": "/previews/VCLIP_....mp4",
  "position": "50% 50%"
}
```

`previewUrl` is optional. When absent, the interface uses the poster/still. This lets the frontend ship before the preview-transcode layer is complete.

## Private fields that must never appear

Do **not** publish:

- filesystem master/source paths
- precise/private GPS
- original media filenames when they are not intended for customers
- SHA-256 values unless there is a specific public use
- API keys or model prompts/reasoning
- internal QC notes
- unpublished rights evidence

## Pipeline bridge

The current stock pipeline already has the major source layers: immutable clip identity, rendered-master metadata, frozen collections, package releases, public metadata validation, and visual enrichment. The remaining bridge should compile the approved SF/Bay Area release state into this storefront contract and generate web-safe poster/preview assets.
