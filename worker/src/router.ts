export function routeRequest(request: Request) {
    // create a url given the request url
    const url = new URL(request.url)

    if (url.pathname === '/api/health' && request.method === 'GET') {
        return 'health'
    }

    if (url.pathname === '/api/albums' && request.method === 'GET') {
        return 'albums'
    }

    return 'not-found'
}