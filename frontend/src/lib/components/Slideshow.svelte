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

        const id = setInterval(() => { changePhoto() }, DELAY) // tick increases every 5000 ms
        return () => clearInterval(id)
    })

    function changePhoto() {
        if (index + 1 >= photos.length) {
            index = 0
        } else {
            index += 1
        }
    }

</script>

<!-- Slideshow of images, aria-hidden hides them when we're not on that index -->
<div
    class = 'slideshow'
    role = 'region'
    aria-label = 'Slideshow'
    onmouseenter={() => (paused = true)}
    onmouseleave={() => (paused = false)}>
    <!-- When next or previous clicked, change aria-hidden and increment index -->

    {#if photos.length !== 0}
        {#each photos as photo, i (photo.id)}
            <img
                class='slide'
                class:active = {i === index}
                src={photoURL(photo.key)}
                alt={photo.altText}
                width={photo.width}
                height={photo.height}
                aria-hidden={i !== index} 
            />
        {/each}
    {:else}
        <p>No photos have been added to the slideshow</p>
    {/if}
</div>

<style>
    .slideshow {
        position: relative;
        aspect-ratio: 16 / 9;
        overflow: hidden;
        margin: 30px;
    }

    .slide {
        position: absolute;
        width: 100%;
        object-fit: cover;
        transition: opacity 0.6s;
        inset: 0;
        opacity: 0;
        height: 100%;
    }

    .slide.active {
        opacity: 1;
    }
</style>