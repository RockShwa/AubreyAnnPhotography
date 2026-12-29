<script lang="ts">
	import { photoURL } from "$lib/api";
	import { DELAY } from "$lib/config";
	import type { Photo } from "$lib/types";

    let { photos }: { photos: Photo[] } = $props();

    let index: number = $state(0)
    let paused = $state(false)

    $effect(() => {
        if (paused || photos.length < 2) {
            return // timer does not advance when these things are true
        }

        const id = setInterval(() => { changePhotoForward() }, DELAY) // tick increases every 5000 ms
        return () => clearInterval(id)
    })

    function changePhotoForward() {
        if (index + 1 >= photos.length) {
            index = 0
        } else {
            index += 1
        }
    }

    function changePhotoBack() {
        if (index - 1 < 0) {
            index = photos.length - 1
        } else {
            index -= 1
        }
    }
</script>

<!-- Slideshow of images, aria-hidden hides them when we're not on that index -->
<div
    role = 'region'
    aria-label = 'Slideshow'
    onmouseenter={() => (paused = true)}
    onmouseleave={() => (paused = false)}>
    <!-- When next or previous clicked, change aria-hidden and increment index -->

    {#if photos.length !== 0}
        <button onclick={() => changePhotoBack()}>Previous</button>

        {#each photos as photo, i (photo.id)}
            <img
                src={photoURL(photo.key)}
                alt={photo.altText}
                width={photo.width}
                height={photo.height}
                aria-hidden={i !== index} 
            />
        {/each}

        <button onclick={() => changePhotoForward()}>Next</button>
    {:else}
        <p>No photos have been added to the slideshow</p>
    {/if}
</div>