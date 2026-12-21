import { AlbumRepository } from "./album-repository";
import { Album, AlbumSummary } from "./types";

export class LocalAlbumRepository implements AlbumRepository {
	localAlbums: Album[] = [{
				id: 'summer-wedding',
				title: 'Summer Wedding',
				description: 'wedding in the summertime',
				photos: [{
							id: 'ceremony-01',
							key: 'summer-wedding/ceremony-01.jpg',
							altText: 'Bride and groom exchanging rings at the altar',
							width: 6000,
							height: 4000
						},
						{
							id: 'ceremony-02',
							key: 'summer-wedding/ceremony-02.jpg',
							altText: 'Bride and groom exchanging rings at the altar',
							width: 6000,
							height: 4000
						}
					],
				coverPhotoId: 'ceremony-02'
			},
			{
				id: 'downtown-food',
				title: 'Downtown Food',
				description: 'photos at Ling Kitchen',
				photos: [{
							id: 'lunch-01',
							key: 'downtown-food/lunch-01.jpg',
							altText: 'yummy soup',
							width: 6000,
							height: 4000
						}
					],
				coverPhotoId: 'lunch-01'
			}
	]

    async getAll(): Promise<AlbumSummary[]> { // want getAll() to return a list of Album summaries for the albums page
        return [
            {
				id: 'summer-wedding',
				title: 'Summer Wedding',
				coverPhoto: {
							id: 'ceremony-02',
							key: 'summer-wedding/ceremony-02.jpg',
							altText: 'Bride and groom exchanging rings at the altar',
							width: 6000,
							height: 4000
						}
			},
			{
				id: 'downtown-food',
				title: 'Downtown Food',
				coverPhoto: {
							id: 'lunch-01',
							key: 'downtown-food/lunch-01.jpg',
							altText: 'yummy soup',
							width: 6000,
							height: 4000
						}
			}
        ]
    }
	async getById(id: string): Promise<Album | null> {
		const albums = this.localAlbums;
		// can use find because albums is a LIST - so you find whichever album's id matches the given one
		return albums.find((album) => album.id === id) ?? null;
	}
}