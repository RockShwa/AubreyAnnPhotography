import { exports } from 'cloudflare:workers';
import { describe, expect, it } from 'vitest';

// we want to GET the status of the worker, just a name -> Testing if the worker can recieve and respond to HTTP request
describe('GET /api/health', () => {
	// this basically describes the test, just a name
	it('returns a healthy status', async () => {
		// ask for a result from the test server on Cloudflare with my worker
		// http name here doesn't really matter
		const response = await exports.default.fetch('http://example.com/api/health');

		// 200 is the standard HTTP status for okay
		expect(response.status).toBe(200);
		// ensure status is ok
		expect(await response.json()).toEqual({
			status: 'ok'
		});
	});
});