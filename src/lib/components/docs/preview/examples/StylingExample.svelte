<script lang="ts">
	import { Map, MapMarker, MarkerContent, MarkerLabel, MapGeoJSON } from "$lib/components/ui/map";
	const center: [number, number] = [-73.9903, 40.7359];
	const zone = circle(center, 1);
	function circle([lng, lat]: [number, number], km: number): GeoJSON.Polygon {
		const kmPerLng = 111.32 * Math.cos((lat * Math.PI) / 180);
		const ring = Array.from({ length: 65 }, (_, i): [number, number] => {
			const angle = (i / 64) * 2 * Math.PI;
			return [lng + (km / kmPerLng) * Math.cos(angle), lat + (km / 110.57) * Math.sin(angle)];
		});
		return { type: "Polygon", coordinates: [ring] };
	}
</script>

<div class="h-[400px]">
	<Map {center} zoom={13.2}>
		<MapGeoJSON
			data={zone}
			fillPaint={{ "fill-opacity": 0.15, "fill-color": "#2563eb" }}
			linePaint={{ "line-color": "#2563eb", "line-width": 1.5, "line-dasharray": [2, 2] }}
		/>
		<MapMarker longitude={center[0]} latitude={center[1]}
			><MarkerContent
				><div class="bg-primary ring-background size-3 rounded-full ring-2"></div>
				<MarkerLabel class="bg-background mb-2 rounded-md border px-3 py-1 shadow-sm"
					>Union Square store · 1 km delivery</MarkerLabel
				></MarkerContent
			></MapMarker
		>
	</Map>
</div>
