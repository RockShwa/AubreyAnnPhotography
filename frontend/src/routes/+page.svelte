<script lang="ts">
    import AlbumCard from "$lib/components/AlbumCard.svelte";
    let { data } = $props()
</script>

<!-- create a new card for each summary, the thing in parentheses is the unique id for each item, needed -->
{#each data.albumSummaries as albumSummary (albumSummary.id)} 
    <AlbumCard summary={albumSummary} />
{:else}
    <p> Album List is Empty! </p>
{/each}
