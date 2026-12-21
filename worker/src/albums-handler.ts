import { AlbumRepository } from "./album-repository";
import { getAlbumSummaries } from "./albums";

export async function albumsHandler(repository: AlbumRepository): Promise<Response> {
    const albums = await getAlbumSummaries(repository)
    return Response.json(albums)
}    