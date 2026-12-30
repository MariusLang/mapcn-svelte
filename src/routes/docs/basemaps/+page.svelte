<script lang="ts">
	import DocsLayout from "$lib/components/docs/DocsLayout.svelte";
	import DocsSection from "$lib/components/docs/DocsSection.svelte";
	import { CodeBlock } from "$lib/components/docs/preview";
	import source from "$lib/use-world-data.svelte.ts?raw";
	import { page } from "$app/state";
	import { ComponentPreview } from "$lib/components/docs/preview";
	import CustomStyleExample from "$lib/components/docs/preview/examples/CustomStyleExample.svelte";
	import BlankMapExample from "$lib/components/docs/preview/examples/BlankMapExample.svelte";
</script>

<svelte:head><title>Basemaps - mapcn-svelte</title></svelte:head>
<DocsLayout
	title="Basemaps"
	description="Choose a tile provider or start with a blank canvas."
	pathname="/docs/basemaps"
	><DocsSection title="Map styles"
		><ComponentPreview
			code={page.data.CustomStyleExample.source}
			highlightedCode={page.data.CustomStyleExample.highlighted}
			><CustomStyleExample /></ComponentPreview
		>
		<p>
			Map defaults to CARTO Positron and Dark Matter. Set styles.light and styles.dark to a style
			URL or a MapLibre style specification. Use the same value for both to keep a fixed style.
			Check the provider’s terms, attribution and usage limits before deploying.
		</p></DocsSection
	>
	<DocsSection title="Blank map"
		><ComponentPreview
			code={page.data.BlankMapExample.source}
			highlightedCode={page.data.BlankMapExample.highlighted}><BlankMapExample /></ComponentPreview
		>
		<p>
			Use blank for layers that supply their own geography. Explicit styles take precedence. A globe
			uses a tinted sphere.
		</p></DocsSection
	>
	<DocsSection title="Country data"
		><p>
			MapGeoJSON accepts a URL. MapDots needs parsed polygons. Save this helper as <code
				>src/lib/use-world-data.svelte.ts</code
			> for the dot examples.
		</p>
		<CodeBlock code={source} language="typescript" /></DocsSection
	></DocsLayout
>
