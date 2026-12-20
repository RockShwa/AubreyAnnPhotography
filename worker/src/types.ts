export type Album = {
    id: string,
    title: string,
    description: string,
    photos: Photo[]
}

export type Photo = {
    id: string,
    key: string, // lookup key, either a filename or R2 key
    alt_text: string,
    width: number,
    height: number
}