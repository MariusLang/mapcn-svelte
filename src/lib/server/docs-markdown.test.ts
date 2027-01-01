import { expect, it } from "vitest";
import { docsMarkdown } from "./docs-markdown";

it("keeps guide links and source code while skipping preview controls", () => {
	const result = docsMarkdown(
		`<article data-docs><div data-docs-ignore>Preview</div><button>Copy</button><a href="#intro">Introduction</a> <a href="/docs/basemaps#country-data">Data</a><div data-language="svelte"><pre><code>&lt;Map /&gt;</code></pre></div></article>`
	);
	expect(result).toContain(
		"Introduction [Data](https://mapcn-svelte.dev/docs/basemaps#country-data)"
	);
	expect(result).toContain("```svelte\n<Map />\n```");
	expect(result).not.toMatch(/Preview|Copy/);
});

it("keeps union types in a single Markdown table cell", () => {
	expect(
		docsMarkdown(
			"<article data-docs><table><tr><th>Prop</th><th>Type</th></tr><tr><td>theme</td><td>light | dark</td></tr></table></article>"
		)
	).toBe("| Prop | Type |\n| --- | --- |\n| theme | light \\| dark |\n");
});
