<script lang="ts">
	import AlbumCard from "./AlbumCard.svelte";

    let { albumSummaries, emptyMessage } = $props();
</script>

<div class='grid'>
    {#each albumSummaries as summary (summary.id)}
        <div> <AlbumCard summary={summary} /> </div>
    {:else}
        <p> {emptyMessage} </p>
    {/each}
</div>

<style>
    .grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
		gap: 16px;
        padding: 16px;
        justify-content: flex-start;
    }
</style>