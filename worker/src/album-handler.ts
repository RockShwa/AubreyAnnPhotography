import { AlbumRepository } from "./album-repository";

export async function albumHandler(repository: AlbumRepository, id: string): Promise<Response> {
    const album = await repository.getById(id)

    if (!album) {
        return new Response('Not Found', {status: 404})
    }

    return Response.json(album)
}
