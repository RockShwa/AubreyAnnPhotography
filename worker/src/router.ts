export function routeRequest(request: Request): Route {
    // create a url given the request url
    const url = new URL(request.url)

    // will dynamically return the name of the album (id of the album) for routing to that page
    if (url.pathname.startsWith('/api/albums/') && request.method === 'GET') {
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

    if (url.pathname.startsWith('/api/photos/') && request.method === 'GET') {
        const key = url.pathname.slice('/api/photos/'.length) // slice one after last /
        const splitKey = key.split("/")

        // if length = 1 or 0 or > 2 return not found
        if (splitKey.length !== 2) {
            return 'not-found'
        }

        if (splitKey[0] === '' || splitKey[1] === '') {
            return 'not-found'
        }

        return {
            type: 'photo',
            albumId: splitKey[0],
            filename: splitKey[1]
        }
    }

    if (url.pathname === '/api/health' && request.method === 'GET') {
        return 'health'
    }

    if (url.pathname === '/api/albums' && request.method === 'GET') {
        return 'albums'
    }

    if (url.pathname === '/api/featured' && request.method === 'GET') {
        return 'featured'
    }

    return 'not-found'
}

export type Route =
    'health' | 'albums' | 'not-found' | {type: 'album', id: string} | {type: 'photo', albumId: string, filename: string} | 'featured'