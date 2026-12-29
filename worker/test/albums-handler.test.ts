import { describe, expect, it } from 'vitest';
import { albumsHandler } from '../src/albums-handler';
import { LocalAlbumRepository } from '../src/local-album-repository';
import { AlbumRepository } from '../src/album-repository';
import { Photo } from '../src/types';


describe('albumshandler', () => {

    it('returns a FAKE list of album summaries as JSON', async () => {
        const fakeRepository: AlbumRepository = {
            async getAll() {
                return [
                    {
                        id: 'test-album',
                        title: 'Test Album',
                        coverPhoto: {
                            id: 'test-01',
							key: 'test-album/test-01.jpg',
							altText: 'testing',
							width: 6000,
							height: 4000
                        },
                        category: 'couples'
                    }
                ]
            },
            async getById() {
                return null
            },
            async getFeaturedPhotos(): Promise<Photo[]> {
                    return []
            }
        }

        const response = await albumsHandler(fakeRepository);

        expect(response.status).toBe(200)
        expect(await response.json()).toEqual(
            [{
                id: 'test-album',
                title: 'Test Album',
                coverPhoto: {
                    id: 'test-01',
                    key: 'test-album/test-01.jpg',
                    altText: 'testing',
                    width: 6000,
                    height: 4000
                },
                category: 'couples'
            }])
        })
})