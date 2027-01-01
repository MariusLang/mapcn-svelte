import { docsExampleLoader } from "$lib/docs-example-loader";
export const load = async () => ({
	StandalonePopupExample: await docsExampleLoader.single("StandalonePopupExample"),
	PopupClickExample: await docsExampleLoader.single("PopupClickExample"),
});
