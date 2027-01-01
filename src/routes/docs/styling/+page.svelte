<script lang="ts">
	import DocsLayout from "$lib/components/docs/DocsLayout.svelte";
	import DocsSection from "$lib/components/docs/DocsSection.svelte";
	import { page } from "$app/state";
	import DocsLink from "$lib/components/docs/DocsLink.svelte";
	import { CodeBlock, ComponentPreview } from "$lib/components/docs/preview";
	import StylingExample from "$lib/components/docs/preview/examples/StylingExample.svelte";
	const markerCode = `<MapMarker longitude={-74.006} latitude={40.7128}>
  <MarkerContent>
    <div class="bg-primary size-3 rounded-full"></div>
  </MarkerContent>
  <MarkerPopup>
    <p class="text-foreground font-medium">City Hall</p>
    <p class="text-muted-foreground text-xs">Stop 1 of 3</p>
  </MarkerPopup>
</MapMarker>`;
	const layerCode = `<script lang="ts">
  import { MapGeoJSON, useMap } from "$lib/components/ui/map";

  let { zone }: { zone: GeoJSON.Polygon } = $props();
  const context = useMap();
  const color = $derived(context.resolvedTheme === "dark" ? "#fafafa" : "#171717");
<\/script>

<MapGeoJSON
  data={zone}
  fillPaint={{ "fill-color": color, "fill-opacity": 0.08 }}
  linePaint={{ "line-color": color }}
/>`;
	const cssCode = `.maplibregl-popup-content {
  @apply bg-transparent! shadow-none! p-0! rounded-none!;
}
.maplibregl-ctrl-attrib {
  @apply bg-background! text-muted-foreground! rounded-md! border! shadow-sm!;
}`;
</script>

<svelte:head><title>Styling - mapcn-svelte</title></svelte:head>
<DocsLayout
	title="Styling"
	description="Style markers, layers and the basemap."
	pathname="/docs/styling"
	><DocsSection
		><ComponentPreview
			code={page.data.StylingExample.source}
			highlightedCode={page.data.StylingExample.highlighted}><StylingExample /></ComponentPreview
		>
		<p>
			The label uses Tailwind classes. The delivery zone uses MapLibre fill and line paint.
		</p></DocsSection
	>
	<DocsSection title="Markers, Popups and Controls">
		<p>
			Style the HTML inside markers and popups with Tailwind classes. Theme tokens such as <code
				>bg-primary</code
			>
			follow your app’s theme. Pass a class to <code>MapControls</code> to position the controls.
		</p>
		<CodeBlock code={markerCode} />
	</DocsSection>
	<DocsSection title="Routes, Arcs, Shapes and Dots">
		<p>
			MapLibre paints these layers on a canvas. Use concrete colors or data-driven expressions. To
			follow the map theme, render this component inside <code>Map</code> and pass it a polygon.
		</p>
		<CodeBlock code={layerCode} filename="DeliveryZone.svelte" />
	</DocsSection>
	<DocsSection title="The Basemap">
		<p>
			Set <code>theme</code> on Map to force light or dark mode. To change the roads, labels or
			terrain, choose a different <DocsLink href="/docs/basemaps">basemap</DocsLink>.
		</p>
	</DocsSection>
	<DocsSection title="MapLibre's Own UI">
		<p>
			MapLibre creates the popup container and attribution control outside Svelte’s scoped styles.
			Edit the global rules in your app stylesheet to change their appearance.
		</p>
		<CodeBlock code={cssCode} language="css" filename="app.css" />
	</DocsSection>
	<DocsSection title="Going Further">
		<p>
			See the <DocsLink href="/docs/api-reference">API reference</DocsLink> for paint props or <DocsLink
				href="/docs/advanced-usage">Using MapLibre</DocsLink
			> to add your own layers.
		</p>
	</DocsSection>
</DocsLayout>
