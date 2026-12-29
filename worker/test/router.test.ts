import { describe, expect, it } from 'vitest';
import { routeRequest } from '../src/router';

// how should the program respond when it gets different routes? (calls to different pages)
// return an identifier for the route that we can then pass to the worker so it knows which route to deal with? 
// this is basically a decision making function
describe('routeRequest', () => {
    it('routes the health endpoint', () => {
        // creating a new request assumes the method is GET
        const request = new Request('http://example.com/api/health')

        expect(routeRequest(request)).toBe('health')
    })

    it('does not route to health endpoint', () => {
        const request = new Request('http://example.com/api/moose')

        expect(routeRequest(request)).toBe('not-found')
    })

    it('routes to album endpoint', () => {
        const request = new Request('http://example.com/api/albums')

        expect(routeRequest(request)).toBe('albums')
    })

    it('does not route POST requests to the albums endpoint', () => {
        const request = new Request('http://example.com/api/albums', {
            method: 'POST'
        });

        expect(routeRequest(request)).toBe('not-found');
    });

    it('does not route POST requests to the summer-wedding endpoint', () => {
        const request = new Request('http://example.com/api/albums/summer-wedding', {
            method: 'POST'
        });

        expect(routeRequest(request)).toBe('not-found');
    });

    it('does not route POST requests to the health endpoint', () => {
        const request = new Request('http://example.com/api/health', {
            method: 'POST'
        });

        expect(routeRequest(request)).toBe('not-found');
    });

    it('GET request routes to individual albums', () => {
        const request = new Request('http://example.com/api/albums/summer-wedding')

        expect(routeRequest(request)).toEqual({
                type: 'album',
                id: 'summer-wedding'
            }
        )
    })

    it('returns not-found if endpoint has a trailing slash', () => {
        const request = new Request('http://example.com/api/albums/summer-wedding/')

        expect(routeRequest(request)).toEqual('not-found')
    })

    it('returns not-found if endpoint is empty', () => {
        const request = new Request('http://example.com/api/albums/')

        expect(routeRequest(request)).toEqual('not-found')
    })

    it('returns not-found if an endpoint contains a slash', () => {
        const request = new Request('http://example.com/api/albums/a/b')

        expect(routeRequest(request)).toEqual('not-found')
    })

    // valid photo route object: {type: "photo", albumId: "", fileName: ""}
    it('returns photo object if an endpoint contains photos and a valid id and filename', () => {
        const request = new Request('http://example.com/api/photos/summer-wedding/ceremony-01.jpg')

        expect(routeRequest(request)).toEqual({
                type: 'photo',
                albumId: 'summer-wedding',
                filename: 'ceremony-01.jpg'
            })
    })

    it('returns not-found if missing filename', () => {
        const request = new Request('http://example.com/api/photos/summer-wedding')

        expect(routeRequest(request)).toEqual('not-found')
    })

    it('returns not-found if filename empty/trailing slash', () => {
        const request = new Request('http://example.com/api/photos/summer-wedding/')

        expect(routeRequest(request)).toEqual('not-found')
    })

    it('returns not-found if missing album', () => {
        const request = new Request('http://example.com/api/photos/')

        expect(routeRequest(request)).toEqual('not-found')
    })

    it('returns not-found if containing an extra segment', () => {
        const request = new Request('http://example.com/api/photos/summer-wedding/extra/ceremony-01.jpg')

        expect(routeRequest(request)).toEqual('not-found')
    })

    it('returns not-found if containing an empty album', () => {
        const request = new Request('http://example.com/api/photos//ceremony-01.jpg')

        expect(routeRequest(request)).toEqual('not-found')
    })

    it('does not route POST requests to the photos endpoint', () => {
        const request = new Request('http://example.com/api/photos/summer-wedding/ceremony-01.jpg', {
            method: 'POST'
        });

        expect(routeRequest(request)).toEqual('not-found');
    });

    it('returns featured when featured endpoint is valid', () => {
        const request = new Request('http://example.com/api/featured');

        expect(routeRequest(request)).toEqual('featured');
    });

    it('does not route POST requests to the featured endpoint', () => {
        const request = new Request('http://example.com/api/featured', {
            method: 'POST'
        });

        expect(routeRequest(request)).toEqual('not-found');
    });
})