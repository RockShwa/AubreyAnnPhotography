import { API_URL } from '$lib/config';
import type { Album } from '$lib/types';
import { expect, test, vi } from 'vitest';
import { load } from './+page';

const album: Album = {
    id: 'summer-wedding',
    title: 'Summer Wedding',
    description: 'wedding in the summertime',
    photos: [{
        id: 'ceremony-01',
        key: 'summer-wedding/ceremony-01.jpg',
        altText: 'exchange rings 1',
        width: 4000,
        height: 6000
    },
    {
        id: 'ceremony-02',
        key: 'summer-wedding/ceremony-02.jpg',
        altText: 'exchange rings 2',
        width: 4000,
        height: 6000
    }],
    coverPhotoId: 'ceremony-01',
    category: 'couples'
}

test('load function returns album if it exists', async () => {
    const fakeFetch = vi.fn().mockResolvedValue(Response.json(album))
    const albumLoad = await load({params: {id: 'summer-wedding'}, fetch: fakeFetch } as unknown as Parameters<typeof load>[0])

    expect(albumLoad).toEqual({ album } ) // load returns an object, so wrap album in {}
    expect(fakeFetch).toHaveBeenCalledWith(`${API_URL}/api/albums/summer-wedding`)
})


test('load function throws a 404 error when an album does not exist', async () => {
    const fakeFetch = vi.fn().mockResolvedValue(new Response('Not Found', {status: 404})) // a real load/fetch will never return null
    // no await here because the error here is thrown on this line and immediately makes the test fail
    const albumLoad = load({params: {id: 'empty-album'}, fetch: fakeFetch } as unknown as Parameters<typeof load>[0])

    await expect(albumLoad).rejects.toMatchObject({status: 404}) // error thrown is a 404 error
})
