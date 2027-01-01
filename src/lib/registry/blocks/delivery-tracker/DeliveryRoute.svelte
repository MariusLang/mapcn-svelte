<script lang="ts">
	import { MapRoute, useMap } from "$lib/registry/ui/map";
	import { progressFraction, routeStyle } from "./data";
	let {
		coordinates,
		children,
	}: { coordinates: [number, number][]; children: import("svelte").Snippet } = $props();
	const ctx = useMap();
</script>

<MapRoute
	id="delivery-route"
	{coordinates}
	progress={progressFraction}
	color={routeStyle.remaining.color[ctx.resolvedTheme]}
	width={routeStyle.remaining.width}
	opacity={routeStyle.remaining.opacity}
	interactive={false}
>
	{@render children()}</MapRoute
>
