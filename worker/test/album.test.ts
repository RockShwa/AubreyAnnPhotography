import { describe, expect, it } from 'vitest';
import { getAlbums } from '../src/albums';

// Can the worker return a list of albums
describe('getAlbums', () => {
    it('returns a list of albums', () => {
        expect(getAlbums()).toEqual([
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