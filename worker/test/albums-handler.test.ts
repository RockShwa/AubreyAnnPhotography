import { describe, expect, it } from 'vitest';
import { albumsHandler } from '../src/albums-handler';
import { localAlbumRepository } from '../src/in-memory-album-repository';


describe('albumshandler', () => {
    it('returns a list of albums as JSON', async () => {
        const response = await albumsHandler(new localAlbumRepository);

        expect(response.status).toBe(200)
        expect(await response.json()).toEqual([
            {
                id: 'summer-wedding',
                title: 'Summer Wedding'
            },
            {
                id: 'downtown-food',
                title: 'Downtown Food'
            }])
    })
})