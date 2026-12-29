import type { Album, Photo } from './types';
import { AlbumSummary } from './types';

export interface AlbumRepository {
	getAll(): Promise<AlbumSummary[]>;
	getById(id: string): Promise<Album | null> // it'll be a string or null
	getFeaturedPhotos(): Promise<Photo[]>
}