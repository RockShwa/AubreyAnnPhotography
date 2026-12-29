import { exports, env } from 'cloudflare:workers';
import { describe, expect, it } from 'vitest';
import { makeTestAlbum } from './r2-album-repository.test';
import { Album, AlbumSummary, Photo } from '../src/types';

describe("albums API", async () => {
    it('returns the list of album summaries', async () => {
        const summerWedding = makeTestAlbum('summer-wedding')
        const downtownFood = makeTestAlbum('downtown-food')

        await env.PHOTO_BUCKET.put('summer-wedding/album.json', JSON.stringify(summerWedding))
        await env.PHOTO_BUCKET.put('downtown-food/album.json', JSON.stringify(downtownFood))

        const response = await exports.default.fetch(
            // we have a handler in route.ts that converts this to 'albums', which in index.ts tells the worker to call the getAlbumSummaries() function
            'http://example.com/api/albums'
        )

        const summaries = await response.json<AlbumSummary[]>()
        const ids = summaries.map((summary) => summary.id)

        expect(response.status).toBe(200)
        expect(ids).toEqual(expect.arrayContaining(['summer-wedding', 'downtown-food']))
    })   
    
    it('returns 404 when a requested album does not exist', async () => {
        const response = await exports.default.fetch(
            'http://example.com/api/albums/does-not-exist'
        )

        expect(response.status).toBe(404)
    })  

    it('returns 404 when POST requests summer-wedding', async () => {
        const response = await exports.default.fetch(
            'http://example.com/api/albums/summer-wedding', {method: 'POST'}
        )

        expect(response.status).toBe(404)
    })  
    
    it('returns album JSON when individual album is requested', async () => {
        const moosePics = makeTestAlbum('moose-pics')

        await env.PHOTO_BUCKET.put('moose-pics/album.json', JSON.stringify(moosePics))

        const response = await exports.default.fetch(
            'http://example.com/api/albums/moose-pics'
        )
        
        const album = await response.json<Album>()

        expect(response.status).toBe(200)
        expect(album.id).toEqual('moose-pics')
    }) 

    it('returns featured photos when requested', async () => {
        const lingKitchen: Album = {
            id: 'ling-kitchen',
            title: 'Ling Kitchen',
            description: '',
            photos: [{
                id: 'food-02',
                key: 'ling-kitchen/food-02.jpg',
                altText: '',
                width: 6000,
                height: 4000,
                featured: true
            },
            {
                id: 'food-01',
                key: 'ling-kitchen/food-01.jpg',
                altText: '',
                width: 6000,
                height: 4000,
            }],
            coverPhotoId: 'food-02',
            category: 'couples',
        }

        await env.PHOTO_BUCKET.put('ling-kitchen/album.json', JSON.stringify(lingKitchen))

        const response = await exports.default.fetch(
            'http://example.com/api/featured'
        )
        
        const photos = await response.json<Photo[]>()
        const photoIds = photos.map((photo) => photo.id)

        expect(response.status).toBe(200)
        expect(photoIds).toContain('food-02')
        expect(photoIds).not.toContain('food-01')
    })
})