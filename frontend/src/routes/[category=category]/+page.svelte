<script lang="ts">
    import AlbumCard from "$lib/components/AlbumCard.svelte";
    import { categoryLabels } from "$lib/types";
    import type { PageData } from "./$types";

    let { data } : {data: PageData} = $props() 
</script>

<div>
    <h2>
        {categoryLabels[data.category]}
    </h2>

    {#each data.albumSummaries as summary (summary.id)}
        <AlbumCard summary={summary} />
    {:else}
        <p> No albums have been added to this category </p>
    {/each}
</div>