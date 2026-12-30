<script lang="ts">
	import AlbumGrid from '$lib/components/AlbumGrid.svelte';
	// import SiteHeader from '$lib/components/SiteHeader.svelte';
	import Slideshow from '$lib/components/Slideshow.svelte';
	import aboutPhoto from '$lib/assets/about-me-collage.png'
	import { resolve } from "$app/paths";
	// import SiteFooter from '$lib/components/SiteFooter.svelte';

    let { data } = $props()
</script>

<svelte:head>
    <title> Aubrey Ann Photography | Central Texas Photographer </title>
    <meta name="description" content='Couples, Portraits, and Food Photographer based in Austin & College Station, TX'/>
</svelte:head>

<!-- create a new card for each summary, the thing in parentheses is the unique id for each item, needed -->

<Slideshow photos={data.featuredPhotos} />

<div class="aboutMe">
	<h2 class='header-text'> About Me </h2> 
	<!-- Take some nice photos of me -->
	<div class='aboutMeContent'>
		<img src={aboutPhoto} alt='about me'>

		<div class='aboutMeText'> 
			<h2 class='header-text'> Hi, I'm Aubrey! </h2>
			<p class='paragraphText'> I'm an 18 year-old photographer who's picked up way too many hobbies over the years and passionately invested  
				in real human stories. I grew up emerssed in the messy, beautiful and genuine people of Austin, TX and photography
				connected me to these stories and people I loved. I carry this vision with me in every shoot: to capture 
				the real, vibrant you the world wouldn't be the same without.
			</p>
			<a class="page-button" href={resolve('/about')}>More About Me</a>
		</div>
	</div>
</div>

<!-- TODO: get featured albums - need to add featured to album type and implement that -->
<div>
	<h2 class='header-text'> Featured Albums </h2> 

	<AlbumGrid albumSummaries={data.albumSummaries} emptyMessage='Album List is Empty!' />
</div>

<style>

.aboutMe {
	background-image: 
		linear-gradient(rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.8)),
		url('$lib/assets/AboutMeBackground.jpg');
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;
	padding-bottom: 30px;
}

.header-text {
	font-family: 'Homemade Apple', serif;
	font-weight: 600;
	font-style: normal;
	font-size: x-large;
	color: var(--text-color-brown);
	text-align: center;
	padding: 30px
}

.aboutMe img {
	width: 100%;
}

.aboutMeContent {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 12rem;
	max-width: 1204px;
	margin: 0 auto;
}

.paragraphText {
	text-align: center;
	font-family:'Lucida Sans', 'Lucida Sans Regular', 'Lucida Grande', 'Lucida Sans Unicode', Geneva, Verdana, sans-serif;
	font-weight: 400;
	font-style: normal;
	font-size: medium;
	color: var(--text-color-brown)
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
	margin-top: 30px;
}

.aboutMeText {
	display: flex;
	flex-direction: column;
	align-items: center;
}

/* Applies on wide screens */
@media (min-width: 768px) {
	.aboutMeContent {
		flex-direction: row;
	}

	.aboutMeContent > * {
		flex: 1;
		min-width: 0;
	}
}

</style>