import { markdownResponse } from "$lib/server/docs-markdown";
import type { RequestHandler } from "./$types";
export const prerender = true;
export const GET: RequestHandler = ({ fetch }) => markdownResponse(fetch, "/docs");
