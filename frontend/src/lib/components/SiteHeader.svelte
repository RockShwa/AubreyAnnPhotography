<script lang="ts">
    import { resolve } from "$app/paths";
	import { categories, categoryLabels } from "$lib/types";
</script>

<header>
    <a href={resolve('/')}>Aubrey Ann Photography</a>

    <nav>
        {#each categories as category (category)}
            <a href={resolve('/[category=category]', {category})}>{categoryLabels[category]}</a>
        {/each}

        <a href={resolve('/about')}>About</a>

        <a href={resolve('/pricing')}>Pricing</a>
    </nav>
</header>