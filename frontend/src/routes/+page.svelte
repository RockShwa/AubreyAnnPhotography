<script lang="ts">
	import AlbumGrid from '$lib/components/AlbumGrid.svelte';

    let { data } = $props()
</script>

<!-- create a new card for each summary, the thing in parentheses is the unique id for each item, needed -->
 <AlbumGrid albumSummaries={data.albumSummaries} emptyMessage='Album List is Empty!' />