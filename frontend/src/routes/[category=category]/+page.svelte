<script lang="ts">
	import { createPageTitle } from "$lib/api";
	import AlbumGrid from "$lib/components/AlbumGrid.svelte";
	import { categoryDescriptions, categoryLabels } from "$lib/types";

    import type { PageData } from "./$types";

    let { data } : {data: PageData} = $props() 
</script>

<svelte:head>
    <title> {createPageTitle(data.category)} </title>
    <meta name="description" content={categoryDescriptions[data.category]} />
</svelte:head>

<div>
    <h2>
        {categoryLabels[data.category]}
    </h2>

    <AlbumGrid albumSummaries={data.albumSummaries} emptyMessage='No albums have been added to this category' />
</div>