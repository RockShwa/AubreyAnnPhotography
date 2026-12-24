export type Album = {
    id: string,
    title: string,
    description: string,
    photos: Photo[],
    coverPhotoId: string
}

export type Photo = {
    id: string,
    key: string, // lookup key, either a filename or R2 key
    altText: string,
    width: number,
    height: number
}

export type AlbumSummary = {
    id: string,
    title: string,
    coverPhoto: Photo
}

export type SimplePhoto = {
    body: ReadableStream,
    contentType: string
}