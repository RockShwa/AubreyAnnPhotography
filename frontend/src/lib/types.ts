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

export const categories = ['couples', 'restaurant-media', 'portraits', 'maternity', 'events']
export type Category = (typeof categories)[number]

// Using a record means the complier will complain if you add a category without its label
export const categoryLabels: Record<Category, string> = { 'couples': 'Couples', 'restaurant-media': 'Restaurant Media',
    'portraits': 'Portraits', 'maternity': 'Maternity', 'events': 'Events' }