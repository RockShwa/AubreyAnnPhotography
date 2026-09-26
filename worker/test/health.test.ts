import { describe, expect, it } from 'vitest';
import { getHealthStatus } from '../src/health';


// create function to test if status "ok" is recieved when it calls getHealthStatus
// unit test that does NOT interact with the worker, but instead makes sure
// that my function will return a status if we call on it
describe('getHealthStatus', () => {
    it('returns an ok status', () => {
        expect(getHealthStatus()).toEqual({
            status: 'ok'
        })
    })
})