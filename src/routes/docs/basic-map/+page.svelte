<script lang="ts">
	import DocsLayout from "$lib/components/docs/DocsLayout.svelte";
	import DocsSection from "$lib/components/docs/DocsSection.svelte";
	import DocsCode from "$lib/components/docs/DocsCode.svelte";
	import DocsLink from "$lib/components/docs/DocsLink.svelte";
	import { ComponentPreview } from "$lib/components/docs/preview";
	import BasicMapExample from "$lib/components/docs/preview/examples/BasicMapExample.svelte";
	import ControlledMapExample from "$lib/components/docs/preview/examples/ControlledMapExample.svelte";
	import { page } from "$app/state";

	const basicMapSource = $derived(page.data.basicMapSource);
	const basicMapHighlighted = $derived(page.data.basicMapHighlighted);

	const controlledMapFiles = $derived(page.data.controlledMapFiles);
</script>

<svelte:head>
	<title>Map - mapcn-svelte</title>
</svelte:head>

<DocsLayout
	title="Map"
	description="Create a map and control its camera."
	pathname="/docs/basic-map"
>
	<ComponentPreview code={basicMapSource} highlightedCode={basicMapHighlighted}>
		<BasicMapExample />
	</ComponentPreview>
	<DocsSection title="Usage">
		<p>
			The
			<DocsCode>Map</DocsCode>
			component handles MapLibre GL setup, theming, and provides context for child components.
		</p>
	</DocsSection>

	<DocsSection title="Controlled Mode">
		<p>
			Pass <DocsCode>viewport</DocsCode> and <DocsCode>onviewportchange</DocsCode> together to keep the
			camera in sync with application state.
		</p>
		<ComponentPreview files={controlledMapFiles}>
			<ControlledMapExample />
		</ComponentPreview>
	</DocsSection>

	<DocsSection title="Basemap">
		<p>
			The default map switches between light and dark CARTO styles. Use <DocsCode>blank</DocsCode> to
			draw your own geography or pass <DocsCode>styles</DocsCode> to switch providers. See <DocsLink
				href="/docs/basemaps">Basemaps</DocsLink
			> for both examples and production setup.
		</p>
	</DocsSection>
</DocsLayout>
