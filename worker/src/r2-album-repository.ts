import { AlbumRepository } from "./album-repository";
import { makeSummaries } from "./albums";
import { AlbumSummary, Album, categories, Photo } from "./types";

export class R2AlbumRepository implements AlbumRepository {
    private bucket: R2Bucket

    constructor(r2b: R2Bucket) {
        this.bucket = r2b
    }

    private async getAllAlbums(): Promise<Album[]> {
        const albums: Album[] = []
        // the delimeter means it will only grab each entry by the first slash, so summer-wedding/, not all the photos after
        const bucketListResult = await this.bucket.list({delimiter: "/"})
        
        for (const prefix of bucketListResult.delimitedPrefixes) { // delimitedPrefixes is that list of strings we want with album names
            const id = prefix.replace("/", "")
            const album = await this.getById(id)
            if (!album) {
                continue
            }
            albums.push(album)
        }

        return albums
    }

    async getAll(): Promise<AlbumSummary[]> {
        return await makeSummaries(await this.getAllAlbums())
    }

    async getById(id: string): Promise<Album | null> {
        const key = `${id}/album.json`
        const r2ObjectAlbum = await this.bucket.get(key) // it's an r2 Object coming out of the get, we have to .json and trust it's an Album

        if (!r2ObjectAlbum) {
            return null
        }

        const album = await r2ObjectAlbum.json<Album>()

        if (!(categories.includes(album.category))) {
            throw new Error(`The category ${album.category} is not a valid category`)
        }

        return album
    }

    async getFeaturedPhotos(): Promise<Photo[]> {
        let photos: Photo[] = []

		for (const album of await this.getAllAlbums()) {
			for (const photo of album.photos) {
				if (photo.featured) {
					photos.push(photo)
				}
			}
		}

		return photos
    }
}