const mockPage = vi.hoisted(() => ({
    status: 404, 
    error: { message: 'Request not found' }
})) // allows you to create a mock constant

vi.mock('$app/state', () => ({
    page: mockPage
}))

import {test, expect, vi} from 'vitest'
import { render, screen } from '@testing-library/svelte';
import Page from "./+error.svelte";
import { beforeEach } from 'node:test';

// resets back to 404 just in case
beforeEach(() => {
    mockPage.status = 404
    mockPage.error.message = 'Request not found'
})

test('page shows the status code (404) and correct error message', () => {
    render(Page)

    expect(screen.getByText('404')).toBeInTheDocument()
    expect(screen.getByText('Request not found')).toBeInTheDocument()
})

test('page shows the status code (500) and correct error message', () => {
    mockPage.status = 500
    mockPage.error.message = "Sorry, something went wrong"

    render(Page)

    expect(screen.getByText('500')).toBeInTheDocument()
    expect(screen.getByText('Sorry, something went wrong')).toBeInTheDocument()
})

test('link shows on page and directs the user back home', () => {
    render(Page)

    expect(screen.getByRole('link')).toHaveAttribute('href', '/')
})