import { categories, type Album } from "../../../worker/src/types";

export function validateAlbum(album: Album): string[] {
    const problems: string[] = []

    // if undefined or any version of an empty string, it adds a problem
    if (!album.title?.trim()) {
        problems.push('Album must have a title')
    }

    if (!categories.includes(album.category)) {
        const problem = `Album must have a category of one of the following: ${categories.join(", ")}`

        problems.push(problem)
    }

    if (!album.photos || album.photos.length === 0) {
        problems.push('An album must have at least one photo')
    } else {
        for (const photo of album.photos) {
            if (!photo.altText?.trim()) {
                problems.push(`Photo ${photo.id} must have alt text`)
            }
        }

        const photoIds = album.photos.map((photo) => photo.id)

        if (!photoIds.includes(album.coverPhotoId)) {
            problems.push('coverPhotoId does not match any photos in the album')
        }

        const seen = new Set<string>()
        const duplicates = new Set<string>()

        for (const photo of album.photos) {
            // only is true once seen gets to the id again (in the case of a duplicate)
            if (seen.has(photo.id)) {
                duplicates.add(photo.id)
            }
            seen.add(photo.id)
        }

        for (const id of duplicates) {
            problems.push(`Duplicate id: ${id}`)
        }
    }

    return problems
}