import { getAlbum } from '$lib/api'
import { error } from '@sveltejs/kit'
import type { PageLoad } from './$types'

// load constant that fetches the album summaries for the home page
// this is the page's data, and all of it has to be contained in this load constant
export const load: PageLoad = async ({ params, fetch }) => {
    const album = await getAlbum(params.id, fetch)
    if (!album) {
        return error(404, 'Not Found')
    }
    return { album: album }
}