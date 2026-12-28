import { render, screen } from "@testing-library/svelte";
import { expect, test } from 'vitest';
import Page from "./+page.svelte";
import type { AlbumSummary } from "$lib/types";

test('Two albums in the page data show titles', () => {
    const albumSummaries: AlbumSummary[] = [
        {
            id: 'summer-wedding',
            title: 'Summer Wedding',
            coverPhoto: {
                id: 'ceremony-01',
                key: 'summer-wedding/ceremony-01.jpg',
                altText: 'exchange rings',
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
                altText: 'yummy soup',
                width: 4000,
                height: 6000
            },
            category: 'restaurant-media'
        }
    ]
    // in the getAlbumSummaries() load on +page, the JSON is already summaries because they've been converted already and stored as summaries in /albums
    render(Page, { props: {data: {albumSummaries} } })
    expect(screen.getByText('Summer Wedding')).toBeInTheDocument()
    expect(screen.getByText('Downtown Food')).toBeInTheDocument()
})

test('An empty albumSummaries list shows the appropriate text', () => {
    const albumSummaries: AlbumSummary[] = []
    render(Page, { props: {data: {albumSummaries} } })
    expect(screen.getByText('Album List is Empty!')).toBeInTheDocument()
})

