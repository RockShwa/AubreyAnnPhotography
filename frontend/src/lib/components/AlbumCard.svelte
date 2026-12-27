<script lang="ts">
	import { photoURL } from "$lib/api";
	import type { AlbumSummary } from "$lib/types";
    import { resolve } from "$app/paths";

    let { summary }: { summary: AlbumSummary } = $props();
</script>

<!-- Card has a title and cover image -->

<a href={resolve('/albums/[id]', {id: summary.id})}>

    <h2>
        {summary.title}
    </h2>

    <img
        src={photoURL(summary.coverPhoto.key)}
        alt={summary.coverPhoto.altText}
        width={summary.coverPhoto.width}
        height={summary.coverPhoto.height}
    />

</a>
