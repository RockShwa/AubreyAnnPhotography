export function albumsHandler(): Response {
    return Response.json([
        {
            id: 'summer-wedding',
            title: 'Summer Wedding'
        },
        {
            id: 'downtown-food',
            title: 'Downtown Food'
        }])
}    