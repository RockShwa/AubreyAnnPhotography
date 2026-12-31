import { expect, test } from 'vitest'
import { resizedDimensions } from '../src/dimension'

test('Landscape dimension 6000x4000 resizes to 2400 1600', () => {
    expect(resizedDimensions(6000, 4000, 2400)).toEqual({width: 2400, height: 1600})
})

test('Portrait dimension 4000x6000 resizes to 1600 2400', () => {
    expect(resizedDimensions(4000, 6000, 2400)).toEqual({width: 1600, height: 2400})
})

test('dimension smaller than maxLongEdge stays the same', () => {
    expect(resizedDimensions(1800, 1200, 2400)).toEqual({width: 1800, height: 1200})
})

test('dimension equal to maxLongEdge stays the same', () => {
    expect(resizedDimensions(2400, 1600, 2400)).toEqual({width: 2400, height: 1600})
})


test('dimension with uneven pixels is rounded correctly', () => {
    expect(resizedDimensions(5000, 3333, 2400)).toEqual({width: 2400, height: 1600})
})

test('dimension being a 0 throws an error', () => {
    expect(() => resizedDimensions(0, 2400, 2400)).toThrow()
})