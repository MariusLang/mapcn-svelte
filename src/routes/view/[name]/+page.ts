import { error } from "@sveltejs/kit";
import type { PageLoad } from "./$types";

const blockComponents: Record<string, () => Promise<{ default: unknown }>> = {
	"realtime-visitors": () => import("$lib/registry/blocks/realtime-visitors/Page.svelte"),
	"analytics-map": () => import("$lib/registry/blocks/analytics-map/Page.svelte"),
	"analytics-card": () => import("$lib/registry/blocks/analytics-card/Page.svelte"),
	"community-globe": () => import("$lib/registry/blocks/community-globe/Page.svelte"),
	choropleth: () => import("$lib/registry/blocks/choropleth/Page.svelte"),
	heatmap: () => import("$lib/registry/blocks/heatmap/Page.svelte"),
	"delivery-tracker": () => import("$lib/registry/blocks/delivery-tracker/Page.svelte"),
	"logistics-network": () => import("$lib/registry/blocks/logistics-network/Page.svelte"),
	"store-locator": () => import("$lib/registry/blocks/store-locator/Page.svelte"),
	"uptime-monitor": () => import("$lib/registry/blocks/uptime-monitor/Page.svelte"),
};

export const entries = () => Object.keys(blockComponents).map((name) => ({ name }));

export const load: PageLoad = async ({ params }) => {
	const loader = blockComponents[params.name];
	if (!loader) {
		error(404, `Block "${params.name}" not found`);
	}

	const module = await loader();
	const title = params.name
		.split("-")
		.map((w) => w.charAt(0).toUpperCase() + w.slice(1))
		.join(" ");

	return {
		component: module.default,
		name: title,
	};
};
