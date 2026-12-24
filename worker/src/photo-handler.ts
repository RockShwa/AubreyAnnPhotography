import { PhotoRepository } from "./photo-repository";

export async function photoHandler(repository: PhotoRepository, albumId: string, filename: string): Promise<Response> {
    // this function's job is to take a Javascript value (an object) and transform it into an HTTP response that the browser can display as a photo
    const photo = await repository.getPhoto(albumId, filename)

    if (!photo) {
        return new Response('Not Found', {status: 404})
    }

    // have to return a diff type of response to convert the bytes into something we can use
    return new Response(photo.body, {
        headers: {'Content-Type': photo.contentType}
    })
}