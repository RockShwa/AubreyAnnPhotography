<script lang="ts">
	import { photoURL } from "$lib/api";
	import type { AlbumSummary } from "$lib/types";
    import { resolve } from "$app/paths";

    let { summary }: { summary: AlbumSummary } = $props();
</script>

<!-- Card has a title and cover image -->

<a href={resolve('/albums/[id]', {id: summary.id})}>

    <img style="aspect-ratio: 3 / 3; width: 50%; object-fit: cover; border-radius: 15px;"
        src={photoURL(summary.coverPhoto.key)}
        alt={summary.coverPhoto.altText}
        width={summary.coverPhoto.width}
        height={summary.coverPhoto.height}
    />

    <h2>
        {summary.title}
    </h2>

</a>
