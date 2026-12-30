import TurndownService from "turndown";
import { error } from "@sveltejs/kit";

export function docsMarkdown(html: string) {
	const article = html.match(/<article data-docs[^>]*>([\s\S]*?)<\/article>/)?.[1];
	if (!article) error(500, "Missing documentation content");
	const converter = new TurndownService({ headingStyle: "atx", codeBlockStyle: "fenced" });
	converter.addRule("omitControls", {
		filter: (node) =>
			node.hasAttribute("data-docs-ignore") ||
			["BUTTON", "SVG", "SELECT"].includes(node.nodeName.toUpperCase()) ||
			(node.nodeName === "A" && node.getAttribute("href")?.startsWith("#") === true),
		replacement: () => "",
	});
	converter.addRule("propRow", {
		filter: "tr",
		replacement: (_, node) =>
			"\n- " +
			Array.from(node.childNodes)
				.filter((n) => n.nodeName === "TD" || n.nodeName === "TH")
				.map((n) => n.textContent?.trim())
				.join(" · ") +
			"\n",
	});
	converter.addRule("source", {
		filter: "pre",
		replacement: (_, node) => "\n\n```\n" + node.textContent?.trimEnd() + "\n```\n\n",
	});
	return converter.turndown(article) + "\n";
}

export async function markdownResponse(fetchPage: typeof fetch, path: string) {
	const response = await fetchPage(path);
	if (!response.ok) error(404, "Documentation page not found");
	return new Response(docsMarkdown(await response.text()), {
		headers: { "Content-Type": "text/markdown; charset=utf-8" },
	});
}
