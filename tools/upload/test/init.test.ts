import { expect, test, describe, beforeEach, afterEach } from 'vitest'
import { initAlbum, orientedSize } from '../src/init'
import {mkdtemp, mkdir, writeFile, readFile, rm} from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import sharp from 'sharp'
import type { Album } from '../../../worker/src/types'

let root: string // fresh root for each test
let albumDir: string // album folder for root

beforeEach(async () => {
    // create album directory path
    // tempdir makes a temporary directory
    // mkdtemp makes a random string of characters after upload-test- so each test has a unique folder
    root = await mkdtemp(join(tmpdir(), 'upload-test-'))
    albumDir = join(root, 'Ella & Tristan')
    await mkdir(albumDir)
})

afterEach(async () => {
    // deletes album directory
    // recursive is what lets it delete the folder and force ensures it doesn't throw if the folder doesn't exist
    await rm(root, {recursive: true, force: true})
})

// make a mock jpeg
async function makeJpg(name: string, width = 60, height = 40) {
    await sharp({ create: { width, height, channels: 3, background: 'white' } })
        .jpeg()
        .toFile(join(albumDir, name))
}

describe('initAlbum', () => {
    test('writes a draft album.json to the folder', async () => {
        await makeJpg('et-01.jpg')
        await makeJpg('et-02.jpg')

        await initAlbum(albumDir)

        // albumDir then join album.json to search for
        const text = await readFile(join(albumDir, 'album.json'), 'utf-8')
        // each album.json is an album 
        const album: Album = JSON.parse(text)

        // check album was made correctly
        expect(album.id).toEqual('ella-tristan') // proves folder title went through slugify
        expect(album.photos.map((photo) => photo.id)).toEqual(['et-01', 'et-02'])
        expect(album.photos.map((photo) => photo.key)).toEqual(['ella-tristan/et-01.jpg', 'ella-tristan/et-02.jpg'])
        expect(album.photos[0]?.altText).toEqual('')
        expect(album.coverPhotoId).toEqual('et-01')
    })

    test('non jpg files get skipped before sharp sees them', async () => {
        // second argument is the file body
        await writeFile(join(albumDir, 'notes.txt'), 'some notes')
        // not a real png so if sharp did see them, it would throw
        await writeFile(join(albumDir, 'moose.png'), 'a cute moose')
        await makeJpg('et-02.jpg')

        await initAlbum(albumDir)

        // albumDir then join album.json to search for
        const text = await readFile(join(albumDir, 'album.json'), 'utf-8')
        // each album.json is an album 
        const album: Album = JSON.parse(text)

        expect(album.photos.map((photo) => photo.id)).not.toContain('notes')
        expect(album.photos.map((photo) => photo.id)).not.toContain('moose')
        expect(album.photos[0]?.id).toEqual('et-02')
    })

    test('initAlbum wont overwrite an existing album.json', async () => {
        await makeJpg('et-01.jpg')
        const draftPath = join(albumDir, 'album.json')
        // wrote the album.json here
        await writeFile(draftPath, 'custom alt text')

        // trying to add it again should throw
        await expect(initAlbum(albumDir)).rejects.toThrow()

        // make sure it hasn't changed
        expect(await readFile(draftPath, 'utf-8')).toEqual('custom alt text')
    })

    test('jpeg with orientation flag', async () => {
        await sharp({ create: { width: 40, height: 60, channels: 3, background: 'white' } })
        .jpeg().withMetadata({orientation: 6})
        .toFile(join(albumDir, 'et-01.jpg'))

        await initAlbum(albumDir)

        const text = await readFile(join(albumDir, 'album.json'), 'utf-8')
        const album: Album = JSON.parse(text)

        expect(album.photos[0]?.width).toEqual(60)
        expect(album.photos[0]?.height).toEqual(40)
    })

    test('throws when a folder doesnt exist and photos contains no JPEGS', async () => {
        await expect(initAlbum('moose')).rejects.toThrow()
        await expect(initAlbum(albumDir)).rejects.toThrow()
    })
})

describe('orientedSize', () => {
    test('orientation is undefined (unchanged)', () => {
        expect(orientedSize(4000, 6000, undefined)).toEqual({width: 4000, height: 6000})
    })

    test('orientation is 1 (unchanged)', () => {
        expect(orientedSize(4000, 6000, 1)).toEqual({width: 4000, height: 6000})
    })

    test('orientation is a weird flag (0, 9 or -1 -> unchanged)', () => {
        expect(orientedSize(4000, 6000, 0)).toEqual({width: 4000, height: 6000})
        expect(orientedSize(4000, 6000, 9)).toEqual({width: 4000, height: 6000})
        expect(orientedSize(4000, 6000, -1)).toEqual({width: 4000, height: 6000})
    })

    test('orientation is 3 (180 rotation - unchanged)', () => {
        expect(orientedSize(4000, 6000, 3)).toEqual({width: 4000, height: 6000})
    })

    test('orientation is 5, 6, 7 or 8 (swapped)', () => {
       expect(orientedSize(4000, 6000, 5)).toEqual({width: 6000, height: 4000})
       expect(orientedSize(4000, 6000, 6)).toEqual({width: 6000, height: 4000})
       expect(orientedSize(4000, 6000, 7)).toEqual({width: 6000, height: 4000})
       expect(orientedSize(4000, 6000, 8)).toEqual({width: 6000, height: 4000})
    })
})