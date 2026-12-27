<script lang="ts">
	import { photoURL } from "$lib/api";
	import type { Photo } from "$lib/types";

    let { photos }: { photos: Photo[] } = $props();
</script>

<!-- Photo Grid displays all photos passed to it -->
<div>
    {#each photos as photo (photo.id)} 
        <img
            src={photoURL(photo.key)}
            alt={photo.altText}
            width={photo.width}
            height={photo.height}
            loading='lazy'
        />
    {:else}
        <p> No Photos Have Been Added! </p>
    {/each}
</div>