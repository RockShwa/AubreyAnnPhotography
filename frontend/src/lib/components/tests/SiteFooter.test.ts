import { render, screen } from "@testing-library/svelte";
import { expect, test, vi } from 'vitest';
import SiteFooter from "../SiteFooter.svelte";
import { afterEach } from "node:test";
import { INSTAGRAM_URL } from "$lib/config";

test('footer element is in the component', () => {
    render(SiteFooter)
   
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
})

test('footer element contains copyright line', () => {
    vi.useFakeTimers()
    vi.setSystemTime('2026-06-15T12:00:00Z')

    render(SiteFooter)
   
    expect(screen.getByText('© 2026 Aubrey Ann Photography')).toBeInTheDocument()
})

test('footer element contains email link', () => {
    render(SiteFooter)
   
    expect(screen.getByRole('link', {name: 'Email'})).toHaveAttribute('href', expect.stringContaining('mailto:'))
})

test('footer element contains instagram link', () => {
    render(SiteFooter)
   
    expect(screen.getByRole('link', {name: 'Instagram'})).toHaveAttribute('href', INSTAGRAM_URL)
    // opens in a new tab
    expect(screen.getByRole('link', {name: 'Instagram'})).toHaveAttribute('target', '_blank')
    // prevents instagram from having access to the site
    expect(screen.getByRole('link', {name: 'Instagram'})).toHaveAttribute('rel', 'noopener noreferrer')
})

afterEach(() => {
    vi.useRealTimers()
})