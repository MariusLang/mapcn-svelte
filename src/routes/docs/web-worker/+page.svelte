<script lang="ts">
	import DocsLayout from "$lib/components/docs/DocsLayout.svelte";
	import DocsSection from "$lib/components/docs/DocsSection.svelte";
	const cspCode = `script-src 'self' https://unpkg.com;
worker-src 'self' blob:;`;
	const selfHostWorkerCode = `cp node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs \\
   node_modules/maplibre-gl/dist/maplibre-gl-shared.mjs \\
   static/`;
	const workerUrlCode = `lib.setWorkerUrl("/maplibre-gl-worker.mjs");`;

	import { CodeBlock } from "$lib/components/docs/preview";
	import DocsCode from "$lib/components/docs/DocsCode.svelte";
</script>

<svelte:head><title>Web Worker - mapcn-svelte</title></svelte:head>
<DocsLayout
	title="Web Worker"
	description="Configure a strict CSP or host the MapLibre worker yourself."
	pathname="/docs/web-worker"
	><DocsSection title="Content Security Policy">
		<p>
			MapLibre parses tiles in a Web Worker, which ships as a separate file, so mapcn-svelte loads
			it from unpkg, pinned to your installed version. No setup is needed. Under a strict CSP, the
			worker needs:
		</p>
		<CodeBlock code={cspCode} language="bash" showLineNumbers={false} />
		<p>Your basemap host needs its own entries alongside these.</p>
	</DocsSection><DocsSection title="Self-hosting"
		><p>
			To self-host it instead, copy both files into <DocsCode>static/</DocsCode>. They must sit side
			by side:
		</p>
		<CodeBlock code={selfHostWorkerCode} language="bash" showLineNumbers={false} />
		<p>
			Replace the unpkg URL inside <DocsCode>loadMapLibre()</DocsCode> in the installed component:
		</p>
		<CodeBlock
			code={workerUrlCode}
			filename="src/lib/components/ui/map/Map.svelte"
			showLineNumbers={false}
		/>
	</DocsSection>
</DocsLayout>
