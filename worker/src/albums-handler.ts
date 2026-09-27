import { AlbumRepository } from "./album-repository";
import { getAlbums } from "./albums";

export async function albumsHandler(repository: AlbumRepository): Promise<Response> {
    const albums = await getAlbums(repository)
    return Response.json(albums)
}    