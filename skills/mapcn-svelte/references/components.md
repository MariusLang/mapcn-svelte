# Components

Install with `npx shadcn-svelte@latest add https://mapcn-svelte.dev/r/map.json`. Import the exports from the `map` directory under the project's configured UI alias, usually `$lib/components/ui/map`. Read the installed components for their full prop types.

Examples use this repository’s aliases. Adjust them to match your project, and copy any companion files listed in the docs demo.

## Component anatomy

```svelte
<Map>
  <MapMarker longitude={...} latitude={...}>
    <MarkerContent>
      <MarkerLabel />
    </MarkerContent>
    <MarkerPopup />
    <MarkerTooltip />
  </MapMarker>

  <MapPopup longitude={...} latitude={...} />
  <MapControls />
  <MapRoute coordinates={...} progress={...}>
    <RouteProgress />
    <RouteMarker at="progress">
      <MarkerContent />
    </RouteMarker>
  </MapRoute>

  <MapArc data={...} />
  <MapGeoJSON data={...} />
  <MapClusterLayer data={...} />
  <MapDots data={...} />
</Map>
```

## Map

[Documentation](https://mapcn-svelte.dev/docs/basic-map)

- `Map` — The map container. Set its parent height, choose styles or a projection, and pass MapLibre constructor settings through `options`.
- `MapViewport` — Type for longitude/latitude center, zoom, bearing, and pitch.
- `useMap` — Reads the reactive map, style readiness, and theme from a child component.

Example source:

- [BasicMapExample.svelte](https://raw.githubusercontent.com/MariusLang/mapcn-svelte/a81bb5af154f56acf760cf2b82678069a8a23071/src/lib/components/docs/preview/examples/BasicMapExample.svelte)
- [ControlledMapExample.svelte](https://raw.githubusercontent.com/MariusLang/mapcn-svelte/a81bb5af154f56acf760cf2b82678069a8a23071/src/lib/components/docs/preview/examples/ControlledMapExample.svelte)

## Controls

[Documentation](https://mapcn-svelte.dev/docs/controls)

- `MapControls` — Zoom, compass, locate, and fullscreen controls. Use the `show*` props and `position` to configure them.

Example source:

- [MapControlsExample.svelte](https://raw.githubusercontent.com/MariusLang/mapcn-svelte/a81bb5af154f56acf760cf2b82678069a8a23071/src/lib/components/docs/preview/examples/MapControlsExample.svelte)

## Markers

[Documentation](https://mapcn-svelte.dev/docs/markers)

- `MapMarker` — DOM marker at `longitude` and `latitude`. Supports dragging and mouse events.
- `MarkerContent` — Renders custom content inside a marker.
- `MarkerPopup` — Opens a popup on marker click.
- `MarkerTooltip` — Shows a tooltip on marker hover.
- `MarkerLabel` — Adds a label above or below the marker.

Example source:

- [MarkersExample.svelte](https://raw.githubusercontent.com/MariusLang/mapcn-svelte/a81bb5af154f56acf760cf2b82678069a8a23071/src/lib/components/docs/preview/examples/MarkersExample.svelte)
- [PopupExample.svelte](https://raw.githubusercontent.com/MariusLang/mapcn-svelte/a81bb5af154f56acf760cf2b82678069a8a23071/src/lib/components/docs/preview/examples/PopupExample.svelte)
- [DraggableMarkerExample.svelte](https://raw.githubusercontent.com/MariusLang/mapcn-svelte/a81bb5af154f56acf760cf2b82678069a8a23071/src/lib/components/docs/preview/examples/DraggableMarkerExample.svelte)

## Popups

[Documentation](https://mapcn-svelte.dev/docs/popups)

- `MapPopup` — Standalone popup at a coordinate. Render it conditionally and clear the selection in `onclose`.

Example source:

- [StandalonePopupExample.svelte](https://raw.githubusercontent.com/MariusLang/mapcn-svelte/a81bb5af154f56acf760cf2b82678069a8a23071/src/lib/components/docs/preview/examples/StandalonePopupExample.svelte)
- [PopupClickExample.svelte](https://raw.githubusercontent.com/MariusLang/mapcn-svelte/a81bb5af154f56acf760cf2b82678069a8a23071/src/lib/components/docs/preview/examples/PopupClickExample.svelte)

## Routes

[Documentation](https://mapcn-svelte.dev/docs/routes)

- `MapRoute` — Draws a line from `coordinates` and accepts a `progress` fraction. Fetch directions outside it.
- `RouteProgress` — Styles the traveled part of the parent route.
- `RouteMarker` — Positions a marker at the start, end, current progress, or a numeric fraction of the parent route.
- `RouteAnchor` — Type for the positions accepted by `RouteMarker`.

Example source:

- [RouteProgressExample.svelte](https://raw.githubusercontent.com/MariusLang/mapcn-svelte/a81bb5af154f56acf760cf2b82678069a8a23071/src/lib/components/docs/preview/examples/RouteProgressExample.svelte)
- [RouteExample.svelte](https://raw.githubusercontent.com/MariusLang/mapcn-svelte/a81bb5af154f56acf760cf2b82678069a8a23071/src/lib/components/docs/preview/examples/RouteExample.svelte)
- [OsrmRouteExample.svelte](https://raw.githubusercontent.com/MariusLang/mapcn-svelte/a81bb5af154f56acf760cf2b82678069a8a23071/src/lib/components/docs/preview/examples/OsrmRouteExample.svelte)

## Arcs

[Documentation](https://mapcn-svelte.dev/docs/arcs)

- `MapArc` — Draws arcs between coordinate pairs and supports hover and click events.
- `MapArcDatum` — Type for an arc datum.
- `MapArcEvent` — Type for an arc interaction event.
- `MapArcProps` — Props accepted by `MapArc`.

Example source:

- [ArcExample.svelte](https://raw.githubusercontent.com/MariusLang/mapcn-svelte/a81bb5af154f56acf760cf2b82678069a8a23071/src/lib/components/docs/preview/examples/ArcExample.svelte)
- [InteractiveArcExample.svelte](https://raw.githubusercontent.com/MariusLang/mapcn-svelte/a81bb5af154f56acf760cf2b82678069a8a23071/src/lib/components/docs/preview/examples/InteractiveArcExample.svelte)

## GeoJSON

[Documentation](https://mapcn-svelte.dev/docs/geojson)

- `MapGeoJSON` — Draws fill and outline layers from a GeoJSON object or URL. Use expressions for data-driven paint.
- `MapGeoJSONEvent` — Type for a GeoJSON feature interaction event.
- `MapGeoJSONProps` — Props accepted by `MapGeoJSON`.

Example source:

- [GeoJSONExample.svelte](https://raw.githubusercontent.com/MariusLang/mapcn-svelte/a81bb5af154f56acf760cf2b82678069a8a23071/src/lib/components/docs/preview/examples/GeoJSONExample.svelte)
- [MapOverlayExample.svelte](https://raw.githubusercontent.com/MariusLang/mapcn-svelte/a81bb5af154f56acf760cf2b82678069a8a23071/src/lib/components/docs/preview/examples/MapOverlayExample.svelte)

## Clusters

[Documentation](https://mapcn-svelte.dev/docs/clusters)

- `MapClusterLayer` — Clusters GeoJSON points in MapLibre and supports point and cluster click handlers.

Example source:

- [ClusterExample.svelte](https://raw.githubusercontent.com/MariusLang/mapcn-svelte/a81bb5af154f56acf760cf2b82678069a8a23071/src/lib/components/docs/preview/examples/ClusterExample.svelte)

## Dot Map

[Documentation](https://mapcn-svelte.dev/docs/dot-map)

- `MapDots` — Fills polygons with dots. Pass a parsed FeatureCollection and set the projection on Map.
- `MapDotsProps` — Props accepted by MapDots.

Example source:

- [DotMapExample.svelte](https://raw.githubusercontent.com/MariusLang/mapcn-svelte/a81bb5af154f56acf760cf2b82678069a8a23071/src/lib/components/docs/preview/examples/DotMapExample.svelte)
- [DotMapHighlightExample.svelte](https://raw.githubusercontent.com/MariusLang/mapcn-svelte/a81bb5af154f56acf760cf2b82678069a8a23071/src/lib/components/docs/preview/examples/DotMapHighlightExample.svelte)
- [DotMapGlobeExample.svelte](https://raw.githubusercontent.com/MariusLang/mapcn-svelte/a81bb5af154f56acf760cf2b82678069a8a23071/src/lib/components/docs/preview/examples/DotMapGlobeExample.svelte)

## Styling

[Documentation](https://mapcn-svelte.dev/docs/styling)

Example source:

- [StylingExample.svelte](https://raw.githubusercontent.com/MariusLang/mapcn-svelte/a81bb5af154f56acf760cf2b82678069a8a23071/src/lib/components/docs/preview/examples/StylingExample.svelte)

## Basemaps

[Documentation](https://mapcn-svelte.dev/docs/basemaps)

Example source:

- [CustomStyleExample.svelte](https://raw.githubusercontent.com/MariusLang/mapcn-svelte/a81bb5af154f56acf760cf2b82678069a8a23071/src/lib/components/docs/preview/examples/CustomStyleExample.svelte)
- [BlankMapExample.svelte](https://raw.githubusercontent.com/MariusLang/mapcn-svelte/a81bb5af154f56acf760cf2b82678069a8a23071/src/lib/components/docs/preview/examples/BlankMapExample.svelte)

## Using MapLibre

[Documentation](https://mapcn-svelte.dev/docs/advanced-usage)

Example source:

- [AdvancedUsageExample.svelte](https://raw.githubusercontent.com/MariusLang/mapcn-svelte/a81bb5af154f56acf760cf2b82678069a8a23071/src/lib/components/docs/preview/examples/AdvancedUsageExample.svelte)
- [CustomLayerExample.svelte](https://raw.githubusercontent.com/MariusLang/mapcn-svelte/a81bb5af154f56acf760cf2b82678069a8a23071/src/lib/components/docs/preview/examples/CustomLayerExample.svelte)
- [LayerMarkersExample.svelte](https://raw.githubusercontent.com/MariusLang/mapcn-svelte/a81bb5af154f56acf760cf2b82678069a8a23071/src/lib/components/docs/preview/examples/LayerMarkersExample.svelte)
