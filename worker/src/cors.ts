export function addCorsHeaders(request: Request, response: Response, allowedOrigins: string[]): Response {
    const request_origin = request.headers.get('Origin')
    // the response in our case would normally be a photo, so you need to stamp the photo with the right header so it can get through
    const response_copy = new Response(response.body, response)
    response_copy.headers.append('Vary', 'Origin')
    
    if (request_origin && allowedOrigins.includes(request_origin)) {
        response_copy.headers.set('Access-Control-Allow-Origin', request_origin)
    }

    return response_copy
}