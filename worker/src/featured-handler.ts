import { AlbumRepository } from "./album-repository";

export async function featuredHandler(repository: AlbumRepository): Promise<Response> {
    const photos = await repository.getFeaturedPhotos()

    if (photos.length === 0) {
        return new Response('[]')
    }

    return Response.json(photos)
}