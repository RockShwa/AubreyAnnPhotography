import userEvent from "@testing-library/user-event"
import Slideshow from "../Slideshow.svelte"
import { render, screen } from "@testing-library/svelte";
import { expect, test, vi, afterEach, beforeEach } from 'vitest';
import type { Photo } from "$lib/types";
import { DELAY } from "$lib/config";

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

test('Initially only one image is shown on the slideshow', async () => {
    render(Slideshow, { props: {photos}})
   
    // getAllByRole ignores aria-hidden elements
    expect(screen.getAllByRole('img').length).toEqual(1)
    // name is always the alt  text
    expect(screen.getByRole('img', {name: 'exchange rings 1'})).toBeInTheDocument()
})

test('Previous and Next reveal the previous or next photo', async () => {
    render(Slideshow, { props: {photos}})

    const user = userEvent.setup({advanceTimers: vi.advanceTimersByTime})

    await user.click(screen.getByRole('button', {name: 'Next'})) // this works?
   
    expect(screen.getByRole('img', {name: 'exchange rings 2'})).toBeInTheDocument()

    await user.click(screen.getByRole('button', {name: 'Previous'})) // this works?
   
    expect(screen.getByRole('img', {name: 'exchange rings 1'})).toBeInTheDocument()
})

test('Previous and Next reveal the previous or next photo', async () => {
    render(Slideshow, { props: {photos}})

    const user = userEvent.setup({advanceTimers: vi.advanceTimersByTime})

    await user.click(screen.getByRole('button', {name: 'Previous'})) // this works?
   
    expect(screen.getByRole('img', {name: 'exchange rings 2'})).toBeInTheDocument()

    await user.click(screen.getByRole('button', {name: 'Next'})) // this works?
   
    expect(screen.getByRole('img', {name: 'exchange rings 1'})).toBeInTheDocument()
})

test('An empty photos array displays a message', async () => {

    render(Slideshow, { props: {photos: []}})
   
    // getAllByRole ignores aria-hidden elements
    expect(screen.getByText('No photos have been added to the slideshow')).toBeInTheDocument()
    expect(screen.queryByRole('button')).toBeNull()
})

test('After one interval the second photo is visible', async () => {
    render(Slideshow, { props: {photos}})

    await vi.advanceTimersByTimeAsync(DELAY)
   
    expect(screen.getByRole('img', {name: 'exchange rings 2'})).toBeInTheDocument()
    expect(screen.queryByRole('img', {name: 'exchange rings 1'})).toBeNull()
})

test('After 4999 the first photo is still visible', async () => {
    render(Slideshow, { props: {photos}})

    await vi.advanceTimersByTimeAsync(DELAY - 1)
   
    expect(screen.getByRole('img', {name: 'exchange rings 1'})).toBeInTheDocument()
    expect(screen.queryByRole('img', {name: 'exchange rings 2'})).toBeNull()
})

test('Mouse enters element and timer pauses', async () => {
    const user = userEvent.setup({advanceTimers: vi.advanceTimersByTime})
    render(Slideshow, { props: {photos}})

    const area = screen.getByRole('region', { name: 'Slideshow' }) // need to name aria-name

    await user.hover(area)
    await vi.advanceTimersByTimeAsync(DELAY * 2)
   
    expect(screen.getByRole('img', {name: 'exchange rings 1'})).toBeInTheDocument() // unchanged
    expect(screen.queryByRole('img', {name: 'exchange rings 2'})).toBeNull()

    await user.unhover(area)
    await vi.advanceTimersByTimeAsync(DELAY)

    expect(screen.queryByRole('img', {name: 'exchange rings 2'})).toBeInTheDocument()
    expect(screen.queryByRole('img', {name: 'exchange rings 1'})).toBeNull()
})

test('One photo only does not advance timer', async () => {
    render(Slideshow, { props: {photos: [{
        id: 'ceremony-01',
        key: 'summer-wedding/ceremony-01.jpg',
        altText: 'exchange rings 1',
        width: 4000,
        height: 6000
    }]}})

    expect(screen.getByRole('img', {name: 'exchange rings 1'})).toBeInTheDocument()

    await vi.advanceTimersByTimeAsync(DELAY)
   
    expect(screen.getByRole('img', {name: 'exchange rings 1'})).toBeInTheDocument()
})


beforeEach( () => {
    vi.useFakeTimers()
})

afterEach( () => {
    vi.useRealTimers()
})