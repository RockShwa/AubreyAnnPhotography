import { expect, test } from 'vitest';
import { match } from './category';

test('matcher returns true when route is valid', () => {
    expect(match('restaurant-media')).toEqual(true)
    expect(match('couples')).toBe(true)
    expect(match('about')).toBe(true)
    expect(match('pricing')).toBe(true)
})

test('matcher returns fales when route is invalid', () => {
    expect(match('Couples')).toBe(false)
    expect(match('moose')).toBe(false)
    expect(match('RESTAURANT-MEDIA')).toBe(false)
})