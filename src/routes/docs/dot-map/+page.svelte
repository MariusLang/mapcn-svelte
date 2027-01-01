<script lang="ts">
	import DocsLayout from "$lib/components/docs/DocsLayout.svelte";
	import DocsSection from "$lib/components/docs/DocsSection.svelte";
	import { page } from "$app/state";
	import { ComponentPreview } from "$lib/components/docs/preview";
	import DotMapExample from "$lib/components/docs/preview/examples/DotMapExample.svelte";
	import DotMapHighlightExample from "$lib/components/docs/preview/examples/DotMapHighlightExample.svelte";
	import DotMapGlobeExample from "$lib/components/docs/preview/examples/DotMapGlobeExample.svelte";
</script>

<svelte:head><title>Dot Map - mapcn-svelte</title></svelte:head>
<DocsLayout
	title="Dot Map"
	description="Fill polygons with dots on a flat map or globe."
	pathname="/docs/dot-map"
	><DocsSection
		><ComponentPreview
			code={page.data.DotMapExample.source}
			highlightedCode={page.data.DotMapExample.highlighted}><DotMapExample /></ComponentPreview
		>
		<p>
			Pass a GeoJSON FeatureCollection to <code>MapDots</code>. Each dot keeps the properties of its
			polygon. Smaller spacing creates more dots and increases rendering cost.
		</p>
		<p>
			The examples use <a class="underline" href="/docs/basemaps#country-data">useWorldData</a> to load
			Natural Earth country boundaries.
		</p></DocsSection
	>
	<DocsSection title="Highlight countries"
		><ComponentPreview
			code={page.data.DotMapHighlightExample.source}
			highlightedCode={page.data.DotMapHighlightExample.highlighted}
			><DotMapHighlightExample /></ComponentPreview
		>
		<p>
			Use a MapLibre match expression on the two-letter country code to color selected regions.
		</p></DocsSection
	>
	<DocsSection title="Globe"
		><ComponentPreview
			code={page.data.DotMapGlobeExample.source}
			highlightedCode={page.data.DotMapGlobeExample.highlighted}
			><DotMapGlobeExample /></ComponentPreview
		>
		<p>
			Set the projection on Map. The grid adjusts its longitude spacing toward the poles.
		</p></DocsSection
	></DocsLayout
>
