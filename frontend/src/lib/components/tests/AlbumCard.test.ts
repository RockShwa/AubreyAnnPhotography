import { render, screen } from "@testing-library/svelte";
import AlbumCard from "../AlbumCard.svelte";
import { expect, test } from 'vitest';
import type { AlbumSummary } from "$lib/types";
import { photoURL } from "$lib/api";

const summary: AlbumSummary = {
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
    }

test('Component shows album title', () => {
    render(AlbumCard, { props: {summary}})
    // query with this, saying an element with this text exists in the page
    expect(screen.getByText('Summer Wedding')).toBeInTheDocument()
})

test('Component has the right src (photoURL) and altText', () => {
    render(AlbumCard, { props: {summary}})
    const altText = summary.coverPhoto.altText
    const url = photoURL(summary.coverPhoto.key)
    const image = screen.getByRole('img')

    expect(image).toHaveAttribute('alt', altText)
    expect(image).toHaveAttribute('src', url)
})

test('Component link points to /albums/summer-wedding', () => {
    render(AlbumCard, { props: {summary}})
    expect(screen.getByRole('link')).toHaveAttribute('href', `/albums/${summary.id}`)
})

test('Component has width and height attributes matching the photo', () => {
    render(AlbumCard, { props: {summary}})
    // want to ensure the image element (which is the size of the card) has the right width and height
    expect(screen.getByRole('img')).toHaveAttribute('width', String(summary.coverPhoto.width))
    expect(screen.getByRole('img')).toHaveAttribute('height', String(summary.coverPhoto.height))
})