import { describe, expect, it } from 'vitest';
import { AlbumRepository } from '../src/album-repository';
import { Photo } from '../src/types';
import { featuredHandler } from '../src/featured-handler'; 

describe('featuredHandler', () => {
    it('returns featured photos', async () => {
        const fakeRepository: AlbumRepository = {
            async getAll() {
                return[];
            },

            async getById(id: string) {
                return null
            },

            async getFeaturedPhotos(): Promise<Photo[]> {
                    return [{
                        id: 'test-01',
                        key: 'test-album/test-01.jpg',
                        altText: '',
                        width: 4000,
                        height: 6000,
                        featured: true
                    }
                ]
            }
        }
        
        const response = await featuredHandler(fakeRepository);

        expect(response.status).toBe(200)
        expect(await response.json()).toEqual(
            [{
                id: 'test-01',
                key: 'test-album/test-01.jpg',
                altText: '',
                width: 4000,
                height: 6000,
                featured: true
            }])
    })

    it('returns empty array when no featured photos', async () => {
        const fakeRepository: AlbumRepository = {
            async getAll() {
                return[];
            },

            async getById() {
                return null
            },

            async getFeaturedPhotos(): Promise<Photo[]> {
                return []
            }
        }
        
        const response = await featuredHandler(fakeRepository);

        expect(response.status).toBe(200)
        expect(await response.json()).toEqual([])
    })
})