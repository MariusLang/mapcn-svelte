<script lang="ts">
	import { Map, MapGeoJSON } from "$lib/components/ui/map";
	const WORLD_GEOJSON =
		"https://cdn.jsdelivr.net/gh/nvkelso/natural-earth-vector@v5.1.2/geojson/ne_110m_admin_0_countries.geojson";
</script>

<div class="h-[400px] w-full">
	<Map blank center={[10, 25]}>
		<MapGeoJSON data={WORLD_GEOJSON} linePaint={false} />
	</Map>
</div>
