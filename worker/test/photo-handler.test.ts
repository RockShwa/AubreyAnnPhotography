import { describe, expect, it } from 'vitest';
import { PhotoRepository } from '../src/photo-repository';
import { photoHandler } from '../src/photo-handler';

describe("photoHandler", () => {
    it('returns a photo when id and filename exists', async () => {
        const fakeRepository: PhotoRepository = {
            async getPhoto(id: string, name: string) {
                return {
                    body: new Response('fake image data').body!, // exclamation mark assures ts it won't be null
                    contentType: "image/jpeg"
                }
            }

        }
        
        const response = await photoHandler(fakeRepository, 'fake-id', 'fake-filename');

        expect(response.status).toBe(200)
        expect(await response.text()).toEqual('fake image data')
        expect(response.headers.get('Content-Type')).toEqual('image/jpeg')
    })

    it('returns 404 when photo does not exist', async () => {
        const fakeRepository: PhotoRepository = {
            async getPhoto(id: string, name: string) {
                return null
            }
        }
        
        const response = await photoHandler(fakeRepository, 'fake-id', 'fake-filename');

        expect(response.status).toBe(404)
    })

    it('passes the correct ids to the repository', async () => {
        let recievedId: string | undefined
        let recievedFilename: string | undefined
        
        const fakeRepository: PhotoRepository = {
            async getPhoto(id: string, name: string) {
                recievedId = id
                recievedFilename = name
                return null
            }

        }
        
        await photoHandler(fakeRepository, 'fake-id', 'fake-filename');

        expect(recievedId).toEqual('fake-id')
        expect(recievedFilename).toEqual('fake-filename')
    })
})