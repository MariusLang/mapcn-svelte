<script lang="ts">
	import DocsLayout from "$lib/components/docs/DocsLayout.svelte";
	import DocsSection from "$lib/components/docs/DocsSection.svelte";
	import { page } from "$app/state";
	import { ComponentPreview } from "$lib/components/docs/preview";
	import StylingExample from "$lib/components/docs/preview/examples/StylingExample.svelte";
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
	<DocsSection title="Markers and popups"
		><p>
			Use classes on MarkerContent, MarkerLabel and MapPopup for HTML content. Theme tokens such as
			bg-background follow the page theme.
		</p></DocsSection
	>
	<DocsSection title="Map layers"
		><p>
			MapLibre draws layers on a canvas. Pass concrete colors or data-driven expressions to paint
			properties. In a child component, read useMap().resolvedTheme inside a derived expression to
			switch palettes.
		</p></DocsSection
	>
	<DocsSection title="Basemap"
		><p>
			Set theme on Map to force light or dark mode. To change the roads, labels or terrain, choose a
			different <a class="underline" href="/docs/basemaps">basemap</a>.
		</p></DocsSection
	></DocsLayout
>
