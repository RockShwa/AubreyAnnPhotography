import { PhotoRepository } from "./photo-repository";
import { SimplePhoto } from "./types";

export class R2PhotoRepository implements PhotoRepository {
    private bucket: R2Bucket

    constructor(r2b: R2Bucket) {
        this.bucket = r2b
    }

    async getPhoto(albumId: string, filename: string): Promise<SimplePhoto | null> {
        const key = `${albumId}/${filename}`
        const r2ObjectPhoto = await this.bucket.get(key)

        if (!r2ObjectPhoto) {
            return null
        }

        return {
            body: r2ObjectPhoto.body,
            contentType: r2ObjectPhoto.httpMetadata?.contentType ?? 'application/octet-stream' // just states it's an unknown type and the browser should show it anyway
        }
    }
}