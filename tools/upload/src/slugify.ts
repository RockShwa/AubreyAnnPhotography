// turns folder name in a valid id

export function isJpegFilename(name: string) {
    const dot = name.lastIndexOf('.')
    const extension = name.substring(dot + 1)

    if (dot != -1 && (extension.toLowerCase() === 'jpeg' || extension.toLowerCase() === 'jpg')) {
        return true
    }
}

export function slugify(text: string): string {

    // trims outside space and makes lowercase
    let simpleText = text.trim().toLowerCase()

    // replace accents, normalize splits them into letter and accent mark , and we replace accent mark with '' via unicode ranges
    simpleText = simpleText.normalize('NFD').replace(/[\u0300-\u036f]/g, '')

    // underscores replaced with a hyphen
    simpleText = simpleText.replace(/_+/g, "-")

    // dots replaced with a hyphen
    simpleText = simpleText.replace(/\.+/g, "-")

    // if spaces remain in the middle, collapse into one and replace with a hyphen
    simpleText = simpleText.replace(/\s+/g, "-")

    // replace all special characters except hyphens with ''
    simpleText = simpleText.replace(/[^a-z0-9-]/g, '')

    // if multiple hyphens remain in the middle, collapse into one
    simpleText = simpleText.replace(/-+/g, "-")
    
    // if hyphens remain on the outside of the string, replace them with ''
    simpleText = simpleText.replace(/^-+|-+$/g, '')

    if (simpleText === '') {
        throw new Error ('text is not valid, either contains only special characters or is empty')
    }

    return simpleText
}

export function webFilename(originalName: string) {
    // splits off the extension, puts the filename into slugify and returns new name
    const dot = originalName.lastIndexOf('.')

    const filename = originalName.substring(0, dot)
    const extension = originalName.substring(dot + 1)

    if (dot === -1) {
        throw new Error('File does not have an extension')
    }

    if (!isJpegFilename(originalName)) {
        throw new Error(`Extension ${extension} does not equal jpeg or jpg`)
    }

    return `${slugify(filename)}.jpg`
}