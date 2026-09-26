import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/svelte';
import {describe, expect, it } from 'vitest';
import Button from './Button.svelte';

describe('Button', () => {
    it('renders its label', () => {
        render(Button, {
            props: {
                label: 'View Gallery'
            }
        });

        expect(screen.getByRole('button', { name: 'View Gallery' })).toBeInTheDocument();
    });
})