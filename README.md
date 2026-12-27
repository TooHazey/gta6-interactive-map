# Leonida Explorer — GTA VI Interactive Map

A fan-made, community-driven interactive map and discovery tracker for Grand Theft Auto VI.

**Live site:** https://toohazey.github.io/gta6-interactive-map/

## Current features

- Leaflet-powered pan and zoom map using live Open GTA 6 Map tiles (CC BY 4.0).
- Search locations, regions and descriptions.
- Category filters and a searchable directory for 11,000+ community map records.
- 1,008 vehicle/spawn records, 3,871 collectible records and 332 Easter-egg records in the imported community dataset.
- 6,337 road segments, district outlines and 102 named area labels/approximate area-centre markers.
- A 91-mission, five-chapter story journal with locally saved completion tracking and chapter walkthrough references.
- Selectable markers with location details and data-status labels.
- Personal discovery checklist with completion percentage.
- Progress saved locally in the browser with localStorage.
- Hide already-found locations and reset map view.
- Responsive desktop and mobile layouts.
- Full details mode (spoilers are not hidden).

## Map data and verification

The map loads the Open GTA 6 Map community dataset at runtime: 10,240 mapped records plus 1,019 named places. Its coordinates, road network, district polygons and category data are credited to the upstream project. Records are labelled as community mapped unless the source specifically marks them official or verified. A community-mapped point is not automatically confirmed in-game.

When adding a discovery, include:
- A stable unique `id`
- `name`, `category`, `x`, `y`
- `region` and a concise `description`
- `status` (`confirmed` or `unverified`)
- `notes` with a source or explanation

Supported interface categories include districts/regions, missions, secrets, vehicles, collectibles, activities, crime, and places/interiors.

## Local development

This is a static website. Open `index.html` in a browser or serve the folder with any static web server. Leaflet, the live map tiles and community datasets load from external URLs, so an internet connection is required for the full map experience.

## Publish with GitHub Pages

In the repository settings, open **Pages** and select **Deploy from a branch**, branch **main**, folder **/(root)**. The site should then be available at the live URL above. GitHub Pages publication is separate from committing these files.

## Roadmap

- Expand district boundaries beyond the currently published outline polygons.
- Add native, original step-by-step walkthroughs to the 91-mission journal.
- Add import/export and cross-device sync for personal completion progress.
- Add regional completion and route planning.

## Disclaimer

This is an independent fan project and is not affiliated with, endorsed by, or sponsored by Rockstar Games or Take-Two Interactive. Grand Theft Auto and related marks belong to their respective owners. Map artwork is loaded from a third-party community source; replace it with artwork you have permission to use if needed.

## Expanded atlas systems

### Live community map data

The map uses the public data feed from [Open GTA 6 Map](https://github.com/fbritoferreira/gta6), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The map keeps the attribution visible. Data is loaded from the upstream project's published JSON files and map tiles, so new upstream records can appear without copying a multi-megabyte database into this repository.

At the current upstream snapshot, the imported data contains:
- 10,240 location records plus 1,019 named places.
- 1,008 vehicle / standout-vehicle records.
- 3,871 collectible records across the imported collectible types.
- 332 secrets and Easter-egg records.
- 6,337 road line segments.
- 10 published district outline polygons and 102 distinct named area labels in the point data.

The 102 area markers are approximate centres calculated from mapped points, not official district centroids. The upstream project currently publishes only 10 district outline polygons; full boundary coverage for every named area is still an open task. Likewise, mapped vehicle records are community records, not a guarantee that every entry is a unique vehicle model or guaranteed spawn.

### Mission journal

The file missions.js contains a 91-entry story checklist across five chapters. Completion is saved locally in the browser. Each chapter links to an external full walkthrough reference. The journal is a mission index and progress tracker; it does not reproduce third-party walkthrough text. Optional side missions and map-based mission triggers are also surfaced where the community location dataset provides them.

### Map layers and data confidence

- The map uses the upstream 1024 × 1024 map coordinate system and live night tiles.
- Road line geometry and district polygons are loaded from the upstream community dataset.
- Markers distinguish vehicles, collectibles, secrets, activities, crime, places, missions and area labels.
- Community records remain labelled as community mapped / requiring in-game verification unless the source explicitly provides a stronger confidence status.
- The roads and district overlay can be toggled from the map controls.

### Community verification and duplicate reporting

Use **Submit discovery** to open a pre-filled GitHub issue for a new location. Use **Report duplicate / correction** on a selected marker to flag duplicate IDs, inaccurate coordinates, incorrect descriptions or a record that needs verification. Reports are not published automatically. Reviewers should compare record IDs, inspect the supplied evidence, and only then update the map data.

Issue templates:
- .github/ISSUE_TEMPLATE/discovery.yml
- .github/ISSUE_TEMPLATE/verification-duplicate.yml

### Data sources and attribution

- Map tiles, locations, places, roads, district outlines and category metadata: [Open GTA 6 Map](https://github.com/fbritoferreira/gta6), CC BY 4.0. Changes: imported and categorized in the Leonida Explorer interface.
- Story mission list and chapter guide references: [Output Lag GTA VI walkthrough index](https://outputlag.com/guides/gta-6-walkthrough-missions/) and its linked chapter guides. Mission names are indexed for personal progress tracking; walkthrough text remains on the source publisher's pages.

### Important coverage notes

The live community dataset gives Leonida Explorer thousands of point records, but this is not an official Rockstar database. The story journal currently provides a 91-mission checklist and chapter walkthrough links, not a fully original step-by-step guide for every mission. The district index currently has 102 named area labels, while only 10 polygon outlines are available from the imported source. These gaps are intentionally visible rather than filled with invented locations or boundaries.

## Disclaimer

This is an independent fan project and is not affiliated with, endorsed by, or sponsored by Rockstar Games or Take-Two Interactive. Grand Theft Auto and related marks belong to their respective owners. Community map data attribution and license apply only to the upstream data and do not grant rights to Rockstar's game assets.
