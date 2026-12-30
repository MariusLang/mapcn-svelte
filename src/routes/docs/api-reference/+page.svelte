<script lang="ts">
	import DocsLayout from "$lib/components/docs/DocsLayout.svelte";
	import DocsNote from "$lib/components/docs/DocsNote.svelte";
	import DocsLink from "$lib/components/docs/DocsLink.svelte";
	import DocsSection from "$lib/components/docs/DocsSection.svelte";
	import { CodeBlock } from "$lib/components/docs/preview";
	import DocsCode from "$lib/components/docs/DocsCode.svelte";
	import DocsPropTable from "$lib/components/docs/DocsPropTable.svelte";

	const anatomyCode = `<Map>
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
</Map>`;

	const useMapCode = `<script lang="ts">
  import { useMap } from "$lib/components/ui/map";

  const context = useMap();

  $effect(() => {
    if (!context.map || !context.isLoaded) return;
    console.log(context.map.getCenter(), context.resolvedTheme);
  });
<\/script>`;
</script>

<svelte:head>
	<title>API Reference - mapcn-svelte</title>
</svelte:head>

<DocsLayout
	title="API Reference"
	description="Complete reference for all map components and their props."
	pathname="/docs/api-reference"
>
	<DocsNote>
		<strong>Note:</strong> This library is built on top of
		<DocsLink href="https://maplibre.org/maplibre-gl-js/docs/API/" external>
			MapLibre GL JS
		</DocsLink>
		. Most components extend the native MapLibre options. Refer to the
		<DocsLink href="https://maplibre.org/maplibre-gl-js/docs/API/classes/Map/" external>
			MapLibre Map API
		</DocsLink>
		for additional options not listed here.
	</DocsNote>

	<DocsSection title="Component Anatomy">
		<p>All parts of the component that you can use and combine to build your map.</p>

		<CodeBlock code={anatomyCode} showCopyButton={false} />
	</DocsSection>

	<!-- Map -->
	<DocsSection title="Map">
		<p>
			The root container component that initializes MapLibre GL and provides context to child
			components. Automatically handles theme switching between light and dark modes.
		</p>

		<p>
			Pass additional
			<DocsLink
				href="https://maplibre.org/maplibre-gl-js/docs/API/type-aliases/MapOptions/"
				external
			>
				MapOptions
			</DocsLink>
			through <DocsCode>options</DocsCode> (excluding
			<DocsCode>container</DocsCode>
			and
			<DocsCode>style</DocsCode>
			).
		</p>

		<DocsPropTable
			props={[
				{
					name: "children",
					type: "Snippet",
					description: "Child components (markers, popups, controls, routes).",
				},
				{ name: "class", type: "string", description: "Classes for the map container." },
				{
					name: "theme",
					type: '"light" | "dark"',
					description:
						"Force a fixed light or dark map style. If omitted, the map follows the document theme or system preference.",
				},
				{
					name: "styles",
					type: "{ light?: string | StyleSpecification; dark?: string | StyleSpecification }",
					description:
						"Custom map styles for light and dark themes. Overrides the default Carto base map tiles.",
				},
				{
					name: "blank",
					type: "boolean",
					default: "false",
					description:
						"Use a transparent tile-less basemap. Ignored when custom styles are provided.",
				},
				{
					name: "projection",
					type: "ProjectionSpecification",
					description: "Map projection type. Use { type: 'globe' } for 3D globe view.",
				},
				{
					name: "center",
					type: "[number, number]",
					description: "Initial center in longitude, latitude order.",
				},
				{ name: "zoom", type: "number", default: "0", description: "Initial zoom level." },
				{
					name: "options",
					type: "Omit<MapOptions, 'container' | 'style'>",
					description:
						"Additional MapLibre constructor options, including bounds and fitBoundsOptions.",
				},
				{
					name: "map",
					type: "MapLibreGL.Map | null",
					description: "Bindable MapLibre instance. Use bind:map to call instance methods.",
				},
				{
					name: "viewport",
					type: "Partial<MapViewport>",
					description: "Controlled camera state when used with onviewportchange.",
				},
				{
					name: "onviewportchange",
					type: "(viewport: MapViewport) => void",
					description: "Called as the camera moves.",
				},
				{
					name: "onstyleloaded",
					type: "() => void",
					description: "Called after the initial style or a replacement style loads.",
				},
				{
					name: "loading",
					type: "boolean",
					default: "false",
					description: "Show the loading indicator over the map.",
				},
			]}
		/>
	</DocsSection>

	<!-- useMap -->
	<DocsSection title="useMap">
		<p>
			Call <DocsCode>useMap()</DocsCode> from a child component rendered inside
			<DocsCode>Map</DocsCode> to access the map instance and its reactive load state.
		</p>
		<CodeBlock code={useMapCode} language="svelte" />
		<p>
			The context exposes <DocsCode>map</DocsCode>, <DocsCode>isLoaded</DocsCode>,
			<DocsCode>isStyleReady</DocsCode>, <DocsCode>isGlobe</DocsCode>, and <DocsCode
				>resolvedTheme</DocsCode
			> as reactive getters. Read them inside an effect or event handler.
		</p>
	</DocsSection>

	<!-- MapControls -->
	<DocsSection title="MapControls">
		<p>
			Renders map control buttons (zoom, compass, locate, fullscreen). Must be used inside
			<DocsCode>Map</DocsCode>
			.
		</p>

		<DocsPropTable
			props={[
				{
					name: "position",
					type: '"top-left" | "top-right" | "bottom-left" | "bottom-right"',
					default: '"bottom-right"',
					description: "Position of the controls on the map.",
				},
				{
					name: "showZoom",
					type: "boolean",
					default: "true",
					description: "Show zoom in/out buttons.",
				},
				{
					name: "showCompass",
					type: "boolean",
					default: "false",
					description: "Show compass button to reset bearing.",
				},
				{
					name: "showLocate",
					type: "boolean",
					default: "false",
					description: "Show locate button to find user's location.",
				},
				{
					name: "showFullscreen",
					type: "boolean",
					default: "false",
					description: "Show fullscreen toggle button.",
				},
				{
					name: "class",
					type: "string",
					description: "Additional CSS classes for the controls container.",
				},
				{
					name: "onlocate",
					type: "(coords: { longitude: number; latitude: number }) => void",
					description: "Callback with user coordinates when located.",
				},
			]}
		/>
	</DocsSection>

	<!-- MapMarker -->
	<DocsSection title="MapMarker">
		<p>
			A container for marker-related components. Provides context for its children and handles
			marker positioning.
		</p>

		<p>
			Extends
			<DocsLink
				href="https://maplibre.org/maplibre-gl-js/docs/API/type-aliases/MarkerOptions/"
				external
			>
				MarkerOptions
			</DocsLink>
			from MapLibre GL (excluding
			<DocsCode>element</DocsCode>
			).
		</p>

		<DocsPropTable
			props={[
				{
					name: "subpixelPositioning",
					type: "boolean",
					description: "Keep fractional pixel positions for smooth motion.",
				},
				{
					name: "longitude",
					type: "number",
					description: "Longitude coordinate for marker position.",
				},
				{
					name: "latitude",
					type: "number",
					description: "Latitude coordinate for marker position.",
				},
				{
					name: "children",
					type: "Snippet",
					description: "Marker subcomponents (MarkerContent, MarkerPopup, etc).",
				},
				{
					name: "onclick",
					type: "(e: MouseEvent) => void",
					description: "Callback when marker is clicked.",
				},
				{
					name: "onmouseenter",
					type: "(e: MouseEvent) => void",
					description: "Callback when mouse enters marker.",
				},
				{
					name: "onmouseleave",
					type: "(e: MouseEvent) => void",
					description: "Callback when mouse leaves marker.",
				},
				{
					name: "ondragstart",
					type: "(lngLat: {lng, lat}) => void",
					description: "Callback when marker drag starts (requires draggable: true).",
				},
				{
					name: "ondrag",
					type: "(lngLat: {lng, lat}) => void",
					description: "Callback during marker drag (requires draggable: true).",
				},
				{
					name: "ondragend",
					type: "(lngLat: {lng, lat}) => void",
					description: "Callback when marker drag ends (requires draggable: true).",
				},
			]}
		/>
	</DocsSection>

	<!-- MarkerContent -->
	<DocsSection title="MarkerContent">
		<p>
			Renders the visual content of a marker. Must be used inside
			<DocsCode>MapMarker</DocsCode>
			. If no children provided, renders a default blue dot marker.
		</p>

		<DocsPropTable
			props={[
				{
					name: "children",
					type: "Snippet",
					description: "Custom marker content. Defaults to a blue dot.",
				},
				{
					name: "class",
					type: "string",
					description: "Additional CSS classes for the marker container.",
				},
			]}
		/>
	</DocsSection>

	<!-- MarkerPopup -->
	<DocsSection title="MarkerPopup">
		<p>
			Renders a popup attached to the marker that opens on click. Must be used inside
			<DocsCode>MapMarker</DocsCode>
			.
		</p>

		<p>
			Extends
			<DocsLink
				href="https://maplibre.org/maplibre-gl-js/docs/API/type-aliases/PopupOptions/"
				external
			>
				PopupOptions
			</DocsLink>
			from MapLibre GL (excluding
			<DocsCode>className</DocsCode>
			and
			<DocsCode>closeButton</DocsCode>
			).
		</p>

		<DocsNote>
			MapLibre&apos;s own
			<DocsCode>className</DocsCode>
			and
			<DocsCode>closeButton</DocsCode>
			options are excluded to prevent style conflicts. Use the component&apos;s props of the same name
			instead. MapLibre&apos;s default popup styles are reset via CSS.
		</DocsNote>

		<DocsPropTable
			props={[
				{
					name: "children",
					type: "Snippet",
					description: "Popup content.",
				},
				{
					name: "class",
					type: "string",
					description: "Additional CSS classes for the popup container.",
				},
				{
					name: "closeButton",
					type: "boolean",
					default: "false",
					description: "Show a close button in the popup.",
				},
			]}
		/>
	</DocsSection>

	<!-- MarkerTooltip -->
	<DocsSection title="MarkerTooltip">
		<p>
			Renders a tooltip that appears on hover. Must be used inside
			<DocsCode>MapMarker</DocsCode>
			.
		</p>

		<p>
			Extends
			<DocsLink
				href="https://maplibre.org/maplibre-gl-js/docs/API/type-aliases/PopupOptions/"
				external
			>
				PopupOptions
			</DocsLink>
			from MapLibre GL (excluding
			<DocsCode>className</DocsCode>
			,
			<DocsCode>closeButton</DocsCode>
			, and
			<DocsCode>closeOnClick</DocsCode>
			as tooltips auto-dismiss on hover out).
		</p>

		<DocsNote>
			MapLibre&apos;s own
			<DocsCode>className</DocsCode>
			and
			<DocsCode>closeButton</DocsCode>
			options are excluded to prevent style conflicts. Use the component&apos;s
			<DocsCode>className</DocsCode> instead. MapLibre&apos;s default popup styles are reset via CSS.
		</DocsNote>

		<DocsPropTable
			props={[
				{
					name: "children",
					type: "Snippet",
					description: "Tooltip content.",
				},
				{
					name: "class",
					type: "string",
					description: "Additional CSS classes for the tooltip container.",
				},
			]}
		/>
	</DocsSection>

	<!-- MarkerLabel -->
	<DocsSection title="MarkerLabel">
		<p>
			Renders a text label above or below the marker. Must be used inside
			<DocsCode>MarkerContent</DocsCode>
			.
		</p>

		<DocsPropTable
			props={[
				{
					name: "children",
					type: "Snippet",
					description: "Label text content.",
				},
				{ name: "class", type: "string", description: "Additional CSS classes for the label." },
				{
					name: "position",
					type: '"top" | "bottom"',
					default: '"top"',
					description: "Position of the label relative to the marker.",
				},
			]}
		/>
	</DocsSection>

	<!-- MapPopup -->
	<DocsSection title="MapPopup">
		<p>
			A standalone popup component that can be placed anywhere on the map without a marker. Must be
			used inside
			<DocsCode>Map</DocsCode>
			.
		</p>

		<p>
			Extends
			<DocsLink
				href="https://maplibre.org/maplibre-gl-js/docs/API/type-aliases/PopupOptions/"
				external
			>
				PopupOptions
			</DocsLink>
			from MapLibre GL (excluding
			<DocsCode>className</DocsCode>
			and
			<DocsCode>closeButton</DocsCode>
			).
		</p>

		<DocsNote>
			MapLibre&apos;s own
			<DocsCode>className</DocsCode>
			and
			<DocsCode>closeButton</DocsCode>
			options are excluded to prevent style conflicts. Use the component&apos;s props of the same name
			instead. MapLibre&apos;s default popup styles are reset via CSS.
		</DocsNote>

		<DocsPropTable
			props={[
				{
					name: "longitude",
					type: "number",
					description: "Longitude coordinate for popup position.",
				},
				{
					name: "latitude",
					type: "number",
					description: "Latitude coordinate for popup position.",
				},
				{
					name: "onclose",
					type: "() => void",
					description: "Callback when popup is closed.",
				},
				{
					name: "children",
					type: "Snippet",
					description: "Popup content.",
				},
				{
					name: "class",
					type: "string",
					description: "Additional CSS classes for the popup container.",
				},
				{
					name: "closeButton",
					type: "boolean",
					default: "false",
					description: "Show a close button in the popup.",
				},
			]}
		/>
	</DocsSection>

	<!-- MapRoute -->
	<DocsSection title="MapRoute">
		<p>
			Renders a line/route on the map connecting coordinate points. Must be used inside
			<DocsCode>Map</DocsCode>
			. Supports click and hover interactions for building route selection UIs.
		</p>
		<p>
			The coordinates are the only input required, so any routing service works. Pass <DocsCode
				>route.geometry.coordinates</DocsCode
			> from a GeoJSON response.
		</p>
		<p>
			<DocsCode>progress</DocsCode> marks how far along the route you are; add a <DocsCode
				>RouteProgress</DocsCode
			> child to draw that portion. Mark one route <DocsCode>active</DocsCode> to raise it above its siblings.
		</p>

		<DocsPropTable
			props={[
				{
					name: "id",
					type: "string",
					default: "undefined (auto-generated)",
					description:
						"Optional unique identifier for the route layer. Auto-generated if not provided.",
				},
				{
					name: "coordinates",
					type: "[number, number][]",
					description: "Array of [longitude, latitude] coordinate pairs.",
				},
				{
					name: "color",
					type: "string",
					default: '"#4285F4"',
					description: "Line color (CSS color value).",
				},
				{ name: "width", type: "number", default: "3", description: "Line width in pixels." },
				{ name: "opacity", type: "number", default: "0.8", description: "Line opacity (0 to 1)." },
				{
					name: "dashArray",
					type: "[number, number]",
					description: "Dash pattern [dash length, gap length] for dashed lines.",
				},
				{
					name: "progress",
					type: "number",
					description: "Fraction of the route already covered (0 to 1).",
				},
				{
					name: "active",
					type: "boolean",
					default: "false",
					description: "Raise this route and its child layers above siblings.",
				},
				{
					name: "beforeId",
					type: "string",
					description: "MapLibre layer to insert the route and its child layers before.",
				},
				{
					name: "onclick",
					type: "() => void",
					description: "Callback when the route line is clicked.",
				},
				{
					name: "onmouseenter",
					type: "() => void",
					description: "Callback when the pointer enters the route.",
				},
				{
					name: "onmouseleave",
					type: "() => void",
					description: "Callback when the pointer leaves the route.",
				},
				{
					name: "interactive",
					type: "boolean",
					default: "true",
					description: "Respond to mouse events and show a pointer cursor.",
				},
				{
					name: "children",
					type: "Snippet",
					description: "Route subcomponents (RouteProgress, RouteMarker).",
				},
			]}
		/>
	</DocsSection>

	<DocsSection title="RouteProgress">
		<p>
			Draws the covered portion of the parent <DocsCode>MapRoute</DocsCode> on top of the base line, ending
			exactly at its <DocsCode>progress</DocsCode> fraction. Must be inside <DocsCode
				>MapRoute</DocsCode
			>. Renders nothing until progress is set.
		</p>
		<DocsPropTable
			props={[
				{
					name: "color",
					type: "string",
					default: "the route's color",
					description: "Line color for the covered portion.",
				},
				{
					name: "width",
					type: "number",
					default: "the route's width",
					description: "Line width in pixels.",
				},
				{
					name: "opacity",
					type: "number",
					default: "the route's opacity",
					description: "Line opacity (0 to 1).",
				},
				{
					name: "dashArray",
					type: "[number, number]",
					description: "Dash pattern [dash length, gap length].",
				},
			]}
		/>
	</DocsSection>
	<DocsSection title="RouteMarker">
		<p>
			A <DocsCode>MapMarker</DocsCode> pinned to a position along its parent <DocsCode
				>MapRoute</DocsCode
			>. Must be inside <DocsCode>MapRoute</DocsCode>. Accepts every marker prop except <DocsCode
				>longitude</DocsCode
			> and <DocsCode>latitude</DocsCode>, and the same children.
		</p>
		<DocsPropTable
			props={[
				{
					name: "at",
					type: '"start" | "end" | "progress" | number',
					description: "Where to pin the marker. A number is a fraction along the line (0 to 1).",
				},
				{
					name: "children",
					type: "Snippet",
					description:
						"Marker subcomponents (MarkerContent, MarkerPopup, MarkerTooltip, MarkerLabel).",
				},
				{
					name: "...props",
					type: "MapMarker props",
					description: "Any other MapMarker prop (offset, onclick, draggable, rotation, ...).",
				},
			]}
		/>
	</DocsSection>

	<!-- MapArc -->
	<DocsSection title="MapArc">
		<p>
			Draw curved connections between coordinates. Each arc has a unique id and a pair of
			longitude/latitude endpoints.
		</p>
		<DocsPropTable
			props={[
				{
					name: "data",
					type: "MapArcDatum[]",
					description: "Arcs with id, from, and to coordinates.",
				},
				{
					name: "id",
					type: "string",
					description: "Unique source and layer prefix. Generated when omitted.",
				},
				{
					name: "curvature",
					type: "number",
					default: "0.2",
					description: "Curve strength. Use zero for straight connections.",
				},
				{
					name: "samples",
					type: "number",
					default: "64",
					description: "Number of samples along each curve.",
				},
				{
					name: "paint",
					type: "LineLayerSpecification['paint']",
					description: "Paint properties for the arc layer.",
				},
				{
					name: "layout",
					type: "LineLayerSpecification['layout']",
					description: "Layout properties for the arc layer.",
				},
				{
					name: "hoverPaint",
					type: "LineLayerSpecification['paint']",
					description: "Paint properties for the hovered arc.",
				},
				{
					name: "onclick",
					type: "(event: MapArcEvent) => void",
					description: "Called when an arc is clicked.",
				},
				{
					name: "onhover",
					type: "(event: MapArcEvent | null) => void",
					description: "Called when the hovered arc changes.",
				},
				{
					name: "interactive",
					type: "boolean",
					default: "true",
					description: "Enable mouse interactions.",
				},
				{
					name: "beforeId",
					type: "string",
					description: "Insert the arc layers before this layer id.",
				},
			]}
		/>
	</DocsSection>

	<DocsSection title="MapGeoJSON">
		<p>
			Renders GeoJSON data as fill and line layers. Use it inside a
			<DocsCode>Map</DocsCode>
			, often with the
			<DocsCode>blank</DocsCode>
			prop for choropleths and region maps. Accepts a generic type for feature properties. Defaults to
			a theme-aware monochrome fill and outline; any paint value can be a MapLibre expression.
		</p>

		<DocsPropTable
			props={[
				{
					name: "data",
					type: "FeatureCollection | Feature | Geometry | string",
					description: "GeoJSON object or URL to render.",
				},
				{ name: "id", type: "string", description: "Prefix for the source and layer ids." },
				{
					name: "promoteId",
					type: "string",
					description: "Feature property promoted to id for hover state.",
				},
				{
					name: "fillPaint",
					type: "FillLayerSpecification['paint'] | false",
					description: "Fill layer paint. Pass false to omit the fill layer.",
				},
				{
					name: "linePaint",
					type: "LineLayerSpecification['paint'] | false",
					description: "Outline layer paint. Pass false to omit outlines.",
				},
				{
					name: "fillHoverPaint",
					type: "FillLayerSpecification['paint']",
					description:
						"Paint for the hovered feature. Set promoteId and interactive for hover state.",
				},
				{
					name: "onclick",
					type: "(event: MapGeoJSONEvent) => void",
					description: "Called when a feature is clicked.",
				},
				{
					name: "onhover",
					type: "(event: MapGeoJSONEvent | null) => void",
					description: "Called as the hovered feature changes.",
				},
				{
					name: "interactive",
					type: "boolean",
					default: "false",
					description: "Enable hover and click events on the fill layer.",
				},
				{
					name: "beforeId",
					type: "string",
					description: "Insert the layers before this layer id.",
				},
			]}
		/>
	</DocsSection>

	<DocsSection title="MapClusterLayer">
		<p>
			Renders clustered point data using MapLibre GL&apos;s native clustering. Automatically groups
			nearby points into clusters that expand on click. Must be used inside
			<DocsCode>Map</DocsCode>
			. Supports a generic type parameter for typed feature properties:
			<DocsCode>MapClusterLayer&lt;MyProperties&gt;</DocsCode>
			.
		</p>

		<DocsPropTable
			props={[
				{
					name: "data",
					type: "string | GeoJSON.FeatureCollection",
					description: "GeoJSON FeatureCollection data or URL to fetch GeoJSON from.",
				},
				{
					name: "clusterMaxZoom",
					type: "number",
					default: "14",
					description: "Maximum zoom level to cluster points on.",
				},
				{
					name: "clusterRadius",
					type: "number",
					default: "50",
					description: "Radius of each cluster when clustering points (in pixels).",
				},
				{
					name: "clusterColors",
					type: "[string, string, string]",
					default: '["#3b82f6", "#1d4ed8", "#1e3a8a"]',
					description: "Colors for cluster circles: [small, medium, large] based on point count.",
				},
				{
					name: "clusterThresholds",
					type: "[number, number]",
					default: "[100, 750]",
					description: "Point count thresholds for color/size steps: [medium, large].",
				},
				{
					name: "pointColor",
					type: "string",
					default: '"#3b82f6"',
					description: "Color for unclustered individual points.",
				},
				{
					name: "onpointclick",
					type: "(feature: GeoJSON.Feature, coordinates: [number, number]) => void",
					description: "Callback when an unclustered point is clicked.",
				},
				{
					name: "onclusterclick",
					type: "(clusterId: number, coordinates: [number, number], pointCount: number) => void",
					description:
						"Callback when a cluster is clicked. If not provided, zooms into the cluster.",
				},
			]}
		/>
	</DocsSection>
	<DocsSection title="MapDots"
		><p>
			Fill polygons and multipolygons with a grid of dots. Holes remain empty. Each feature retains
			its ID and properties.
		</p>
		<DocsPropTable
			props={[
				{
					name: "data",
					type: "GeoJSON.FeatureCollection",
					description: "Parsed polygon features, required.",
				},
				{ name: "id", type: "string", description: "Unique source and layer identifier suffix." },
				{
					name: "spacing",
					type: "number",
					default: "3",
					description: "Positive grid spacing in degrees.",
				},
				{
					name: "size",
					type: "number",
					default: "0.6",
					description: "Dot diameter relative to spacing, from 0 to 1.",
				},
				{
					name: "paint",
					type: "FillLayerSpecification['paint']",
					description: "Overrides the theme-aware fill.",
				},
				{ name: "beforeId", type: "string", description: "Insert dots below this layer." },
			]}
		/></DocsSection
	></DocsLayout
>
