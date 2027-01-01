<script lang="ts">
	import { Map, MapMarker, MarkerContent, MarkerLabel } from "$lib/registry/ui/map";
	import * as Tabs from "$lib/registry/ui/tabs/index.js";
	import { getSnapshot, UPDATE_INTERVAL_MS, getAvatarUrl, getFlagUrl } from "./data";
	import Globe from "./Globe.svelte";
	let updates = $state(0);
	let selected = $state<string | null>(null);
	const stats = $derived(getSnapshot(updates));
	function toggle(code: string) {
		selected = selected === code ? null : code;
	}
	$effect(() => {
		const timer = setInterval(() => updates++, UPDATE_INTERVAL_MS);
		return () => clearInterval(timer);
	});
</script>

<div class="flex min-h-screen items-center justify-center p-4">
	<div
		class="bg-card text-card-foreground flex w-full max-w-6xl flex-col overflow-hidden rounded-xl border md:h-[580px] md:flex-row"
	>
		<div class="relative h-[424px] min-w-0 pt-20 md:h-auto md:flex-1 md:pt-0">
			<Map
				blank
				projection={{ type: "globe" }}
				center={[14, 18]}
				zoom={1.5}
				options={{
					scrollZoom: false,
					doubleClickZoom: false,
					touchZoomRotate: false,
					boxZoom: false,
					keyboard: false,
					dragRotate: false,
				}}
				class="[&_.maplibregl-marker[style*='opacity:_0;']]:pointer-events-none"
			>
				<Globe focus={stats.countries.find((c) => c.code === selected)} />
				{#each stats.countries as c (c.code)}
					<MapMarker
						longitude={c.lng}
						latitude={c.lat}
						opacityWhenCovered={0}
						subpixelPositioning
						onclick={() => toggle(c.code)}
					>
						<MarkerContent>
							<img
								class={[
									"bg-muted ring-card size-8 rounded-full ring-2",
									selected === c.code && "ring-blue-500",
								]}
								src={getAvatarUrl(c.code)}
								alt=""
								draggable="false"
							/>
							<MarkerLabel
								position={c.label}
								class="bg-popover text-popover-foreground rounded-full border px-2 py-0.5 text-[11px]"
								>{c.name}
								<span class="text-muted-foreground ml-1.5 tabular-nums">{c.visitors}</span
								></MarkerLabel
							>
						</MarkerContent>
					</MapMarker>
				{/each}
			</Map>
			<div class="pointer-events-none absolute top-5 left-5">
				<p class="text-muted-foreground flex items-center gap-2 text-xs">
					<span class="size-1.5 rounded-full bg-emerald-500"></span>Active visitors
				</p>
				<p class="mt-1 text-4xl font-semibold tracking-tight tabular-nums">{stats.visitorCount}</p>
			</div>
		</div>
		<div class="flex min-h-0 flex-col p-5 md:w-96">
			<dl class="mb-5 grid grid-cols-2 gap-4 border-b pb-5">
				{#each [["Events", stats.eventCount], ["Countries", stats.countries.length]] as [label, count] (label)}
					<div>
						<dt class="text-muted-foreground text-xs">{label}</dt>
						<dd class="mt-1 text-2xl font-semibold tabular-nums">{count}</dd>
					</div>
				{/each}
			</dl>
			<Tabs.Root value="country" class="min-h-0 flex-1 gap-4">
				<div class="flex items-center justify-between">
					<Tabs.List
						><Tabs.Trigger value="country">Country</Tabs.Trigger><Tabs.Trigger value="source"
							>Source</Tabs.Trigger
						></Tabs.List
					>
					<span class="text-muted-foreground text-xs">Active visitors</span>
				</div>
				{#each ["country", "source"] as kind (kind)}
					{@const rows = kind === "country" ? stats.countries : stats.sources}
					<Tabs.Content value={kind} class="min-h-0 overflow-auto">
						{#each rows as row (row.name)}
							{@const code = "code" in row ? String(row.code) : null}
							{#snippet bar()}
								<span
									class="bg-primary/10 absolute inset-y-1 left-0 rounded-sm"
									style:width={(100 * row.visitors) / rows[0].visitors + "%"}
								></span>
								{#if code}<img
										draggable="false"
										src={getFlagUrl(code)}
										alt=""
										class="w-5 rounded-xs"
									/>{/if}
								<span class="flex-1">{row.name}</span><span class="tabular-nums"
									>{row.visitors}</span
								>
							{/snippet}
							{#if code}
								<button
									class="hover:bg-muted relative flex w-full items-center gap-2 rounded-md p-3 text-left text-sm aria-pressed:bg-blue-500/15"
									aria-pressed={selected === code}
									onclick={() => toggle(code)}>{@render bar()}</button
								>
							{:else}
								<div class="relative flex items-center gap-2 p-3 text-sm">{@render bar()}</div>
							{/if}
						{/each}
					</Tabs.Content>
				{/each}
			</Tabs.Root>
			<p class="text-muted-foreground mt-4 text-xs">
				Active in the last 5 minutes. Pick a country to locate it.
			</p>
		</div>
	</div>
</div>
