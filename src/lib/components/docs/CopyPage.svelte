<script lang="ts">
	import Copy from "@lucide/svelte/icons/copy";
	import ChevronDown from "@lucide/svelte/icons/chevron-down";
	import FileText from "@lucide/svelte/icons/file-text";
	import ExternalLink from "@lucide/svelte/icons/external-link";
	import { useCopy } from "$lib/use-copy.svelte";
	import { trackEvent } from "$lib/events";
	let { pathname }: { pathname: string } = $props();
	const markdown = $derived(pathname + ".md");
	const prompt = $derived(
		encodeURIComponent(
			"Read https://mapcn-svelte.dev" + markdown + " so I can ask questions about it."
		)
	);
	const clipboard = useCopy();
	let menu: HTMLDetailsElement;
	let failed = $state(false);
	async function copy() {
		failed = false;
		try {
			const response = await fetch(markdown);
			if (!response.ok) throw new Error("Page unavailable");
			if (await clipboard.copy(await response.text()))
				trackEvent({ name: "copy_page", properties: { pathname } });
		} catch {
			failed = true;
		}
	}
</script>

<svelte:window
	onkeydown={(event) => {
		if (event.key === "Escape" && menu.open) menu.open = false;
	}}
/>
<div data-docs-ignore class="relative flex items-center rounded-md border text-xs">
	<button class="hover:bg-muted flex h-8 items-center gap-2 px-3" onclick={copy}
		><Copy class="size-3.5" />{failed ? "Couldn't load" : clipboard.label("Copy page")}</button
	>

	<details
		bind:this={menu}
		class="group"
		onfocusout={(event) => {
			if (!event.currentTarget.contains(event.relatedTarget as Node))
				event.currentTarget.open = false;
		}}
	>
		<summary
			aria-label="Page options"
			class="hover:bg-muted flex h-8 cursor-pointer list-none items-center border-l px-2"
			><ChevronDown class="size-4" /></summary
		>
		<div
			class="bg-popover absolute top-full right-0 z-30 mt-1 w-48 rounded-md border p-1 shadow-md"
		>
			{#each [{ title: "View as Markdown", href: markdown }, { title: "Open in ChatGPT", href: "https://chatgpt.com/?q=" + prompt }, { title: "Open in Claude", href: "https://claude.ai/new?q=" + prompt }] as link (link.title)}
				<a
					class="hover:bg-muted flex items-center gap-2 rounded-sm p-2"
					href={link.href}
					target="_blank"
					rel="noopener noreferrer"
					>{#if link.href === markdown}<FileText class="size-4" />{:else}<ExternalLink
							class="size-4"
						/>{/if}{link.title}</a
				>
			{/each}
		</div>
	</details>
</div>
