import { render, screen, within } from "@testing-library/svelte";
import { expect, test } from 'vitest';
import SiteHeader from "../SiteHeader.svelte";
import { categories, categoryLabels } from "$lib/types";
import userEvent from "@testing-library/user-event";

test('A navigation link exists on the header', () => {
    render(SiteHeader)
   
    expect(screen.getByRole('navigation')).toBeInTheDocument()
})

test('Links exist to the categories, about and pricing', () => {
    render(SiteHeader)
 
    for (const category of categories) {
        expect(screen.getByRole('link', {name: categoryLabels[category]})).toHaveAttribute('href', `/${category}`)
    }
    
})

test('There are 7 navigation links on the menu', () => {
    render(SiteHeader)
    const navElement = screen.getByRole('navigation')
    
    const menuLinks = within(navElement).getAllByRole('link')
    expect(menuLinks.length).toEqual(7)
})

test('Brand link points to home', () => {
    render(SiteHeader)

    expect(screen.getByRole('link', {name: 'aubrey ann photography'})).toHaveAttribute('href', '/')
})

test('Menu button exists in document and has the attribute aria-expanded=false to begin with', () => {
    render(SiteHeader)
   
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'false')
})

test('Clicking menu button switches aria-expanded attribute', async () => {
    render(SiteHeader)

    const user = userEvent.setup()

    await user.click(screen.getByRole('button'))
   
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'true')

    await user.click(screen.getByRole('button'))
   
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'false')
})

test('Clicking a link switches aria-expanded to false for the menu', async () => {
    render(SiteHeader)

    const user = userEvent.setup()

    const link = screen.getByRole('link', {name: 'About'})

    await user.click(screen.getByRole('button')) // open menu first

    await user.click(link)
   
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'false')

})