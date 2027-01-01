import { docsExampleLoader } from "$lib/docs-example-loader";
export const load = async () => ({
	DotMapExample: await docsExampleLoader.single("DotMapExample"),
	DotMapHighlightExample: await docsExampleLoader.single("DotMapHighlightExample"),
	DotMapGlobeExample: await docsExampleLoader.single("DotMapGlobeExample"),
});
