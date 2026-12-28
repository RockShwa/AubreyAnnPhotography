import { render, screen, within } from "@testing-library/svelte";
import { expect, test } from 'vitest';
import SiteHeader from "../SiteHeader.svelte";
import { categories, categoryLabels } from "$lib/types";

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

    expect(screen.getByText('Aubrey Ann Photography')).toHaveAttribute('href', '/')
})