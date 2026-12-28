import { describe, expect, it } from 'vitest';
import { AlbumRepository } from '../src/album-repository';
import { albumHandler } from '../src/album-handler';

describe('albumHandler', () => {
    it('returns an album when id exists', async () => {
        const fakeRepository: AlbumRepository = {
            async getAll() {
                return[];
            },

            async getById(id: string) {
                return {
                    id, // returns given id
                    title: 'Fake Album',
                    description: 'fake',
                    photos: [],
                    coverPhotoId: 'fake-01',
                    category: 'couples'
                }
            }

        }
        
        const response = await albumHandler(fakeRepository, 'fake-album');

        expect(response.status).toBe(200)
        expect(await response.json()).toEqual(
            {
                id: 'fake-album',
                title: 'Fake Album',
                description: 'fake',
                photos: [],
                coverPhotoId: 'fake-01',
                category: 'couples'
            })
    })

    it('returns 404 when id does not exist', async () => {
        const fakeRepository: AlbumRepository = {
            async getAll() {
                return[];
            },

            async getById() {
                return null
            }
        }
        
        const response = await albumHandler(fakeRepository, 'fake-album');

        expect(response.status).toBe(404)
    })
})