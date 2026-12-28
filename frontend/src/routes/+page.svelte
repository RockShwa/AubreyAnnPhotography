<script lang="ts">
	import AlbumGrid from '$lib/components/AlbumGrid.svelte';
	import SiteHeader from '$lib/components/SiteHeader.svelte';

    let { data } = $props()
</script>

<!-- create a new card for each summary, the thing in parentheses is the unique id for each item, needed -->
 <SiteHeader></SiteHeader>

 <AlbumGrid albumSummaries={data.albumSummaries} emptyMessage='Album List is Empty!' />