<script lang="ts">
    import { page } from "$app/state";
	import { resolve } from "$app/paths";
</script>

<div class='error'>
    <p class='header-text'>{page.status}</p>
    <p class='header-text'>{page.error?.message}</p>

    <a class='page-button' href={resolve('/')}>
        Return Home
    </a>
</div>

<style>
    .header-text {
        font-family: 'Homemade Apple', serif;
        font-weight: 600;
        font-style: normal;
        font-size: x-large;
        color: var(--text-color-brown);
        text-align: center;
        padding-top: 30px;
    }

    .page-button {
        font-family:'Lucida Sans', 'Lucida Sans Regular', 'Lucida Grande', 'Lucida Sans Unicode', Geneva, Verdana, sans-serif;
        font-weight: 400;
        font-style: normal;
        font-size: medium;
        color: var(--background-cream);
        background-color: var(--text-color-brown);
        padding: 16px;
        border-radius: 999px;
        margin: 30px;
    }

    .error {
        display: flex;
        flex-direction: column;
        align-items: center;
    }
</style>