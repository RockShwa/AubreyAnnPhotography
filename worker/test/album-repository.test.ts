import { describe, expect, it } from 'vitest';
import { localAlbumRepository } from '../src/in-memory-album-repository';

describe('inMemoryAlbumRepository', () => {
    it('returns all albums', async () => {
        const repository = new localAlbumRepository()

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
})