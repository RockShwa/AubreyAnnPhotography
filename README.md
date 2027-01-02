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

## Putting Data into R2 Bucket
Album:
- bunx wrangler r2 object put aubrey-ann-photos/<album-name>/album.json --file ./test-data/<album-name>.json --content-type application/json --local

Photo:
- bunx wrangler r2 object put aubrey-ann-photos/<album-name>/<photo-name>.jpg --file ./test-data/<photo-name>.jpg --content-type image/jpeg --local

## Running tests
- Within /worker: bunx run test
- Within /frontend/src: bun run test
- Within /tools/upload: bunx vitest run or bun run test

## Tools/upload Scripts
Init:
- bun run album:init "C:\Photos\Ella & Tristan"
Upload
- bun run album:upload "C:\Photos\Ella & Tristan"
- bun run album:upload "C:\Photos\Ella & Tristan" --remote
Typecheck
- bun run typecheck