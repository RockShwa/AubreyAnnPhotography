import { API_URL } from '$lib/config';
import type { AlbumSummary } from '$lib/types';
import { load } from './+page';
import { expect, test, vi } from 'vitest';

const albumSummaries: AlbumSummary[] = [
    {
        id: 'summer-wedding',
        title: 'Summer Wedding',
        coverPhoto: {
            id: 'ceremony-01',
            key: 'summer-wedding/ceremony-01.jpg',
            altText: 'exchange rings 1',
            width: 4000,
            height: 6000
        },
        category: 'couples'
    },
    {
        id: 'downtown-food',
        title: 'Downtown Food',
        coverPhoto: {
            id: 'food-01',
            key: 'downtown-food/food-01.jpg',
            altText: 'soup',
            width: 4000,
            height: 6000
        },
        category: 'restaurant-media'
    }
]

test('load function returns only summaries in the requested category', async () => {
    const fakeFetch = vi.fn().mockResolvedValue(Response.json(albumSummaries))
    const albumLoad = await load({params: {category: 'couples'}, fetch: fakeFetch } as unknown as Parameters<typeof load>[0])

    expect(albumLoad).toEqual({
        category: 'couples',
        albumSummaries: [albumSummaries[0]]
    })

    expect(fakeFetch).toHaveBeenCalledWith(`${API_URL}/api/albums`)
}) 
