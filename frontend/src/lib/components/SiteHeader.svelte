<script lang="ts">
    import { resolve } from "$app/paths";
	import { categories, categoryLabels } from "$lib/types";

    let open = $state(false)
</script>

<header class='flex justify-between mx-1'>

    <a class='m-2' href={resolve('/')}>Aubrey Ann Photography</a>

    <div class='justify-center'>
        <!-- On mobile, when the menu is open links should be shown and when it's closed links should be hidden -->
        <!-- On desktop the links should be always open and button shouldd be hidden, the md:flex overrides and shows links always when screen size is medium or larger -->
        <nav class={`${open ? 'flex' : 'hidden'} md:flex`}>
            {#each categories as category (category)}
                <a class='m-2'
                    onclick={() => (open = false)}
                    href={resolve('/[category=category]', {category})}
                >
                    {categoryLabels[category]}
                </a>
            {/each}

            <a class='m-2' onclick={() => (open = false)} href={resolve('/about')}>About</a>

            <a class='m-2' onclick={() => (open = false)} href={resolve('/pricing')}>Pricing</a>
        </nav>
    </div>

    <!-- Button only shows on mobile --> 
    <button 
        class='md:hidden' // hidden on anything larger than a 'medium device (phones smaller than this)' -> maybe do some researh
        aria-expanded={open}
        onclick={() => (open = !open)}
    >
        Menu <!-- Replace with just an icon? -->
    </button>
</header>