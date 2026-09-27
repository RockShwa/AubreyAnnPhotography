import { describe, expect, it } from 'vitest';
import { getAlbums } from '../src/albums';
import { localAlbumRepository } from '../src/in-memory-album-repository';

// Can the worker return a list of albums (specifically the hardcoded ones in the 'local' repository)
describe('getAlbums', () => {
    it('returns a list of albums', async () => {
        expect(await getAlbums(new localAlbumRepository())).toEqual([
            {
                id: 'summer-wedding',
                title: 'Summer Wedding'
            },
            {
                id: 'downtown-food',
                title: 'Downtown Food'
            }
        ])
    })
})