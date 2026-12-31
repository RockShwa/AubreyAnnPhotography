import { expect, test } from 'vitest'
import { categories, type Album, type Category, type Photo } from '../../../worker/src/types'
import { validateAlbum } from '../src/validate'

function makeValidAlbum(overrides: Partial<Album> = {}): Album {
    return {
        id: 'ella-tristan',
        title: 'Ella & Tristan',
        description: 'A couples session',
        category: 'couples',
        coverPhotoId: 'ET-01',
        photos: [makeValidPhoto()],
        ...overrides
    }
}

function makeValidPhoto(overrides: Partial<Photo> = {}): Photo {
    return {
        id: 'ET-01',
        key: 'ella-tristan/ET-01.jpg',
        altText: 'piggyback ride',
        width: 2400,
        height: 1600,
        ...overrides
    }
}

test('A valid album has no problems', () => {
    expect(validateAlbum(makeValidAlbum())).toEqual([])
})

test('An album with a missing or empty title returns a problem', () => {
    expect(validateAlbum(makeValidAlbum({title: ''}))).toContain('Album must have a title')
    expect(validateAlbum(makeValidAlbum({title: '   '}))).toContain('Album must have a title')
    expect(validateAlbum(makeValidAlbum({title: undefined}))).toContain('Album must have a title')
})

test('An album with an invalid category returns a problem', () => {
    const problem = `Album must have a category of one of the following: ${categories.join(", ")}`

    expect(validateAlbum(makeValidAlbum({category: 'moose' as Category}))).toContain(problem)
})

test('An album without altText returns a problem', () => {
    const album = makeValidAlbum({
        photos: [
            makeValidPhoto({id: 'photo-01'}), // keeps default alt text
            makeValidPhoto({id: 'photo-02', altText: ''})
        ]
    })

    expect(validateAlbum(album)).not.toContain('Photo photo-01 must have alt text')
    expect(validateAlbum(album)).toContain('Photo photo-02 must have alt text')
})

test('An album coverPhotoId does not match any photos', () => {
    expect(validateAlbum(makeValidAlbum({coverPhotoId: 'moose'}))).toContain('coverPhotoId does not match any photos in the album')
})

test('An album does not contain two duplicate photo ids', () => {
    const album = makeValidAlbum({
        photos: [
            makeValidPhoto({id: 'photo-01'}), 
            makeValidPhoto({id: 'photo-01'}),
            makeValidPhoto({id: 'photo-02'})
        ]
    })

    expect(validateAlbum(album)).toContain('Duplicate id: photo-01')
    expect(validateAlbum(album)).not.toContain('Duplicate id: photo-02')
})

test('An album that is missing the photos array returns a problem', () => {
    expect(validateAlbum(makeValidAlbum({photos: []}))).toContain('An album must have at least one photo')
    expect(validateAlbum(makeValidAlbum({photos: undefined}))).toContain('An album must have at least one photo')
})

test('No title, matching photo ids and no alt text all add problems', () => {
    const album = makeValidAlbum({
        title: '', 
        photos: [
            makeValidPhoto({id: 'photo-01'}), 
            makeValidPhoto({id: 'photo-01'}),
            makeValidPhoto({id: 'photo-03', altText: ''})
        ]
    })

    expect(validateAlbum(album)).toContain('Album must have a title')
    expect(validateAlbum(album)).toContain('Duplicate id: photo-01')
    expect(validateAlbum(album)).toContain('Photo photo-03 must have alt text')
})