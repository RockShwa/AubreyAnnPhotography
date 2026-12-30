<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.png';
	import SiteFooter from '$lib/components/SiteFooter.svelte';
	import SiteHeader from '$lib/components/SiteHeader.svelte';

	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<div class='layout'>
	<SiteHeader></SiteHeader>

	<main>{@render children()}</main>

	<SiteFooter></SiteFooter>
</div>

<style>
	.layout {
		display: flex;
		flex-direction: column;
		min-height: 100vh
	}

	main {
		flex: 1;
	}
</style>
