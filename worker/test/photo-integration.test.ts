import { exports, env } from 'cloudflare:workers';
import { describe, expect, it } from 'vitest';
import { makeTestAlbum } from './r2-album-repository.test';
import { Album, AlbumSummary } from '../src/types';

describe("photos API", async () => {
    it('returns a photo response when requested', async () => {

        await env.PHOTO_BUCKET.put('photo-api-test-album/test-01.jpg', 'some data',
            {httpMetadata: {contentType: "image/jpeg"}}
        )

        const response = await exports.default.fetch(
            // we have a handler in route.ts that converts this to 'albums', which in index.ts tells the worker to call the getAlbumSummaries() function
            'http://example.com/api/photos/photo-api-test-album/test-01.jpg'
        )

        expect(response.status).toBe(200)
        // later the 'some data' will actually be real photo data, but we'll be using smth else. This is just for testing.
        expect(await response.text()).toEqual('some data')
        expect(response.headers.get('Content-Type')).toEqual('image/jpeg')
    }) 

    it('returns 404 when a photo is requested that doesnt exist', async () => {

        const response = await exports.default.fetch(
            // we have a handler in route.ts that converts this to 'albums', which in index.ts tells the worker to call the getAlbumSummaries() function
            'http://example.com/api/photos/photo-api-test-album/test-02.jpg'
        )

        expect(response.status).toBe(404)
    })
})