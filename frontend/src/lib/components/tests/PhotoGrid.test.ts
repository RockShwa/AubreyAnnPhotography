import type { Photo } from "$lib/types";
import { render, screen } from "@testing-library/svelte";
import { expect, test } from 'vitest';
import PhotoGrid from "../PhotoGrid.svelte";
import { photoURL } from "$lib/api";

const photos: Photo[] = [
    {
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
    }
]

test('PhotoGrid component gets all images (2)', () => {
    render(PhotoGrid, { props: {photos}})

    expect(screen.getAllByRole('img').length).toEqual(2)
})

test('PhotoGrid component has each image alt text', () => {
    render(PhotoGrid, { props: {photos}})
    const elementArray = screen.getAllByRole('img')

    photos.forEach((photo, index) => {
        expect(elementArray[index]).toHaveAttribute('alt', photo.altText)
    })
})

test('PhotoGrid component has each image src', () => {
    render(PhotoGrid, { props: {photos}})
    const elementArray = screen.getAllByRole('img')

    photos.forEach((photo, index) => {
        expect(elementArray[index]).toHaveAttribute('src', photoURL(photo.key))
    })
})

test('all photos in PhotoGrid component have loading attribute', () => {
    render(PhotoGrid, { props: {photos}})
    const elementArray = screen.getAllByRole('img')

    photos.forEach((photo, index) => {
        expect(elementArray[index]).toHaveAttribute('loading', 'lazy')
    })
})

test('all photos in PhotoGrid component have width and height of images', () => {
    render(PhotoGrid, { props: {photos}})
    const elementArray = screen.getAllByRole('img')

    photos.forEach((photo, index) => {
        expect(elementArray[index]).toHaveAttribute('width', String(photo.width))
    })

    photos.forEach((photo, index) => {
        expect(elementArray[index]).toHaveAttribute('height', String(photo.height))
    })
})