type Args = 
    | { command: string, folder: string }
    | { command: string, folder: string, remote: boolean}

export function parseArgs(argv: string[]): Args {
    const [command, folder, ...flags] = argv

    // it's not certain that remote will be the third arg, so do it this way
    const remote = flags.includes('--remote')

    const unknownFlags = flags.filter((flag) => flag !== '--remote')

    if (unknownFlags.length > 0) {
        throw new Error(`Unknown flags added: ${unknownFlags.join(', ')}`)
    }

    if (!command || !folder) {
        throw new Error('Usage: init <folder> | upload <folder> [--remote]')
    }
    
    if (!(command === 'init' || command === 'upload')) {
        throw new Error('Usage: init <folder> | upload <folder> [--remote]')
    } 

    if (command === 'init') {
        return {command, folder}
    } else {
        return {command, folder, remote}
    }
}