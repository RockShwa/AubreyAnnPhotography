import { describe, expect, it } from 'vitest';
import { getAlbumSummaries } from '../src/albums';
import { LocalAlbumRepository } from '../src/local-album-repository';

// Can the worker return a list of albums (specifically the hardcoded ones in the 'local' repository)
describe('getAlbums', () => {
    it('returns a list of album summaries', async () => {
        expect(await getAlbumSummaries(new LocalAlbumRepository())).toEqual([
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
})