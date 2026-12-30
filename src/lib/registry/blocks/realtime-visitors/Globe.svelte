<script lang="ts">
	import { useMap, MapDots } from "$lib/registry/ui/map";
	import { useWorldData } from "$lib/use-world-data.svelte.js";
	import type { Country } from "./data";
	let { focus }: { focus?: Country } = $props();
	const ctx = useMap();
	const world = useWorldData();
	let hovered = $state(false);
	const START_CENTER: [number, number] = [14, 18];
	const GLOBE_SCALE = 1.08;
	const WORLD_SIZE_PX = 512;
	const SPIN_DEGREES_PER_SECOND = 5;
	const HIGHLIGHT_COLOR = "#3b82f6";
	const BASE_COLORS = { light: "#b5b5b5", dark: "#4a4a4a" };

	$effect(() => {
		const map = ctx.map;
		if (!map) return;
		const fit = () => {
			const { clientWidth, clientHeight } = map.getContainer();
			const diameter = Math.min(clientWidth, clientHeight) * GLOBE_SCALE;
			const shrink = Math.cos((map.getCenter().lat * Math.PI) / 180);
			map.setZoom(Math.log2((diameter * Math.PI * shrink) / WORLD_SIZE_PX));
		};
		fit();
		map.on("resize", fit);
		return () => {
			map.off("resize", fit);
		};
	});

	$effect(() => {
		const map = ctx.map;
		const lng = focus?.lng,
			lat = focus?.lat;
		if (!map) return;
		if (lng === undefined || lat === undefined) {
			const center: [number, number] = [map.getCenter().lng, START_CENTER[1]];
			map.easeTo({ center, duration: 1000 });
			return;
		}
		const center: [number, number] = [lng, lat];
		const recenter = () => map.jumpTo({ center });
		map.easeTo({ center, duration: 1000 });
		map.on("resize", recenter);
		return () => {
			map.off("resize", recenter);
		};
	});

	$effect(() => {
		const map = ctx.map;
		if (!map) return;
		const container = map.getCanvasContainer();
		const move = (event: PointerEvent) => {
			if (event.pointerType !== "mouse") return;
			const { left, top } = container.getBoundingClientRect();
			const x = event.clientX - left;
			const y = event.clientY - top;
			const nearest = map.project(map.unproject([x, y]));
			const onGlobe = Math.hypot(nearest.x - x, nearest.y - y) < 1;
			const onMarker = (event.target as Element).closest(".maplibregl-marker") !== null;
			hovered = onGlobe || onMarker;
		};
		const leave = () => {
			hovered = false;
		};
		container.addEventListener("pointermove", move);
		container.addEventListener("pointerleave", leave);
		return () => {
			container.removeEventListener("pointermove", move);
			container.removeEventListener("pointerleave", leave);
		};
	});

	$effect(() => {
		const map = ctx.map;
		if (!map || !ctx.isLoaded || hovered || focus) return;
		if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

		let previous = performance.now();
		let frame = requestAnimationFrame(function spin(now) {
			if (!map.isMoving()) {
				const center = map.getCenter();
				const degrees = ((now - previous) / 1000) * SPIN_DEGREES_PER_SECOND;
				map.jumpTo({ center: [center.lng - degrees, center.lat] });
			}
			previous = now;
			frame = requestAnimationFrame(spin);
		});
		return () => cancelAnimationFrame(frame);
	});
</script>

{#if world.data}
	<MapDots
		data={world.data}
		spacing={1.8}
		size={0.5}
		paint={{
			"fill-color": [
				"match",
				["get", "ISO_A2_EH"],
				focus?.code ?? "",
				HIGHLIGHT_COLOR,
				BASE_COLORS[ctx.resolvedTheme],
			],
		}}
	/>
{/if}
