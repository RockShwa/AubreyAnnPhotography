import type { AlbumSummary } from "$lib/types";
import { render, screen } from "@testing-library/svelte";
import { expect, test } from 'vitest';
import AlbumGrid from "../AlbumGrid.svelte";

const emptyMessage = 'No albums have been added to this category'

test('AlbumGrid component displays all summaries given', () => {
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
    }]
    render(AlbumGrid, { props: {albumSummaries, emptyMessage}})

    albumSummaries.forEach((summary) => {
        expect(screen.getByText(summary.title)).toBeInTheDocument()
    })
})

test('AlbumGrid displays approriate message if album summaries is empty', () => {
    const albumSummaries: AlbumSummary[] = []
    render(AlbumGrid, { props: {albumSummaries, emptyMessage}})

    expect(screen.getByText(emptyMessage)).toBeInTheDocument()
})