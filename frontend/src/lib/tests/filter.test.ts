import { expect, test } from 'vitest';
import { filterByCategory } from '$lib/api';
import type { AlbumSummary } from '$lib/types';

const summaries: AlbumSummary[] = [
    {
        id: 'summer-wedding',
        title: 'Summer Wedding',
        coverPhoto: {
            id: 'ceremony-01',
            key: 'summer-wedding/ceremony-01.jpg',
            altText: '',
            width: 6000,
            height: 4000
        },
        category: 'couples'
    },
    {
        id: 'downtown-food',
        title: 'Downtown Food',
        coverPhoto: {
            id: 'food-01',
            key: 'downtown-food/food-01.jpg',
            altText: '',
            width: 6000,
            height: 4000
        },
        category: 'restaurant media'
    }
]

test('filterByCategory returns all album summaries with the category couples', () => {
    const filteredSummaries = filterByCategory(summaries, 'couples')
    const summaryIds = filteredSummaries!.map((summary) => summary.id)
    expect(summaryIds).toEqual(['summer-wedding'])
})

test('filterByCategory returns [] when no albums exist for that cateogry', () => {
    const filteredSummaries = filterByCategory(summaries, 'events')
    expect(filteredSummaries).toEqual([])
})