<script lang="ts" module>
	import type * as GeoJSON from "geojson";
	import type { FillLayerSpecification, GeoJSONSource } from "maplibre-gl";
	type Paint = NonNullable<FillLayerSpecification["paint"]>;
	export type MapDotsProps<P extends GeoJSON.GeoJsonProperties = GeoJSON.GeoJsonProperties> = {
		data: GeoJSON.FeatureCollection<GeoJSON.Geometry, P>;
		id?: string;
		spacing?: number;
		size?: number;
		paint?: Paint;
		beforeId?: string;
	};
</script>

<script lang="ts" generics="P extends GeoJSON.GeoJsonProperties = GeoJSON.GeoJsonProperties">
	import { untrack } from "svelte";
	import { useMap } from "./use-map.svelte.js";
	import { buildDots } from "./dots.js";

	const autoId = $props.id();
	let { data, id = autoId, spacing = 3, size = 0.6, paint, beforeId }: MapDotsProps<P> = $props();
	const ctx = useMap();
	const sourceId = $derived(`dots-source-${id}`);
	const layerId = $derived(`dots-layer-${id}`);
	const dots = $derived(buildDots(data, spacing, size, ctx.isGlobe));
	const merged = $derived<Paint>({
		"fill-color": ctx.resolvedTheme === "light" ? "#b5b5b5" : ctx.isGlobe ? "#4a4a4a" : "#363636",
		...paint,
	});

	$effect(() => {
		const map = ctx.map;
		if (!map || !ctx.isLoaded) return;
		const source = sourceId,
			layer = layerId;
		// Keep all vertices so small dots stay round.
		map.addSource(source, { type: "geojson", data: untrack(() => dots), tolerance: 0 });
		map.addLayer({ type: "fill", source, id: layer, paint: untrack(() => merged) }, beforeId);
		return () => {
			if (!map.getStyle()) return;
			if (map.getLayer(layer)) map.removeLayer(layer);
			if (map.getSource(source)) map.removeSource(source);
		};
	});

	$effect(() => {
		if (!ctx.isLoaded) return;
		const source = ctx.map?.getSource(sourceId) as GeoJSONSource | undefined;
		source?.setData(dots);
	});

	let previous: Paint = {};
	$effect(() => {
		const map = ctx.map;
		if (!ctx.isLoaded || !map?.getLayer(layerId)) return;
		for (const key of Object.keys({ ...previous, ...merged }) as (keyof Paint)[]) {
			map.setPaintProperty(layerId, key, merged[key] as never);
		}
		previous = merged;
	});
</script>
