import { describe, expect, it } from 'vitest';
import { LocalAlbumRepository } from '../src/local-album-repository';
import { Photo } from '../src/types';

describe('localAlbumRepository', () => {
    it('returns all albums', async () => {
        const repository = new LocalAlbumRepository()

        const albums = await repository.getAll()

        expect(albums).toEqual([
			{
				id: 'summer-wedding',
				title: 'Summer Wedding'
			},
			{
				id: 'downtown-food',
				title: 'Downtown Food'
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
							alt_text: 'Bride and groom exchanging rings at the altar',
							width: 6000,
							height: 4000
						},
						{
							id: 'ceremony-02',
							key: 'summer-wedding/ceremony-02.jpg',
							alt_text: 'Bride and groom exchanging rings at the altar',
							width: 6000,
							height: 4000
						}
					]
			}
		);
    })

	it('returns an does-not-exist if id DNE', async () => {
        const repository = new LocalAlbumRepository()

        const album = await repository.getById('does-not-exist')

        expect(album).toEqual(
			null
		);
    })
})