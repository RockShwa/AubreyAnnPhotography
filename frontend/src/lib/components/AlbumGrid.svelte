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
        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
		gap: 16px;
        padding-left: 30px;
        padding-right: 30px;
    }
</style>