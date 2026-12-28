import { AlbumRepository } from "./album-repository";
import { Album, AlbumSummary } from "./types"

// the interface AlbumRepository lets me pass in a mocked repo of photos or the real R2
export async function getAlbumSummaries(repository: AlbumRepository): Promise<AlbumSummary[]> {
    return await repository.getAll()
}

export async function makeSummaries(albums: Album[]): Promise<AlbumSummary[]> {
    const summaries: AlbumSummary[] = albums.map((album) => {
        const cPhoto = album.photos.find((photo) => photo.id === album.coverPhotoId)

        if (!cPhoto) {
            throw new Error(`The cover photo id ${album.coverPhotoId} does not exist as a photo in the album`)
        }

        return {id: album.id, title: album.title, coverPhoto: cPhoto, category: album.category}
    })

    return summaries
}