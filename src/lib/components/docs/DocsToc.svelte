<script lang="ts">
	import { cn } from "$lib/utils";
	interface TocItem {
		title: string;
		slug: string;
	}

	let { items, className }: { items: TocItem[]; className?: string } = $props();

	let activeId = $state<string | null>(null);
	let lockedAt: number | null = null;

	function selectItem(event: MouseEvent, slug: string) {
		if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
		activeId = slug;
		requestAnimationFrame(() => {
			lockedAt = window.scrollY;
			activeId = slug;
		});
	}

	$effect(() => {
		const headings = items.map(({ slug }) => document.getElementById(slug));
		lockedAt = null;
		function update() {
			if (lockedAt !== null && Math.abs(window.scrollY - lockedAt) < 1) return;
			lockedAt = null;
			const height = document.documentElement.scrollHeight;
			const atBottom =
				height > window.innerHeight && window.innerHeight + window.scrollY >= height - 4;
			activeId = atBottom
				? (items.at(-1)?.slug ?? null)
				: (headings.findLast((el) => el && el.getBoundingClientRect().top <= 128)?.id ??
					items[0]?.slug ??
					null);
		}
		update();
		window.addEventListener("scroll", update, { passive: true });
		return () => window.removeEventListener("scroll", update);
	});
</script>

{#if items?.length}
	<nav aria-label="On this page" class={cn("flex flex-col", className)}>
		<p class="text-foreground mb-4 text-sm font-medium">On this page</p>
		<div
			class="before:bg-border relative flex flex-col before:absolute before:inset-y-1.5 before:left-0 before:w-px"
		>
			{#each items as item (item.slug)}
				{@const isActive = item.slug === activeId}
				<a
					onclick={(event) => selectItem(event, item.slug)}
					aria-current={isActive ? "location" : undefined}
					href={`#${item.slug}`}
					class={cn(
						"relative py-1.5 pl-3 text-sm no-underline transition-colors before:absolute before:inset-y-1.5 before:left-0 before:w-px",
						isActive
							? "text-foreground before:bg-foreground"
							: "text-muted-foreground hover:text-foreground"
					)}
				>
					{item.title}
				</a>
			{/each}
		</div>
	</nav>
{/if}
