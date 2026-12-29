/**
 * Welcome to Cloudflare Workers! This is your first worker.
 *
 * - Run `npm run dev` in your terminal to start a development server
 * - Open a browser tab at http://localhost:8787/ to see your worker in action
 * - Run `npm run deploy` to publish your worker
 *
 * Bind resources to your worker in `wrangler.jsonc`. After adding bindings, a type definition for the
 * `Env` object can be regenerated with `npm run cf-typegen`.
 *
 * Learn more at https://developers.cloudflare.com/workers/
 */

import { albumsHandler } from "./albums-handler";
import { healthHandler } from "./health-handler";
import { routeRequest } from "./router";
import { albumHandler } from "./album-handler";
import { R2AlbumRepository } from "./r2-album-repository";
import { R2PhotoRepository } from "./r2-photo-repository";
import { photoHandler } from "./photo-handler";
import { addCorsHeaders } from "./cors";
import { featuredHandler } from "./featured-handler";

// waiting for a promise (response) -> fetch calls on the Worker, so this is testing
// if the Worker can respond if it finds a path in the given url
async function handleRequest(request: Request, env: any): Promise<Response> {
	const albumRepository = new R2AlbumRepository(env.PHOTO_BUCKET)
		const photoRepository = new R2PhotoRepository(env.PHOTO_BUCKET)
		const route = routeRequest(request)

		if (typeof route === 'object' && route.type === 'album') {
			return albumHandler(albumRepository, route.id)
		}

		if (typeof route === 'object' && route.type === 'photo') {
			return photoHandler(photoRepository, route.albumId, route.filename)
		}
	
		switch (route) {
			case 'health':
				return healthHandler();

			case 'albums':
				return albumsHandler(albumRepository);	

			case 'featured':
				return featuredHandler(albumRepository)

			default:
				return new Response('Not Found', {
					status: 404
				})	
		}
}

export default {

	async fetch(request, env, ctx): Promise<Response> {
		// basically this just passes every single request through the Cors check, ensuring that it has the correct stamp before it can move on
		const response = await handleRequest(request, env)
		return addCorsHeaders(request, response, ['http://localhost:5173'])
		 
	},
} satisfies ExportedHandler<Env>;
