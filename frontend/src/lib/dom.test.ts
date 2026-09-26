import { describe, expect, it } from 'vitest';

describe('DOM environment', () => {
    it('provides a document', () => {
        expect(document).toBeDefined();
    })
})