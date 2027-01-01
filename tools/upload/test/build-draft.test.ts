import { test, expect, describe } from 'vitest'
import { buildDraftAlbum } from '../src/build-draft'
import { validateAlbum } from '../src/validate'

describe('buildDraftAlbum', () => {
    test('photos come out of the function sorted by filename', () => {
        const album = buildDraftAlbum('test-album', [
            {filename: 'b.jpg', height: 6000, width: 4000},
            {filename: 'a.jpg', height: 6000, width: 4000}
        ])
        expect(album.photos.map((photo) => photo.id)).toEqual(['a', 'b'])
    })

    test('photo id is webFilename without extension', () => {
        const album = buildDraftAlbum('test-album', [
            {filename: 'ELLA_TRISTAN.jpg', height: 6000, width: 4000},
            {filename: 'ET 01.jpg', height: 6000, width: 4000}
        ])
        
        expect(album.photos.map((photo) => photo.id)).toEqual(['ella-tristan', 'et-01'])
    })

    test('photo key is albumId/webFilename', () => {
        const album = buildDraftAlbum('test-album', [
            {filename: 'ELLA_TRISTAN.jpg', height: 6000, width: 4000},
            {filename: 'ET 01.jpg', height: 6000, width: 4000}
        ])
        
        expect(album.photos.map((photo) => photo.key)).toEqual(['test-album/ella-tristan.jpg', 'test-album/et-01.jpg'])
    })

    test('dimensions are the resized ones via resizedDimensions', () => {
        const album = buildDraftAlbum('test-album', [
            {filename: 'ELLA_TRISTAN.jpg', height: 6000, width: 4000},
            {filename: 'ET 01.jpg', height: 6000, width: 4000}
        ])

        expect(album.photos.map((photo) => photo.width)).toEqual([1600, 1600])
        expect(album.photos.map((photo) => photo.height)).toEqual([2400, 2400])
    })

    test('coverPhotoId defaults to the first photo', () => {
        const album = buildDraftAlbum('test-album', [
            {filename: 'b.jpg', height: 6000, width: 4000},
            {filename: 'a.jpg', height: 6000, width: 4000}
        ])

        expect(album.coverPhotoId).toEqual(album.photos[0]!.id)
    })

    test('validateAlbum FAILS, reporting missing album title, category and photos altText', () => {
        const album = buildDraftAlbum('test-album', [
            {filename: 'b.jpg', height: 6000, width: 4000},
            {filename: 'a.jpg', height: 6000, width: 4000}
        ])
        // 4 problems from missing title, category and 2 photos alt text
        expect(validateAlbum(album)).toHaveLength(4)
    })
})