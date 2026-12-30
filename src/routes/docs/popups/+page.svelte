<script lang="ts">
	import DocsLayout from "$lib/components/docs/DocsLayout.svelte";
	import DocsSection from "$lib/components/docs/DocsSection.svelte";
	import { page } from "$app/state";
	import { ComponentPreview } from "$lib/components/docs/preview";
	import StandalonePopupExample from "$lib/components/docs/preview/examples/StandalonePopupExample.svelte";
	import PopupClickExample from "$lib/components/docs/preview/examples/PopupClickExample.svelte";
</script>

<svelte:head><title>Popups - mapcn-svelte</title></svelte:head>
<DocsLayout title="Popups" description="Display a popup at any coordinate." pathname="/docs/popups"
	><DocsSection
		><ComponentPreview
			code={page.data.StandalonePopupExample.source}
			highlightedCode={page.data.StandalonePopupExample.highlighted}
			><StandalonePopupExample /></ComponentPreview
		>
		<p>Render MapPopup conditionally. Clear the selection in onclose.</p></DocsSection
	><DocsSection title="Click to place"
		><ComponentPreview
			code={page.data.PopupClickExample.source}
			highlightedCode={page.data.PopupClickExample.highlighted}
			><PopupClickExample /></ComponentPreview
		>
		<p>
			Click anywhere to display its coordinates. Disable closeOnClick so another click moves the
			popup.
		</p></DocsSection
	></DocsLayout
>
