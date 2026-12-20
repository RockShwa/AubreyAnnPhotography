import { describe, expect, it } from 'vitest';
import { albumsHandler } from '../src/albums-handler';
import { LocalAlbumRepository } from '../src/local-album-repository';
import { AlbumRepository } from '../src/album-repository';


describe('albumshandler', () => {
    it('returns a list of albums as JSON', async () => {
        const response = await albumsHandler(new LocalAlbumRepository);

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

    it('returns a FAKE list of albums as JSON', async () => {
        const fakeRepository: AlbumRepository = {
            async getAll() {
                return [
                    {
                        id: 'test-album',
                        title: 'Test Album'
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
                title: 'Test Album'
            }])
        })
})