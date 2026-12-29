import { describe, expect, it } from 'vitest';
import { LocalAlbumRepository } from '../src/local-album-repository';
import { Photo } from '../src/types';

describe('localAlbumRepository', () => {
    it('returns all album summaries', async () => {
        const repository = new LocalAlbumRepository()

        const albumSummaries = await repository.getAll()

        expect(albumSummaries).toEqual([
			{
				id: 'summer-wedding',
				title: 'Summer Wedding',
				coverPhoto: {
					id: 'ceremony-02',
					key: 'summer-wedding/ceremony-02.jpg',
					altText: 'Bride and groom exchanging rings at the altar',
					width: 6000,
					height: 4000,
					featured: true
				},
				category: 'couples',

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
				},
				category: 'restaurant-media'
			}
		]);
    })

	it('returns an album by id', async () => {
        const repository = new LocalAlbumRepository()

        const album = await repository.getById('summer-wedding')

        expect(album).toEqual(
			{
				id: 'summer-wedding',
				title: 'Summer Wedding',
				description: 'wedding in the summertime',
				photos: [{
							id: 'ceremony-01',
							key: 'summer-wedding/ceremony-01.jpg',
							altText: 'Bride and groom exchanging rings at the altar',
							width: 6000,
							height: 4000
						},
						{
							id: 'ceremony-02',
							key: 'summer-wedding/ceremony-02.jpg',
							altText: 'Bride and groom exchanging rings at the altar',
							width: 6000,
							height: 4000,
							featured: true
						}
					],
				coverPhotoId: 'ceremony-02',
				category: 'couples',
			}
		);
    })

	it('returns does-not-exist if id DNE', async () => {
        const repository = new LocalAlbumRepository()

        const album = await repository.getById('does-not-exist')

        expect(album).toEqual(
			null
		);
    })
})