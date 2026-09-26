import { describe, expect, it } from 'vitest';
import { albumsHandler } from '../src/albums-handler';


describe('albumshandler', () => {
    it('returns a list of albums as JSON', async () => {
        const response = albumsHandler();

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