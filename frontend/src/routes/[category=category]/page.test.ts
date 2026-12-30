import { render, screen } from "@testing-library/svelte";
import { expect, test } from 'vitest';
import Page from "./+page.svelte";
import { categoryDescriptions, categoryLabels, type AlbumSummary } from "$lib/types";
import { createPageTitle } from "$lib/api";

const albumSummaries: AlbumSummary[] = [
        {
            id: 'summer-wedding',
            title: 'Summer Wedding',
            coverPhoto: {
                id: 'ceremony-01',
                key: 'summer-wedding/ceremony-01.jpg',
                altText: 'exchange rings 1',
                width: 4000,
                height: 6000
            },
            category: 'couples'
        }
    ]

    const category = 'couples'

test('A category page displays the category name and album summaries according to that category', () => {

    // load takes care of filtering
    render(Page, { props: {data: {category, albumSummaries} } })

    expect(screen.getByText(categoryLabels[category])).toBeInTheDocument()

    // should be one summary
    const elementArray = screen.getAllByRole('img')
    
    expect(elementArray.length).toEqual(1)
})

test('page title and description exists for category (Couples)', () => {
    render(Page, { props: {data: {category, albumSummaries}}})

    expect(document.title).toBe(createPageTitle(category))
    expect(document.querySelector('meta[name="description"]')).toHaveAttribute('content', categoryDescriptions[category])
})