import type { PageLoad } from './$types'
import { filterByCategory, getAlbumSummaries } from '$lib/api'

export const load: PageLoad = async ({ params, fetch }) => {
    const summaries = await getAlbumSummaries(fetch)
    const filteredSummaries = filterByCategory(summaries, params.category)
    return { category: params.category, 
             albumSummaries: filteredSummaries }
}