import type { Album } from './types';

export interface AlbumRepository {
	getAll(): Promise<Album[]>;
}