# Project Specifications

This project is a photography studio website that showcases public photography work and provides password-protected galleries for private cleints. The website will use SvelteKit and TypeScript, be hosted through GitHub Pages, and use Cloudflare Workes and R2 for backend functionality and image storage.

## Goals
* Host photography portfolio (public galleries)
* Support private client albums
* Allow clients to download original photos
* Store photos securely
* Have a maintainable, testable codebase
* Make storage replaceable later if needed

## Future Improvements
* Admin dashboard to add photos and website pages without having to interact with the code
* Content shows up in Google Search results

## Requirements

### Functional Requirements
F-01: The website should allow vistors to browse photography galleries by category
F-02: The website should provide password protected albums accessible through unique URLs
F-03: A visitor should enter the album password before accessing private album content
F-04: An authenticated client should be able to download the original photos belonging to their album

## User Experience
1. Visitor -> Homepage -> Choose "Food" -> Food gallery -> Scroll -> More images load
2. Client receives URL -> /albums/etwedding -> password screen -> enter password -> authentication suceeds -> page refreshes -> album displayed -> download entire album

## Architecture
User browser -> GitHub Pages/SvelteKit -> HTTPS/API -> Cloudflare Worker -> splits to both R2 photos and a possible database?

## Technology

SvelteKit: Frontend framework/routing
TypeScript: Type safety
CSS: Styling
Bun: Package management/tooling
GitHub Pages: Frontend hosting
Cloudflare Workers: Backend/API
Cloudflare R2: Photo storage
Vitest: Unit/integration testing
Playwright: End-to-end testing
GitHub Actions: CI/CD

## Data
Album
* id
* title
* passwordHash
* photos[]

Photo
* id
* albumId
* originalKey
* thumbnailKey
* filename

## Security

1. R2 bucket must remain private.
2. Passwords must never be stored in plaintext.
3. Authentication must use secure session mechanisms.
4. Private album URLs must not grant access without authentication.
5. Original images must not be publicly accessible.
6. Private albums should not be indexed by search engines.
7. Authentication endpoints should be rate limited.
8. Security-related HTTP headers should be configured.
9. Public images should use appropriate derivatives rather than exposing originals.

## Testing

Unit tests: Test individual functions/classes

Integration tests: Test Worker + storage/auth interactions

Component tests: Test Svelte components

E2E tests: Test the entire website as a user

## Project Structure
photography-site/
│
├── frontend/
│   ├── src/
│   ├── static/
│   └── tests/
│
├── worker/
│   ├── src/
│   └── tests/
│
├── .github/
│   └── workflows/
│
├── docs/
│
├── package.json
└── README.md
 