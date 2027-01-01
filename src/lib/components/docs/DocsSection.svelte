<script lang="ts">
	import { getContext, onMount, onDestroy } from "svelte";

	const DOCS_TOC_CONTEXT = "docs-toc";

	interface TocContext {
		registerSection: (item: { title: string; slug: string }) => void;
		unregisterSection: (slug: string) => void;
	}

	const { title, children } = $props<{
		title?: string;
		children?: import("svelte").Snippet;
	}>();

	const slug = $derived(
		title
			? title
					.toLowerCase()
					.replace(/[^a-z0-9]+/g, "-")
					.replace(/(^-|-$)/g, "")
			: undefined
	);
	let tocContext: TocContext | null = null;

	// Register with TOC context on mount
	onMount(() => {
		if (title && slug) {
			try {
				tocContext = getContext<TocContext>(DOCS_TOC_CONTEXT);
				if (tocContext) {
					tocContext.registerSection({ title, slug });
				}
			} catch {
				// Not in a DocsLayout context
			}
		}
	});

	onDestroy(() => {
		if (tocContext && title && slug) {
			tocContext.unregisterSection(slug);
		}
	});
</script>

<section class="space-y-5">
	{#if title}
		<div class="group flex w-fit items-baseline gap-2">
			<h2
				id={slug}
				class="text-foreground scroll-mt-24 text-xl font-medium tracking-tight md:text-[1.375rem]"
			>
				{title}
			</h2>
			<a
				href={`#${slug}`}
				aria-label={`Link to ${title}`}
				class="text-muted-foreground/60 hover:text-foreground text-xl font-medium opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
				>#</a
			>
		</div>
	{/if}

	<div
		class="[&_em]:text-muted-foreground [&_strong]:text-foreground [&>ol]:text-foreground/85 [&>ol]:marker:text-muted-foreground [&>p]:text-foreground/85 [&>ul]:text-foreground/85 [&>ul]:marker:text-muted-foreground space-y-4 leading-[1.75] [&_strong]:font-medium [&>*:has(+[data-slot=docs-block])]:mb-6 [&>[data-slot=docs-block]:not(:last-child)]:mb-6 [&>ol]:list-decimal [&>ol]:space-y-2 [&>ol]:pl-5 [&>ol>li]:leading-[1.75] [&>p]:leading-[1.75] [&>ul]:list-disc [&>ul]:space-y-2 [&>ul]:pl-5 [&>ul>li]:leading-[1.75]"
	>
		{@render children?.()}
	</div>
</section>
