import { getContext } from "svelte";
import * as MapLibreGL from "maplibre-gl";

type MapContext = {
	getMap: () => MapLibreGL.Map | null;
	isLoaded: () => boolean;
	isStyleReady: () => boolean;
	isGlobe?: () => boolean;
	resolvedTheme?: () => "light" | "dark";
};

export function useMap() {
	const mapCtx = getContext<MapContext>("map");

	const map = $derived.by(() => mapCtx?.getMap() ?? null);
	const isLoaded = $derived.by(() => mapCtx?.isLoaded() ?? false);
	const isStyleReady = $derived.by(() => mapCtx?.isStyleReady() ?? false);
	const resolvedTheme = $derived.by(() => mapCtx?.resolvedTheme?.() ?? "light");

	return {
		get map() {
			return map;
		},
		get isLoaded() {
			return isLoaded;
		},
		get isStyleReady() {
			return isStyleReady;
		},
		get isGlobe() {
			return mapCtx?.isGlobe?.() ?? false;
		},
		get resolvedTheme() {
			return resolvedTheme;
		},
	};
}
