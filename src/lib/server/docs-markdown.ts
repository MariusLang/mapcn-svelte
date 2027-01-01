import { siteUrl } from "../llm-content";
import TurndownService from "turndown";
import { error } from "@sveltejs/kit";

export function docsMarkdown(html: string) {
	const article = html.match(/<article data-docs[^>]*>([\s\S]*?)<\/article>/)?.[1];
	if (!article) error(500, "Missing documentation content");
	const converter = new TurndownService({ headingStyle: "atx", codeBlockStyle: "fenced" });
	converter.addRule("omitControls", {
		filter: (node) =>
			node.hasAttribute("data-docs-ignore") ||
			["BUTTON", "SVG", "SELECT"].includes(node.nodeName.toUpperCase()),
		replacement: () => "",
	});
	converter.addRule("link", {
		filter: "a",
		replacement: (content, node) => {
			const href = (node as HTMLElement).getAttribute("href");
			if (!href || href.startsWith("#")) return content === "#" ? "" : content;
			return "[" + content + "](" + new URL(href, siteUrl).href + ")";
		},
	});
	converter.addRule("note", {
		filter: (node) => node.getAttribute("data-slot") === "docs-note",
		replacement: (content) => "\n\n> " + content.trim().replaceAll("\n", "\n> ") + "\n\n",
	});
	converter.addRule("props", {
		filter: "table",
		replacement: (_, node) => {
			const rows = Array.from((node as HTMLElement).querySelectorAll("tr"), (row) => {
				const cells = Array.from(row.querySelectorAll("th,td"), (cell) =>
					cell.textContent?.trim().replaceAll("|", "\\|")
				);
				return "| " + cells.join(" | ") + " |";
			});
			const columns = (node as HTMLElement).querySelectorAll("th").length;
			if (columns) rows.splice(1, 0, "|" + " --- |".repeat(columns));
			return "\n\n" + rows.join("\n") + "\n\n";
		},
	});
	converter.addRule("source", {
		filter: "pre",
		replacement: (_, node) => {
			const pre = node as HTMLElement;
			const language =
				pre.closest("[data-language]")?.getAttribute("data-language") ??
				pre.querySelector("code")?.getAttribute("data-language") ??
				"";
			return "\n\n```" + language + "\n" + pre.textContent?.trimEnd() + "\n```\n\n";
		},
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
