<script lang="ts">
	import DocsLayout from "$lib/components/docs/DocsLayout.svelte";
	import DocsSection from "$lib/components/docs/DocsSection.svelte";
	import DocsLink from "$lib/components/docs/DocsLink.svelte";
	import { CodeBlock } from "$lib/components/docs/preview";
	import source from "$lib/use-world-data.svelte.ts?raw";
	import { page } from "$app/state";
	import { ComponentPreview } from "$lib/components/docs/preview";
	import CustomStyleExample from "$lib/components/docs/preview/examples/CustomStyleExample.svelte";
	import BlankMapExample from "$lib/components/docs/preview/examples/BlankMapExample.svelte";
	const cartoCode = `<Map
  styles={{
    light: "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json?key=YOUR_KEY",
    dark: "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json?key=YOUR_KEY",
  }}
/>`;
</script>

<svelte:head><title>Basemaps - mapcn-svelte</title></svelte:head>
<DocsLayout
	title="Basemaps"
	description="Choose a tile provider or start with a blank canvas."
	pathname="/docs/basemaps"
	><DocsSection title="Choosing a Basemap">
		<p>
			Start with CARTO for street names and landmarks. For a choropleth or a dot map, start with a
			blank canvas. Choose a custom style to change the colors, labels or tile provider.
		</p>
	</DocsSection>
	<DocsSection title="Custom Styles"
		><ComponentPreview
			code={page.data.CustomStyleExample.source}
			highlightedCode={page.data.CustomStyleExample.highlighted}
			><CustomStyleExample /></ComponentPreview
		>
		<p>
			Map defaults to CARTO Positron and Dark Matter. Set styles.light and styles.dark to a style
			URL or a MapLibre style specification. Use the same value for both to keep a fixed style.
		</p></DocsSection
	>
	<DocsSection title="Building on Blank"
		><ComponentPreview
			code={page.data.BlankMapExample.source}
			highlightedCode={page.data.BlankMapExample.highlighted}><BlankMapExample /></ComponentPreview
		>
		<p>
			Pass <code>blank</code> to hide roads and labels. Draw land with <DocsLink
				href="/docs/geojson">MapGeoJSON</DocsLink
			> or <DocsLink href="/docs/dot-map">MapDots</DocsLink>, add routes or arcs, then place <DocsLink
				href="/docs/markers">markers</DocsLink
			> above them. Explicit styles take precedence. A globe uses a tinted sphere.
		</p></DocsSection
	>
	<DocsSection title="Going to Production">
		<p>
			Review <DocsLink href="https://carto.com/legal/basemap-terms/"
				>CARTO’s current terms and request limits</DocsLink
			> for your use case. Keep the CARTO and OpenStreetMap attribution visible.
		</p>
		<p>
			To use a <DocsLink href="https://carto.com/basemaps/apikey/">CARTO browser key</DocsLink>,
			restrict it to your domains and include it in both style URLs.
		</p>
		<CodeBlock code={cartoCode} />
		<p>
			To change providers, try <DocsLink href="https://openfreemap.org">OpenFreeMap</DocsLink> in the
			<DocsLink href="#custom-styles">Custom Styles</DocsLink> example. For self-hosted styles, check
			that tile, sprite and glyph URLs work from your production domain.
		</p>
	</DocsSection>
	<DocsSection title="Country data"
		><p>
			MapGeoJSON accepts a URL. MapDots needs parsed polygons. Save this helper as <code
				>src/lib/use-world-data.svelte.ts</code
			> for the dot examples.
		</p>
		<CodeBlock code={source} language="typescript" /></DocsSection
	></DocsLayout
>
