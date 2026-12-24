import { exports } from 'cloudflare:workers';
import { describe, expect, it } from 'vitest'

describe('cors integration', () => {
    it('returns the correct header when accepatable header is passed through api/health', async () => {
        const request = new Request('http://example.com/api/health', { 
            headers: { Origin: 'http://localhost:5173'} })

        const response = await exports.default.fetch(request)

        expect(response.status).toBe(200)
        expect(response.headers.get('Access-Control-Allow-Origin')).toEqual('http://localhost:5173')
    })

    it('returns the null when an unacceptable header is passed through api/health', async () => {
        const request = new Request('http://example.com/api/health', { 
            headers: { Origin: 'http://some-other-site.com'} })

        const response = await exports.default.fetch(request)

        expect(response.status).toBe(200) // functions normally, the cors header is just null
        expect(response.headers.get('Access-Control-Allow-Origin')).toBeNull()
    })
})