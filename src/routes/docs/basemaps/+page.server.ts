import { docsExampleLoader } from "$lib/docs-example-loader";
export const load = async () => ({
	CustomStyleExample: await docsExampleLoader.single("CustomStyleExample"),
	BlankMapExample: await docsExampleLoader.single("BlankMapExample"),
});
