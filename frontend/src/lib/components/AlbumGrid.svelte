<script lang="ts">
	import AlbumCard from "./AlbumCard.svelte";

    let { albumSummaries, emptyMessage } = $props();
</script>

<div>
    {#each albumSummaries as summary (summary.id)}
        <AlbumCard summary={summary} />
    {:else}
        <p> {emptyMessage} </p>
    {/each}
</div>