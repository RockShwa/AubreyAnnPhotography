export function healthHandler(): Response {
    return Response.json({
        status: 'ok'
    })
}    