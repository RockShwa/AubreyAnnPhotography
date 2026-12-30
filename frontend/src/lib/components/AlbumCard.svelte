<script lang="ts">
	import { photoURL } from "$lib/api";
	import type { AlbumSummary } from "$lib/types";
    import { resolve } from "$app/paths";

    let { summary }: { summary: AlbumSummary } = $props();
</script>

<!-- Card has a title and cover image -->

<div class='card'>
    <a href={resolve('/albums/[id]', {id: summary.id})}>
        <img
            src={photoURL(summary.coverPhoto.key)}
            alt={summary.coverPhoto.altText}
            width={summary.coverPhoto.width}
            height={summary.coverPhoto.height}
        />

        <h2 class="album-text">
            {summary.title}
        </h2>

    </a>
</div>

<style>
    .card {
        background-color: #e0dedc;
        padding: 16px
    }

    img {
        display: block;
        width: 100%;
        aspect-ratio: 1 / 1;
        object-fit: cover;
    }

    .album-text {
        font-family: 'Homemade Apple', serif;
        font-weight: 600;
        font-style: normal;
        font-size: medium;
        color: var(--text-color-brown);
        text-align: center;
        padding: 30px
    }
</style>
