import { docsExampleLoader } from "$lib/docs-example-loader";
export const load = async () => ({
	StylingExample: await docsExampleLoader.single("StylingExample"),
});
