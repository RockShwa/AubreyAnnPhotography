<script lang="ts">
    import PhotoGrid from "$lib/components/PhotoGrid.svelte";
    let { data } = $props() // since data is passed as an album object, you have to access the album from the data first
</script>

<!-- create a new card for each summary, the thing in parentheses is the unique id for each item, needed -->
<div>
    <h2>
        {data.album.title}
    </h2>
    <h3>
       {data.album.description}
    </h3>

    <PhotoGrid photos={data.album.photos} />
</div>