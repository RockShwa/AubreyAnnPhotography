import { env } from 'cloudflare:workers';
import { describe, it, expect } from 'vitest';
import { R2PhotoRepository } from '../src/r2-photo-repository';

describe("r2 photo repository tests", () => {
    it("returns a photo file from the bucket with the correct data", async () => {
        await env.PHOTO_BUCKET.put('r2-photo-test-album/photo-01.jpg', 'fake image data', {
            httpMetadata: {
                contentType: 'image/jpeg'
            }
        })

        const repo = new R2PhotoRepository(env.PHOTO_BUCKET)
        const photo = await repo.getPhoto('r2-photo-test-album', 'photo-01.jpg')

        if (photo) {
            expect(await new Response(photo.body).text()).toEqual('fake image data')
            expect(photo.contentType).toEqual('image/jpeg')
        }
    })

    it("returns null if photo does not exist", async () => {
        const repo = new R2PhotoRepository(env.PHOTO_BUCKET)
        const photo = await repo.getPhoto('r2-photo-test-album-FAIL', 'photo-01.jpg')

        expect(photo).toBeNull()
    })
})