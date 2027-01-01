import registry from "../../registry.json" with { type: "json" };
import { mapInstallCommand } from "./llm-prompts.ts";

interface ComponentDoc {
	title: string;
	href: string;
	description: string;
}

interface RegistryFile {
	path: string;
	target?: string;
	type?: string;
}

export interface RegistryItem {
	name: string;
	type: string;
	title?: string;
	description?: string;
	dependencies?: string[];
	devDependencies?: string[];
	registryDependencies?: string[];
	files?: RegistryFile[];
	categories?: string[];
	meta?: {
		components?: ComponentDoc[];
	};
}

interface RegistrySchema {
	name: string;
	homepage?: string;
	items: RegistryItem[];
}

const typedRegistry = registry as RegistrySchema;
export const siteUrl = "https://mapcn-svelte.dev";

function code(value: string) {
	return `\`${value}\``;
}

function formatList(items: string[] | undefined, fallback = "None") {
	if (!items?.length) return fallback;
	return items.map((item) => `- ${item}`).join("\n");
}

function formatFiles(files: RegistryFile[] | undefined) {
	if (!files?.length) return "None";

	return files
		.map((file) => {
			const target = file.target ? ` -> ${file.target}` : "";
			const type = file.type ? ` (${file.type})` : "";
			return `- ${file.path}${target}${type}`;
		})
		.join("\n");
}

export function createBasemapMarkdown() {
	return `## Basemap Selection

- Use ${code("<Map>")} without ${code("blank")} for the default free CARTO basemap tiles. This is best for store locators, delivery tracking, logistics maps, address maps, and any UI where users need streets, place labels, or geographic context.
- Use ${code("<Map blank>")} for a transparent, tile-less canvas. Add your own layers such as ${code("MapDots")}, ${code("MapGeoJSON")}, ${code("MapArc")}, markers, clusters, or custom MapLibre layers. A blank globe has a tinted sphere. This is best for choropleths, arc maps, dot maps, dashboards, and data visualizations where the data should define the geography.
- If the user wants a blank map with only countries or country borders, use ${code("<Map blank>")} with ${code("<MapGeoJSON data={WORLD_GEOJSON} />")}. For world countries, a Natural Earth GeoJSON source works well: ${code("https://cdn.jsdelivr.net/gh/nvkelso/natural-earth-vector@v5.1.2/geojson/ne_110m_admin_0_countries.geojson")}. Users can also provide their own GeoJSON URL or GeoJSON object to ${code("MapGeoJSON")}.
- Use the ${code("styles")} prop for custom MapLibre-compatible style URLs or style objects, for example MapTiler, OpenFreeMap, CARTO, or a self-hosted style. Explicit ${code("styles")} override ${code("blank")}.
`;
}

function getComponentDocs() {
	return typedRegistry.items.flatMap((item) => {
		if (item.type !== "registry:ui") return [];

		const components = item.meta?.components ?? [
			{
				title: item.title ?? item.name,
				href: `/llm/${item.name}`,
				description: item.description ?? "No description.",
			},
		];

		return components;
	});
}

export function getItemInstallCommand(item: RegistryItem) {
	return item.name === "map"
		? mapInstallCommand
		: `npx shadcn-svelte@latest add ${siteUrl}/r/${item.name}.json`;
}

export function getRegistryItem(name: string) {
	return typedRegistry.items.find((entry) => entry.name === name);
}

export function getRegistryItemNames() {
	return typedRegistry.items.map((item) => item.name);
}

export function createLlmIndexMarkdown() {
	const components = getComponentDocs();
	const blocks = typedRegistry.items.filter((item) => item.type === "registry:block");

	return `# mapcn-svelte

mapcn-svelte is a free, open-source shadcn-svelte-style registry of ready-to-use Svelte map components and blocks. It is built on MapLibre GL, styled with Tailwind CSS, and intended for projects that already use shadcn-svelte.

Website: ${siteUrl}
Registry index: ${siteUrl}/r/index.json
Agent skill: ${siteUrl}/docs/skill

## Install the base map component

Run:

\`\`\`bash
${mapInstallCommand}
\`\`\`

Then import from ${code("$lib/components/ui/map")}:

\`\`\`svelte
<script lang="ts">
\timport { Map, MapControls } from "$lib/components/ui/map";
</script>

<div class="h-[320px] overflow-hidden rounded-lg">
\t<Map center={[-74.006, 40.7128]} zoom={11}>
\t\t<MapControls />
\t</Map>
</div>
\`\`\`

${createBasemapMarkdown()}

## Components

Install once with ${code(mapInstallCommand)}, then import these APIs from ${code("$lib/components/ui/map")}:

${components.map((item) => `- [${item.title}](${item.href}.md) - ${item.description}`).join("\n")}

## Blocks

${blocks.map((item) => `- [${item.title ?? item.name}](/llm/${item.name}) - install with ${code(getItemInstallCommand(item))}`).join("\n")}
`;
}

export function createLlmItemMarkdown(item: RegistryItem) {
	const installCommand = getItemInstallCommand(item);

	return `# ${item.title ?? item.name}

${item.description ?? "No description available."}

Type: ${code(item.type)}
Registry item: ${siteUrl}/r/${item.name}.json

## Install

\`\`\`bash
${installCommand}
\`\`\`

## Dependencies

${formatList(item.dependencies)}

## Dev Dependencies

${formatList(item.devDependencies)}

## Registry Dependencies

${formatList(item.registryDependencies)}

## Files

${formatFiles(item.files)}

${item.name === "map" ? createBasemapMarkdown() : ""}
`;
}
