import { render, screen } from "@testing-library/svelte";
import { expect, test } from 'vitest';
import Page from "./+page.svelte";
import type { Album } from "$lib/types";

test('An album that exists shows its title, description and photos', () => {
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
    // in the getAlbumSummaries() load on +page, the JSON is already summaries because they've been converted already and stored as summaries in /albums
    render(Page, { props: {data: {album} } })
    expect(screen.getByText('Summer Wedding')).toBeInTheDocument()
    expect(screen.getByText('wedding in the summertime')).toBeInTheDocument()

    const elementArray = screen.getAllByRole('img')
    
    expect(elementArray.length).toEqual(2)
})