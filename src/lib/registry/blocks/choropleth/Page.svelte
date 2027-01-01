<script lang="ts">
	import { Map, MapControls } from "$lib/registry/ui/map";
	import CountryLayer from "./CountryLayer.svelte";
	import { useWorldData } from "$lib/use-world-data.svelte.js";
	import { mapConfig, visitorsByCountry } from "./data";
	import type * as GeoJSON from "geojson";
	const world = useWorldData();
	interface CountryProperties {
		NAME_LONG: string;
		visitors: number;
	}

	type CountryFeatureCollection = GeoJSON.FeatureCollection<GeoJSON.Geometry, CountryProperties>;

	const countries = $derived.by<CountryFeatureCollection | null>(() => {
		if (!world.data) return null;
		return {
			type: "FeatureCollection",
			features: world.data.features.map((feature) => ({
				...feature,
				properties: {
					NAME_LONG: feature.properties.NAME_LONG,
					visitors: visitorsByCountry[feature.properties.NAME_LONG] ?? 0,
				},
			})),
		};
	});

	const legendGradientStyle = `--choropleth-ramp-light: linear-gradient(to right, ${mapConfig.colors.light.ramp.join(", ")}); --choropleth-ramp-dark: linear-gradient(to right, ${mapConfig.colors.dark.ramp.join(", ")});`;
</script>

<div class="bg-card relative h-screen overflow-hidden">
	<Map
		blank
		center={mapConfig.view.center}
		zoom={mapConfig.view.zoom}
		options={{
			minZoom: mapConfig.view.minZoom,
			maxZoom: mapConfig.view.maxZoom,
			dragRotate: false,
			pitchWithRotate: false,
		}}
		loading={!countries}
	>
		{#if countries}<CountryLayer {countries} />{/if}
		<MapControls class="bottom-2" />
	</Map>

	<div
		class="bg-card absolute bottom-4 left-4 z-10 rounded-lg border px-3 py-2.5 backdrop-blur-sm"
		style={legendGradientStyle}
	>
		<p class="text-foreground text-xs font-medium">Visitors by country</p>
		<div
			class="mt-2 h-2 w-40 rounded-full [background-image:var(--choropleth-ramp-light)] dark:[background-image:var(--choropleth-ramp-dark)]"
		></div>
		<div class="text-muted-foreground flex items-center justify-between pt-1.5 text-[10px]">
			<span>Low</span>
			<span>High</span>
		</div>
	</div>
</div>
