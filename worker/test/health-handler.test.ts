import { describe, expect, it } from 'vitest';
import { healthHandler } from '../src/health-handler';


describe('healthhandler', () => {
    it('returns a healthy response', async () => {
        const response = healthHandler();

        expect(response.status).toBe(200)
        expect(await response.json()).toEqual({
            status: "ok"
        })
    })
})