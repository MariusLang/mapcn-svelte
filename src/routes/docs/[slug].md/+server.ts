import { markdownResponse } from "$lib/server/docs-markdown";
import { fullNavItems } from "$lib/docs-navigation";
import type { RequestHandler } from "./$types";
export const prerender = true;
export const entries = () =>
	fullNavItems
		.filter((item) => item.href.startsWith("/docs/"))
		.map((item) => ({ slug: item.href.slice(6) }));
export const GET: RequestHandler = ({ fetch, params }) =>
	markdownResponse(fetch, "/docs/" + params.slug);
