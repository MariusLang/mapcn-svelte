<script lang="ts">
	import { useCopy } from "$lib/use-copy.svelte";
	import Check from "@lucide/svelte/icons/check";
	import X from "@lucide/svelte/icons/x";
	import Copy from "@lucide/svelte/icons/copy";
	import { Button } from "$lib/registry/ui/button/index";
	import { mapInstallAgentPrompt } from "$lib/llm-prompts";
	import { trackEvent } from "$lib/events";

	const clipboard = useCopy();

	async function copyPrompt() {
		if (await clipboard.copy(mapInstallAgentPrompt)) trackEvent({ name: "copy_agent_prompt" });
	}
</script>

<div
	data-docs-ignore
	class="bg-muted/50 ring-foreground/5 dark:bg-muted/30 w-full rounded-xl p-1 ring-1"
>
	<div class="flex items-center justify-between gap-4 p-0.5 pl-3">
		<p class="text-sm font-medium">Agent prompt</p>
		<Button
			type="button"
			onclick={copyPrompt}
			variant="ghost"
			size="icon-sm"
			aria-label={clipboard.label("Copy prompt")}
			class="text-muted-foreground"
		>
			{#if clipboard.copied}<Check />{:else if clipboard.failed}<X />{:else}<Copy />{/if}
		</Button>
	</div>
	<div class="bg-background ring-foreground/5 mt-1 rounded-lg p-4 shadow-xs ring-1">
		<p class="text-muted-foreground line-clamp-2 text-sm leading-relaxed">
			{mapInstallAgentPrompt}
		</p>
	</div>
</div>
