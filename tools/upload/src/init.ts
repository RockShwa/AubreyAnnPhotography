import { isJpegFilename, slugify } from './slugify'
import { readdir, readFile, writeFile } from 'node:fs/promises'
import sharp from 'sharp'
import { buildDraftAlbum } from './build-draft'
import { basename, join } from 'node:path'
import { MAX_LONG_EDGE } from './config'

export async function initAlbum(folderPath: string): Promise<{skipped: string[]}> {
    // derive albumId from folder name & clean with slugify
    // list files in folder with .jpg and list which ones were skipped
    // for all jpgs, read width and height with sharp
    // call createDraftAlbum
    // write result to an album.json in that folder UNLESS it already exists (then show a message)

    // folder path -> get last slash and then pass, basename will take the last folder
    const albumId = slugify(basename(folderPath))

    const entries = await readdir(folderPath, { withFileTypes: true })

    const jpgs = []
    const skipped: string[] = []

    for (const entry of entries) {
        // ensure it's not a folder
        if (entry.isFile() && isJpegFilename(entry.name)) {
            jpgs.push(entry.name)
        } else {
            skipped.push(entry.name)
        }
    }

    if (jpgs.length === 0) {
        throw new Error('The folder has no jpegs')
    }

    const photos = []

    for (const filename of jpgs) {
        const sharpFileMetadata = await sharp(join(folderPath, filename)).metadata()

        if(sharpFileMetadata.width === undefined || sharpFileMetadata.height === undefined) {
            throw new Error('Height or width is undefined')
        }
        // resized later in buildDraftAlbum
        const dimensions = orientedSize(sharpFileMetadata.width, sharpFileMetadata.height, sharpFileMetadata.orientation)
        photos.push({filename: filename, width: dimensions.width, height: dimensions.height})
    }

    const album = buildDraftAlbum(albumId, photos)
    const draftPath = join(folderPath, 'album.json')

    try {
        // wx just means it fails if file already exists
        await writeFile(draftPath, JSON.stringify(album, null, 2), { flag: 'wx' })
    } catch (error) {
        if ((error as NodeJS.ErrnoException).code === 'EEXIST') {
            throw new Error(`album.json already exists in ${folderPath} and it will not be overriden`)
        }
        throw error
    }

    return {skipped}
}

export function orientedSize(width: number, height: number, orientation: number | undefined): {width: number, height: number} {
    // undefined, out of range, 1, 2, 3 or 4
    if (!orientation || orientation < 5 || orientation > 8) {
        return {width, height}
    }

    return {width: height, height: width}
}