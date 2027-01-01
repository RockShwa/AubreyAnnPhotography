import type { Album, Category, Photo } from "../../../worker/src/types";
import { webFilename } from "./slugify";
import { resizedDimensions } from "./dimension";
import { MAX_LONG_EDGE } from "./config";

// photos right now are just filename, width and height (I add id, key and altText)
export function buildDraftAlbum(albumId: string, photos: {filename: string, height: number, width: number}[]): Album {
    // sort photos by filename, then create a new array of photos where altText is empty, then set coverPhotoId to the first, everything else is empty
    let finalPhotos: Photo[] = []

    // sort photos, toSorted creates a new array, numeric makes sure numbers are sorted correctly (10 is greater than 02)
    const sortedPhotos = photos.toSorted((a, b) => a.filename.localeCompare(b.filename, undefined, {numeric: true}))

    // new array
    for (const photo of sortedPhotos) {
        const cleanFilename = webFilename(photo.filename)

        const id = cleanFilename.substring(0, cleanFilename.indexOf('.'))

        const dimensions = resizedDimensions(photo.width, photo.height, MAX_LONG_EDGE)

        finalPhotos.push({
            id: id,
            key: `${albumId}/${cleanFilename}`,
            altText: '',
            width: dimensions.width,
            height: dimensions.height,
        })
    }

    return {
        id: albumId,
        title: '',
        description: '',
        photos: finalPhotos,
        coverPhotoId: finalPhotos[0]?.id ?? '', // if finalPhotos is undefined, cpId will turn into an empty string
        category: '' as Category
    }
}