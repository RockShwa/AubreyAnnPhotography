<script lang="ts">
	import AlbumGrid from "$lib/components/AlbumGrid.svelte";
    import { categoryLabels } from "$lib/types";
    import type { PageData } from "./$types";

    let { data } : {data: PageData} = $props() 
</script>

<div>
    <h2>
        {categoryLabels[data.category]}
    </h2>

    <AlbumGrid albumSummaries={data.albumSummaries} emptyMessage='No albums have been added to this category' />
</div>