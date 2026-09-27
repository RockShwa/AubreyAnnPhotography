import { AlbumRepository } from "./album-repository";
import { Album } from "./types";

export class localAlbumRepository implements AlbumRepository {
    async getAll(): Promise<Album[]> {
        return [
            {
				id: 'summer-wedding',
				title: 'Summer Wedding'
			},
			{
				id: 'downtown-food',
				title: 'Downtown Food'
			}
        ]
    }
}