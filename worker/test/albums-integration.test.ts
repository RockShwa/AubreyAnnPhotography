import { exports } from 'cloudflare:workers';
import { describe, expect, it } from 'vitest';

describe("GET api/albums", async () => {
    it('returns the list of album summaries', async () => {
        const response = await exports.default.fetch(
            // we have a handler in route.ts that converts this to 'albums', which in index.ts tells the worker to call the getAlbums() function
            'http://example.com/api/albums'
        )

        expect(response.status).toBe(200)

        expect(await response.json()).toEqual([
            {
				id: 'summer-wedding',
				title: 'Summer Wedding',
				coverPhoto: {
							id: 'ceremony-02',
							key: 'summer-wedding/ceremony-02.jpg',
							altText: 'Bride and groom exchanging rings at the altar',
							width: 6000,
							height: 4000
						}
			},
			{
				id: 'downtown-food',
				title: 'Downtown Food',
				coverPhoto: {
							id: 'lunch-01',
							key: 'downtown-food/lunch-01.jpg',
							altText: 'yummy soup',
							width: 6000,
							height: 4000
						}
			}
        ])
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
        const response = await exports.default.fetch(
            'http://example.com/api/albums/summer-wedding'
        )

        expect(response.status).toBe(200)
        expect(await response.json()).toEqual(
            {
                id: 'summer-wedding',
                title: 'Summer Wedding',
                description: 'wedding in the summertime',
                photos: [{
							id: 'ceremony-01',
							key: 'summer-wedding/ceremony-01.jpg',
							altText: 'Bride and groom exchanging rings at the altar',
							width: 6000,
							height: 4000,
						},
						{
							id: 'ceremony-02',
							key: 'summer-wedding/ceremony-02.jpg',
							altText: 'Bride and groom exchanging rings at the altar',
							width: 6000,
							height: 4000
						}
					],
                coverPhotoId: 'ceremony-02'
            })
    }) 
})