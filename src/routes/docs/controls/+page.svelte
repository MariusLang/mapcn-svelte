<script lang="ts">
	import { page } from "$app/state";
	import DocsLayout from "$lib/components/docs/DocsLayout.svelte";
	import DocsSection from "$lib/components/docs/DocsSection.svelte";
	import DocsCode from "$lib/components/docs/DocsCode.svelte";
	import { ComponentPreview } from "$lib/components/docs/preview";
	import MapControlsExample from "$lib/components/docs/preview/examples/MapControlsExample.svelte";

	const controlsSource = $derived(page.data.controlsSource);
	const controlsHighlighted = $derived(page.data.controlsHighlighted);
</script>

<svelte:head>
	<title>Controls - mapcn-svelte</title>
</svelte:head>

<DocsLayout
	title="Controls"
	description="Add zoom, compass, location and fullscreen controls."
	pathname="/docs/controls"
>
	<ComponentPreview code={controlsSource} highlightedCode={controlsHighlighted}>
		<MapControlsExample />
	</ComponentPreview>
	<DocsSection>
		<p>
			The
			<DocsCode>MapControls</DocsCode>
			component provides a set of interactive controls that can be positioned on any corner of the map.
		</p>
	</DocsSection>
</DocsLayout>
