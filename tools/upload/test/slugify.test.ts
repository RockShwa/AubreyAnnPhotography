import { slugify, webFilename } from "../src/slugify";
import { test, expect, describe } from 'vitest'

// lowercase, drop symbols, spaces go to single hyphens and trim stray hyphens
describe('slugify', () => {
    test('slugify turns ELLA-TRISTAN into all lowercase', () => {
        expect(slugify('ELLA-TRISTAN')).toEqual('ella-tristan')
    })

    test('slugify turns ella-tristan& into a key without symbols', () => {
        expect(slugify('ella-tristan&')).toEqual('ella-tristan')
    })

    test('slugify turns ella tristan extra space into a hyphen', () => {
        expect(slugify('ella tristan')).toEqual('ella-tristan')
    })

    test('slugify trims stray hyphens', () => {
        expect(slugify('ella-tristan--')).toEqual('ella-tristan')
    })

    test('slugify trims extra spaces', () => {
        expect(slugify('   ella-tristan   ')).toEqual('ella-tristan')
    })

    test('slugify throws if there are no letters or digits', () => {
        expect(() => slugify('--&&@@')).toThrow()
        expect(() => slugify('')).toThrow()
    })

    test('slugify turns underscores into hyphens', () => {
        expect(slugify('spring_2026')).toEqual('spring-2026')
    })

    test('slugify turns ELLA & TRIStAN into ella-tristan', () => {
        expect(slugify('ELLA & TRISTAN')).toEqual('ella-tristan')
    })

    test('slugify turns José into jose', () => {
        expect(slugify('José-Maddie')).toEqual('jose-maddie')
    })

    test('slugify turns ella.v2 into ella-v2', () => {
        expect(slugify('ella.v2')).toEqual('ella-v2')
    })
})

describe('webFilename', () => {
    // assuming here that the photos here have already passed the folder scan and only jpgs/jpegs left
    test('photo filename IMG_1234.JPG returns img-1234.jpg', () => {
        expect(webFilename('IMG_1234.JPG')).toEqual('img-1234.jpg')
    })

    test('photo filename ET 01.jpeg returns et-01.jpg', () => {
        expect(webFilename('ET 01.jpeg')).toEqual('et-01.jpg')
    })

    test('already clean jpg returns the same', () => {
        expect(webFilename('already-clean.jpg')).toEqual('already-clean.jpg')
    })

    test('file extension with png throws', () => {
        expect(() => webFilename('bad.png')).toThrow()
    })
    test('no file extension throws', () => {
        expect(() => webFilename('bad')).toThrow()
    })
})