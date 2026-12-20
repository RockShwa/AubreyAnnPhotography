export function routeRequest(request: Request): Route {
    // create a url given the request url
    const url = new URL(request.url)

    // will dynamically return the name of the album (id of the album) for routing to that page
    if (request.method === 'GET' && url.pathname.startsWith('/api/albums/')) {
        const id = url.pathname.slice('/api/albums/'.length) // slice one after last /
        // if the id contains an extra slash or is empty, we reject it
        if (id.includes("/") || id === "") {
            return 'not-found'
        }

        return {
            type: 'album',
            id
        }
    }

    if (url.pathname === '/api/health' && request.method === 'GET') {
        return 'health'
    }

    if (url.pathname === '/api/albums' && request.method === 'GET') {
        return 'albums'
    }

    return 'not-found'
}

export type Route =
    'health' | 'albums' | 'not-found' | {type: 'album', id: string}