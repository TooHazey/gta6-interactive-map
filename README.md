# Leonida Explorer — GTA VI Interactive Map

A fan-made, community-driven interactive map and discovery tracker for Grand Theft Auto VI.

**Live site:** https://toohazey.github.io/gta6-interactive-map/

## Current features

- Leaflet-powered pan and zoom map using community map artwork.
- Search locations, regions and descriptions.
- Category filters and location directory.
- Selectable markers with location details and data-status labels.
- Personal discovery checklist with completion percentage.
- Progress saved locally in the browser with localStorage.
- Hide already-found locations and reset map view.
- Responsive desktop and mobile layouts.
- Full details mode (spoilers are not hidden).

## Map data and verification

The starter dataset intentionally contains broad region anchors rather than fabricated mission, collectible or vehicle coordinates. Each entry has a status field. A broad place name being confirmed does not make the pin's exact pixel position authoritative.

When adding a discovery, include:
- A stable unique `id`
- `name`, `category`, `x`, `y`
- `region` and a concise `description`
- `status` (`confirmed` or `unverified`)
- `notes` with a source or explanation

Use only `region`, `mission`, `secret`, `vehicle`, `collectible`, or `activity` categories unless the interface is updated to support more.

## Local development

This is a static website. Open `index.html` in a browser or serve the folder with any static web server. Leaflet and map artwork load from external URLs, so an internet connection is required for the full map experience.

## Publish with GitHub Pages

In the repository settings, open **Pages** and select **Deploy from a branch**, branch **main**, folder **/(root)**. The site should then be available at the live URL above. GitHub Pages publication is separate from committing these files.

## Roadmap

- Evidence/source links and contributor attribution per location.
- User-submitted discoveries with moderation.
- Vehicle and mission databases.
- Custom marker icons and map layers.
- Import/export personal completion progress.
- Region-specific completion and route planning.

## Disclaimer

This is an independent fan project and is not affiliated with, endorsed by, or sponsored by Rockstar Games or Take-Two Interactive. Grand Theft Auto and related marks belong to their respective owners. Map artwork is loaded from a third-party community source; replace it with artwork you have permission to use if needed.

## Expanded community systems

The site now includes the foundations for the six requested systems:

1. **Leonida geography:** the community map-art overlay remains the visual base. A toggleable GeoJSON layer is wired for roads, waterways, bridges and district boundaries. Its initial dataset is deliberately empty until geometry can be sourced and checked.
2. **Vehicle database:** `explorerDatabase.vehicles` supports vehicle type, region, map coordinates, descriptions, evidence and review status.
3. **Mission database:** `explorerDatabase.missions` supports main/side mission classification, region, map position, walkthrough and evidence.
4. **Collectibles:** `explorerDatabase.collectibles` supports collectible types, discovery steps, evidence and location tracking.
5. **Secrets:** `explorerDatabase.secrets` supports mystery / Easter egg entries, prerequisites, discovery details and evidence.
6. **Community submissions:** use **Submit discovery** in the website. It opens a pre-filled GitHub issue for review; submissions are not automatically published.

### Adding verified database entries

Add entries to the appropriate array in `explorer-data.js`. Use a stable unique ID, supported category, map pixel coordinates, a concise description, evidence URL and status. The map loads these arrays into its searchable marker directory.

### Geography layer

Add GeoJSON features to `map-features.geojson.js` as LineString or MultiLineString features. Set `properties.kind` to `road` or `water` for the included styling. Do not add guessed geometry as confirmed roads or waterways.

### Community moderation

New reports should be reviewed before being copied into the public data files. The issue template at `.github/ISSUE_TEMPLATE/discovery.yml` requests category, region, discovery steps and evidence. Reviewers should check coordinates and avoid duplicate entries.

**Important:** the new database collections and map-layer pipeline are ready, but the repository does not yet contain a verified full road network, detailed district polygons, or confirmed individual vehicle / mission / collectible / secret entries. These should be populated from reliable community mapping and evidence rather than invented.
