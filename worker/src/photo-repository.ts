import { SimplePhoto } from "./types";

export interface PhotoRepository {
    getPhoto(albumId: string, filename: string): Promise<SimplePhoto | null>;
}