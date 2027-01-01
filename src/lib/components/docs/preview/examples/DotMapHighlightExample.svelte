<script lang="ts">
	import { Map, MapDots } from "$lib/components/ui/map";
	import { useWorldData } from "$lib/use-world-data.svelte.js";
	const world = useWorldData();
	const land = $derived(
		world.data && {
			...world.data,
			features: world.data.features.filter(
				(feature) => feature.properties.NAME_LONG !== "Antarctica"
			),
		}
	);
</script>

<div class="h-[400px] w-full">
	<Map
		blank
		options={{
			bounds: [
				[-170, -57],
				[170, 84],
			],
			interactive: false,
		}}
		loading={!world.data}
	>
		{#if land}
			<MapDots
				data={land}
				paint={{
					"fill-color": ["match", ["get", "ISO_A2_EH"], ["US", "BR", "JP"], "#2563eb", "#888888"],
				}}
			/>
		{/if}
	</Map>
</div>
