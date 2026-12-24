import { describe, expect, it } from 'vitest'
import { addCorsHeaders } from '../src/cors'

describe('addCorsHeaders', () => {
    it('allows an origin on the list', () => {
        // request that says I came from dev frontend - dev is at localhost:5173
        const request = new Request('http://example.com/api/albums', { //request the albums endpoint of the api
            headers: { Origin: 'http://localhost:5173'}
        })
        const response = new Response('hello') // doesn't matter here
        // will add the cors header http://localhost:5173 (stamp that says it's acceptable)
        const result = addCorsHeaders(request, response, ['http://localhost:5173'])
        expect(result.headers.get('Access-Control-Allow-Origin')).toBe('http://localhost:5173')
    }) 

    it('does not allow an origin not on the list', () => {
        const request = new Request('http://example.com/api/albums', { 
            headers: { Origin: '123'}
        })
        const response = new Response('hello') 
        
        const result = addCorsHeaders(request, response, ['http://localhost:5173'])
        expect(result.headers.get('Access-Control-Allow-Origin')).toBeNull()
    }) 

    it('does not allow an origin that does not exist', () => {
        const request = new Request('http://example.com/api/albums')

        const response = new Response('hello')
       
        const result = addCorsHeaders(request, response, ['http://localhost:5173'])
        expect(result.headers.get('Access-Control-Allow-Origin')).toBeNull()
    }) 

    it('preserves a 404 status if the response is 404', async () => {
        const request = new Request('http://example.com/api/albums')
        
        const response = new Response('Not Found', {status: 404})
       
        const result = addCorsHeaders(request, response, ['http://localhost:5173'])

        expect(result.status).toBe(404)
        expect(await result.text()).toEqual('Not Found')
    })

    // DONT UNDERSTAND THIS
    it('returns the vary origin if on the list', async () => {
        const request = new Request('http://example.com/api/albums', { 
            headers: { Origin: 'http://localhost:5173'}
        })
        const response = new Response('hello') 
        const result = addCorsHeaders(request, response, ['http://localhost:5173'])
        expect(result.headers.get('Vary')).toContain('Origin')
    })
})