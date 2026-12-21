import { describe, expect, it } from 'vitest';
import { albumsHandler } from '../src/albums-handler';
import { LocalAlbumRepository } from '../src/local-album-repository';
import { AlbumRepository } from '../src/album-repository';
import { AlbumSummary } from '../src/types';


describe('albumshandler', () => {
    it('returns a list of album summaries as JSON', async () => {
        const response = await albumsHandler(new LocalAlbumRepository);

        expect(response.status).toBe(200)
        expect(await response.json()).toEqual([{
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
			}])
    })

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
                        }
                    }
                ]
            },
            async getById() {
                return null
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
                }
            }])
        })
})