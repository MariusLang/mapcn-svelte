<script lang="ts">
	import { Map, MapPopup } from "$lib/components/ui/map";
	import type { Map as MapInstance, MapMouseEvent } from "maplibre-gl";
	let map = $state.raw<MapInstance | null>(null);
	let location = $state<{ lng: number; lat: number } | null>(null);
	$effect(() => {
		const instance = map;
		if (!instance) return;
		function pick({ lngLat }: MapMouseEvent) {
			location = lngLat;
		}
		instance.on("click", pick);
		return () => {
			instance.off("click", pick);
		};
	});
</script>

<div class="h-[400px]">
	<Map bind:map center={[-73.99, 40.74]} zoom={12}>
		{#if location}
			<MapPopup
				longitude={location.lng}
				latitude={location.lat}
				closeButton
				closeOnClick={false}
				onclose={() => (location = null)}
			>
				{location.lat.toFixed(4)}, {location.lng.toFixed(4)}
			</MapPopup>
		{/if}
	</Map>
</div>
