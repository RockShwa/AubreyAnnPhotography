import { env } from 'cloudflare:workers';
import { describe, it, expect } from 'vitest';
import { Album } from '../src/types';
import { AlbumRepository } from '../src/album-repository';
import { R2AlbumRepository } from '../src/r2-album-repository';

export function makeTestAlbum(id: string): Album {
    return {
        id,
        title: "",
        description: "",
        photos: [{
            id: 'test-01',
            key: `${id}/test-01.jpg`,
            altText: 'test',
            width: 6000,
            height: 4000
        }],
        coverPhotoId: "test-01",
        category: 'couples'
    }
}


describe("r2 API", async () => {
    it("returns an album by id from an r2 bucket", async () => {
        const testAlbum: Album = makeTestAlbum("r2-test-album")
        // id/album.json is always the key structure we'll use, and JSON.stringify just makes the album a string to pass the metadata to the r2 bucket
        await env.PHOTO_BUCKET.put('r2-test-album/album.json', JSON.stringify(testAlbum))

        const repo: AlbumRepository = new R2AlbumRepository(env.PHOTO_BUCKET)

        // getById turns the id into the key, then returns the album
        expect(await repo.getById('r2-test-album')).toEqual({
            id: 'r2-test-album',
            title: '',
            description: '',
            photos: [{
                        id: 'test-01',
                        key: 'r2-test-album/test-01.jpg',
                        altText: 'test',
                        width: 6000,
                        height: 4000
                    }
                ],
            coverPhotoId: 'test-01',
            category: 'couples'
        })
    })

    it("returns null when an album that does not exist is attempted to be accessed by id", async () => {
        const repo: AlbumRepository = new R2AlbumRepository(env.PHOTO_BUCKET)

        // getById turns the id into the key, then returns the album
        expect(await repo.getById('r2-test-ALBUM')).toEqual(null)
    })

    it("throws an error when the album's category does not match one of the acceptable categories", async () => {
        const testAlbum = {
            id: 'r2-test-album-CATEGORY',
            title: '',
            description: '',
            photos: [{
                        id: 'test-01',
                        key: 'r2-test-album-CATEGORY/test-01.jpg',
                        altText: 'test',
                        width: 6000,
                        height: 4000
                    }
                ],
            coverPhotoId: 'test-01',
            category: 'moose'
        }
        await env.PHOTO_BUCKET.put('r2-test-album-CATEGORY/album.json', JSON.stringify(testAlbum))

        const repo: AlbumRepository = new R2AlbumRepository(env.PHOTO_BUCKET)

        // getById turns the id into the key, then returns the album
        await expect(repo.getById('r2-test-album-CATEGORY')).rejects.toThrow()

        await env.PHOTO_BUCKET.delete('r2-test-album-CATEGORY/album.json')
    })

    it("returns album summaries when getAll() called on r2 repository", async () => {
        const testAlbumA: Album = makeTestAlbum('r2-test-album-a')
        const testAlbumB: Album = makeTestAlbum('r2-test-album-b')

        // id/album.json is always the key structure we'll use, and JSON.stringify just makes the album a string to pass the metadata to the r2 bucket
        await env.PHOTO_BUCKET.put('r2-test-album-a/album.json', JSON.stringify(testAlbumA))
        await env.PHOTO_BUCKET.put('r2-test-album-b/album.json', JSON.stringify(testAlbumB))

        const repo: AlbumRepository = new R2AlbumRepository(env.PHOTO_BUCKET)

        expect(await repo.getAll()).toEqual(expect.arrayContaining([
            {
                id: 'r2-test-album-a', 
                title: '', 
                coverPhoto: {
                    id: 'test-01',
                    key: 'r2-test-album-a/test-01.jpg',
                    altText: 'test',
                    width: 6000,
                    height: 4000
                },
                category: 'couples'
            }, 
            {
                id: 'r2-test-album-b', 
                title: '', 
                coverPhoto: {
                    id: 'test-01',
                    key: 'r2-test-album-b/test-01.jpg',
                    altText: 'test',
                    width: 6000,
                    height: 4000
                },
                category: 'couples'
            }
        ]))
    })

    it("returns album summaries when getAll() called AND skips albums with no metadata", async () => {
        const testAlbumC: Album = makeTestAlbum('r2-test-album-c')

        // id/album.json is always the key structure we'll use, and JSON.stringify just makes the album a string to pass the metadata to the r2 bucket
        await env.PHOTO_BUCKET.put('r2-test-album-c/album.json', JSON.stringify(testAlbumC))
        await env.PHOTO_BUCKET.put('r2-test-album-no-metadata/photo.jpg', 'fake image data')

        const repo: AlbumRepository = new R2AlbumRepository(env.PHOTO_BUCKET)

        const summaries = await repo.getAll()

        // getAll(), when it calls getById(), adds album.json to the id and searches for that data. Since the second test album
        // doesn't have that, it gets skipped
        expect(summaries).toEqual(expect.arrayContaining([
            {
                id: 'r2-test-album-c', 
                title: '', 
                coverPhoto: {
                    id: 'test-01',
                    key: 'r2-test-album-c/test-01.jpg',
                    altText: 'test',
                    width: 6000,
                    height: 4000
                },
                category: 'couples'
            }
        ]))
        // map essentially creates a new array of the same length with the new command (summary.id) to use instead
        expect(summaries.map((summary) => summary.id)).not.toContain('r2-test-album-no-metadata')
    })
})
