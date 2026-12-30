import { API_URL } from "./config";
import { type AlbumSummary, type Album, type Photo, categories, categoryLabels } from "./types";

// fetchFn is just an optional argument to pass for testing when I want to pass fake fetch
export async function getAlbumSummaries(fetchFn: (url: string) => Promise<Response> = fetch): Promise<AlbumSummary[]> {
    const response = await fetchFn(`${API_URL}/api/albums`)
    if (response.ok) {
        return response.json()
    } else {
        throw new Error(`The url does not exist, response status ${response.status}`)
    }
}

export async function getAlbum(id: string, fetchFn: (url: string) => Promise<Response> = fetch): Promise<Album | null> {
    const response = await fetchFn(`${API_URL}/api/albums/${id}`) // get album response
    if (response.ok) {
        return response.json()
    } else if (response.status === 404) {
        return null
    } else {
        throw new Error(`The url does not exist, response status ${response.status}`)
    }
}

export function photoURL(key: string): string {
    return `${API_URL}/api/photos/${key}`
}

export function filterByCategory(summaries: AlbumSummary[], category: string): AlbumSummary[] {
    const filteredSummaries = summaries.filter((summary) => summary.category === category)
    return filteredSummaries
}

export async function getFeaturedPhotos(fetchFn: (url: string) => Promise<Response> = fetch): Promise<Photo[]> {
    const response = await fetchFn(`${API_URL}/api/featured`)
    if (response.ok) {
        return response.json()
    } else if (response.status === 404) {
        return []
    } else {
        throw new Error(`The url does not exist, response status ${response.status}`)
    }
}

export function createPageTitle(name: string): string {
    if (categories.includes(name)) {
        return `${categoryLabels[name]} | Aubrey Ann Photography` 
    }
    return `${name} | Aubrey Ann Photography` 
}