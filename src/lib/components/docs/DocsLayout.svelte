<script lang="ts">
	import { setContext } from "svelte";
	import CopyPage from "./CopyPage.svelte";
	import DocsToc from "./DocsToc.svelte";
	import { findNeighbors } from "$lib/docs-navigation";

	import ChevronLeft from "@lucide/svelte/icons/chevron-left";
	import ChevronRight from "@lucide/svelte/icons/chevron-right";

	interface NavLink {
		title: string;
		href: string;
	}

	interface TocItem {
		title: string;
		slug: string;
	}

	const DOCS_TOC_CONTEXT = "docs-toc";

	const { title, description, pathname, prev, next, toc, children } = $props<{
		title: string;
		description: string;
		pathname?: string;
		prev?: NavLink;
		next?: NavLink;
		toc?: TocItem[];
		children?: import("svelte").Snippet;
	}>();

	const neighbors = $derived.by(() => {
		if (pathname && (!prev || !next)) {
			const result = findNeighbors(pathname);
			return {
				previous: prev ?? result.previous,
				next: next ?? result.next,
			};
		}
		return { previous: prev, next };
	});

	let registeredToc = $state<TocItem[]>([]);
	let sectionRegistry: Record<string, TocItem> = {};

	function registerSection(item: TocItem) {
		if (sectionRegistry[item.slug]) return;
		sectionRegistry[item.slug] = item;
		registeredToc = Object.values(sectionRegistry);
	}

	function unregisterSection(slug: string) {
		if (!sectionRegistry[slug]) return;
		delete sectionRegistry[slug];
		registeredToc = Object.values(sectionRegistry);
	}

	setContext(DOCS_TOC_CONTEXT, {
		registerSection,
		unregisterSection,
	});
</script>

<div class="flex min-w-0 flex-1">
	<div
		class="mx-auto flex max-w-[49rem] min-w-0 flex-1 flex-col pt-10 pb-20 lg:pt-12 lg:pl-8 xl:pr-8"
	>
		<article data-docs>
			<div class="grid items-center gap-x-6 gap-y-2 sm:grid-cols-[1fr_auto]">
				<h1 class="text-foreground text-3xl font-medium tracking-[-0.04em] md:text-4xl">{title}</h1>
				<div class="flex items-center gap-2 max-sm:order-last max-sm:mt-3" data-docs-ignore>
					{#if pathname}<CopyPage {pathname} />{/if}
				</div>
				<p class="text-muted-foreground text-lg leading-relaxed text-balance">{description}</p>
			</div>
			<div class="mt-12 mb-16 space-y-14 [&>*:has(+[data-slot=docs-note])]:mb-6">
				{@render children?.()}
			</div>
		</article>
		{#if neighbors.previous || neighbors.next}
			<nav
				aria-label="Documentation pages"
				class="mt-auto flex justify-between gap-4 border-t pt-8"
			>
				{#if neighbors.previous}
					<a href={neighbors.previous.href} class="group flex flex-col gap-1">
						<span
							class="text-muted-foreground group-hover:text-foreground pl-5.5 text-sm transition-colors"
							>Previous</span
						>
						<span class="flex items-center gap-1.5 font-medium"
							><ChevronLeft class="size-4 shrink-0" />{neighbors.previous.title}</span
						>
					</a>
				{/if}
				{#if neighbors.next}
					<a href={neighbors.next.href} class="group ml-auto flex flex-col items-end gap-1">
						<span
							class="text-muted-foreground group-hover:text-foreground pr-5.5 text-sm transition-colors"
							>Next</span
						>
						<span class="flex items-center gap-1.5 font-medium"
							>{neighbors.next.title}<ChevronRight class="size-4 shrink-0" /></span
						>
					</a>
				{/if}
			</nav>
		{/if}
	</div>
	<aside class="hidden w-60 shrink-0 pl-8 xl:block">
		<div
			class="no-scrollbar sticky top-16 -mx-3 max-h-[calc(100svh-7rem)] overflow-y-auto px-3 pt-14.5"
		>
			<DocsToc items={toc ?? registeredToc} />
		</div>
	</aside>
</div>
