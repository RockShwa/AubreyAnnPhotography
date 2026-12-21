import { AlbumRepository } from "./album-repository";
import { AlbumSummary } from "./types"

// the interface AlbumRepository lets me pass in a mocked repo of photos or the real R2
export async function getAlbumSummaries(repository: AlbumRepository): Promise<AlbumSummary[]> {
    return await repository.getAll()
}