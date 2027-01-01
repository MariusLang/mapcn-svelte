<script lang="ts">
	import { page } from "$app/state";
	import { goto } from "$app/navigation";

	import * as Sidebar from "$lib/registry/ui/sidebar";
	import { docsNavigation as navigation } from "$lib/docs-navigation";

	const pathname = $derived(page.url.pathname);
</script>

<Sidebar.Root
	collapsible="none"
	class="sticky top-16 z-30 -ml-4 hidden h-[calc(100svh-4rem)] w-65 shrink-0 overscroll-none bg-transparent lg:flex"
>
	<Sidebar.Content class="no-scrollbar overflow-x-hidden pt-11 pb-10">
		{#each navigation as group (group.title)}
			<Sidebar.Group>
				<Sidebar.GroupLabel class="text-[13px]">
					{group.title}
				</Sidebar.GroupLabel>
				<Sidebar.GroupContent>
					<Sidebar.Menu class="gap-px">
						{#each group.items as item (item.href)}
							<Sidebar.MenuItem>
								<Sidebar.MenuButton
									isActive={pathname === item.href}
									class="text-foreground hover:bg-sidebar-accent/50 active:bg-sidebar-accent/50 h-9 font-medium"
									onclick={() => {
										goto(item.href);
									}}
								>
									{item.title}
								</Sidebar.MenuButton>
							</Sidebar.MenuItem>
						{/each}
					</Sidebar.Menu>
				</Sidebar.GroupContent>
			</Sidebar.Group>
		{/each}
	</Sidebar.Content>
</Sidebar.Root>
