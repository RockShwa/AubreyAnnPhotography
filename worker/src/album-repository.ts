import type { Album } from './types';

export interface AlbumRepository {
	getAll(): Promise<Album[]>;
	getById(id: string): Promise<Album | null> // it'll be a string or null
}