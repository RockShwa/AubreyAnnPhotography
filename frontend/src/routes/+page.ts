import type {PageLoad} from './$types'
import { getAlbumSummaries, getFeaturedPhotos } from '$lib/api'

// load constant that fetches the album summaries for the home page
// this is the page's data, and all of it has to be contained in this load constant
export const load: PageLoad = async ({ fetch }) => {
    const [ summaries, photos ] = await Promise.all([getAlbumSummaries(fetch), getFeaturedPhotos(fetch)])
    return { albumSummaries: summaries, featuredPhotos: photos}
}