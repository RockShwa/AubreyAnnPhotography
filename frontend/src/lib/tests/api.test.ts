import { describe, expect, it, vi } from 'vitest';
import { API_URL } from '$lib/config';
import type { Album, AlbumSummary, Photo } from '$lib/types';
import { getAlbumSummaries, getAlbum, photoURL, getFeaturedPhotos, createPageTitle } from '$lib/api';

const albumSummaries: AlbumSummary[] = [
    {
        id: 'summer-wedding',
        title: 'Summer Wedding',
        coverPhoto: {
            id: 'ceremony-02',
            key: 'summer-wedding/ceremony-02.jpg',
            altText: 'Bride and groom exchanging rings at the altar',
            width: 6000,
            height: 4000
        },
        category: 'couples'
    },
]

const album: Album = {
    id: 'summer-wedding',
    title: '',
    description: '',
    photos: [{
        id: 'ceremony-02',
        key: 'summer-wedding/ceremony-02.jpg',
        altText: 'Bride and groom exchanging rings at the altar',
        width: 6000,
        height: 4000
    }],
    coverPhotoId: 'ceremony-02',
    category: 'couples'
}

// just returns whatever you give it, doing this because we assume fetch works and we're not testing that part
// fakeFetch returns a response that contains a json of the albums

describe('test api functions', () => {
    it('returns a parsed list of albums', async () => {
        const fakeFetch = vi.fn().mockResolvedValue(Response.json(albumSummaries))
        // fakeFetch passes a response, getAlbums has to parse it and return the AlbumSummaries
        expect(await getAlbumSummaries(fakeFetch)).toEqual(albumSummaries)
        expect(fakeFetch).toHaveBeenCalledWith(`${API_URL}/api/albums`)
    })

    it('throws an error if the url does not exist', async () => {
        const fakeFetch = vi.fn().mockResolvedValue(new Response('Server Error', {status: 500}))
        await expect(getAlbumSummaries(fakeFetch)).rejects.toThrow() // rejects is just what's returned because it's await
    })

    it('returns the album associated with the key summer-wedding', async () => {
        const fakeFetch = vi.fn().mockResolvedValue(Response.json(album))
       
        expect(await getAlbum('summer-wedding', fakeFetch)).toEqual(album)
        expect(fakeFetch).toHaveBeenCalledWith(`${API_URL}/api/albums/summer-wedding`)
    })

    it('returns null when album is not found', async () => {
        const fakeFetch = vi.fn().mockResolvedValue(new Response('Not Found', {status: 404}))
    
        expect(await getAlbum('fake-album', fakeFetch)).toBeNull()
    })

    it('throws an error on other errors', async () => {
        const fakeFetch = vi.fn().mockResolvedValue(new Response('Server Error', {status: 500}))
        await expect(getAlbum('fake-album', fakeFetch)).rejects.toThrow()
    })

    it('returns the photoURL given the full photo key', () => {
        expect(photoURL('summer-wedding/ceremony-02.jpg')).toEqual(`${API_URL}/api/photos/summer-wedding/ceremony-02.jpg`)
    })

    it('returns the featured photos', async () => {
        const photo: Photo = {
            id: 'ceremony-02',
            key: 'summer-wedding/ceremony-02.jpg',
            altText: 'Bride and groom exchanging rings at the altar',
            width: 6000,
            height: 4000,
            featured: true
        }

        const fakeFetch = vi.fn().mockResolvedValue(Response.json(photo))
       
        expect(await getFeaturedPhotos(fakeFetch)).toEqual(photo)
        expect(fakeFetch).toHaveBeenCalledWith(`${API_URL}/api/featured`)
    })

    it('returns null when album is not found', async () => {
        const fakeFetch = vi.fn().mockResolvedValue(new Response('Not Found', {status: 404}))
    
        expect(await getFeaturedPhotos(fakeFetch)).toEqual([])
    })

    it('throws an error on other errors', async () => {
        const fakeFetch = vi.fn().mockResolvedValue(new Response('Server Error', {status: 500}))
        await expect(getFeaturedPhotos(fakeFetch)).rejects.toThrow()
    })

    it('creates a page title given the name of the page', () => {
        expect(createPageTitle('About')).toEqual('About | Aubrey Ann Photography')
    })
})