# README

This project is a photography studio website that showcases public photography work and provides password-protected galleries for private cleints. The website will use SvelteKit and TypeScript, be hosted through GitHub Pages, and use Cloudflare Workes and R2 for backend functionality and image storage.

## Installation Instructions
- To start Svelte development server: bun run dev in the frontend directory
- To start Wrangler worker: npm run dev in the worker directory
- To run unit tests: bun run test in the frontend directory (Vitest)

## Convention for albums and photos
- Bucket key format: <album-id>/album.json
- Albums stored in: api/albums/<album-id>
- Photos stored in: api/photos/<album-id>/<photo-filename>