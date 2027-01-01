import { docsExampleLoader } from "$lib/docs-example-loader";
export const load = async () => {
	const [basicMapExample, controlledMapFiles] = await Promise.all([
		docsExampleLoader.single("BasicMapExample"),
		docsExampleLoader.namedFiles(["ControlledMapExample"]),
	]);
	return {
		basicMapSource: basicMapExample.source,
		basicMapHighlighted: basicMapExample.highlighted,
		controlledMapFiles,
	};
};
