<script lang="ts">
    import { resolve } from "$app/paths";
	import { categories, categoryLabels } from "$lib/types";
    // import '@fontsource/amatic-sc';
    import '@fontsource/homemade-apple';

    let open = $state(false)
</script>

<header class='header'>

    <a class='aubreyannphotograhy' href={resolve('/')}>aubrey ann photography</a>

    <div class='linkGroup'>
        <!-- On mobile, when the menu is open links should be shown and when it's closed links should be hidden -->
        <!-- On desktop the links should be always open and button shouldd be hidden, the md:flex overrides and shows links always when screen size is medium or larger -->
        <nav class="menu-links" class:open>
            {#each categories as category (category)}
                <a class='link'
                    onclick={() => (open = false)}
                    href={resolve('/[category=category]', {category})}
                >
                    {categoryLabels[category]}
                </a>
            {/each}

            <a class='link' onclick={() => (open = false)} href={resolve('/about')}>About</a>

            <a class='link' onclick={() => (open = false)} href={resolve('/pricing')}>Pricing</a>
        </nav>
    </div>

    <!-- Button only shows on mobile --> 
    <button 
        class='page-button' // hidden on anything larger than a 'medium device (phones smaller than this)' -> maybe do some researh
        aria-expanded={open}
        onclick={() => (open = !open)}
    >
        Menu <!-- Replace with just an icon? -->
    </button>
</header>

<style>
    .aubreyannphotograhy {
        font-family: 'Homemade Apple', serif;
        font-weight: 600;
        font-style: normal;
        margin: 8px;
        padding: 10px;
        font-size: x-large;
        color: var(--text-color-brown)
    }

    .link {
        font-family:'Lucida Sans', 'Lucida Sans Regular', 'Lucida Grande', 'Lucida Sans Unicode', Geneva, Verdana, sans-serif;
        font-weight: 400;
        font-style: normal;
        margin: 8px;
        font-size: medium;
        color: var(--text-color-brown)
    }

    .header {
        background-color: var(--background-cream);
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        box-shadow: 0px 4px 12px 0px lightgray
    }

    .linkGroup {
        padding: 10px
    }

    .page-button {
        /* md:hidden */
        font-family:'Lucida Sans', 'Lucida Sans Regular', 'Lucida Grande', 'Lucida Sans Unicode', Geneva, Verdana, sans-serif;
        font-weight: 400;
        font-style: normal;
        font-size: medium;
        color: var(--background-cream);
        background-color: var(--text-color-brown);
        padding: 10px;
        border-radius: 999px;
        margin: 16px
    }

    .menu-links {
        display: none
    }

    .menu-links.open {
        display:flex;
        flex-direction: column;
    }

    @media (min-width: 768px) {
        .page-button {
            display: none
        }

        .menu-links,
        .menu-links.open {
            display:flex;
            flex-direction: row;
            align-items: center;
        }
    }
</style>