import { AlbumRepository } from "./album-repository";
import { Album } from "./types";

// the interface AlbumRepository lets me pass in a mocked repo of photos or the real R2
export async function getAlbums(repository: AlbumRepository): Promise<Album[]> {
    return await repository.getAll()
}