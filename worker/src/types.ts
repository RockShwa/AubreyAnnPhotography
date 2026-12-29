export type Album = {
    id: string,
    title: string,
    description: string,
    photos: Photo[],
    coverPhotoId: string,
    category: Category
}

export type Photo = {
    id: string,
    key: string, // lookup key, either a filename or R2 key
    altText: string,
    width: number,
    height: number,
    featured?: boolean
}

export type AlbumSummary = {
    id: string,
    title: string,
    coverPhoto: Photo,
    category: Category
}

export type SimplePhoto = {
    body: ReadableStream,
    contentType: string
}

// When adding a new category, change here AND in the frontend types
export const categories = ['couples', 'restaurant-media', 'portraits', 'maternity', 'events']
export type Category = (typeof categories)[number]
