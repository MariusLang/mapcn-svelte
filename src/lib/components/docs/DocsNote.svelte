<script lang="ts">
	const { children } = $props<{
		children?: import("svelte").Snippet;
	}>();
</script>

<div
	data-slot="docs-note"
	class="bg-surface text-foreground/80 [&_strong]:text-foreground rounded-lg px-4 py-3 text-[0.9375rem] leading-relaxed [&_strong]:font-medium"
>
	{@render children?.()}
</div>
