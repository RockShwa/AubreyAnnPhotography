import { parseArgs } from "./args"
import { initAlbum } from "./init"

async function main() {
    // process.argv is an array of everything on the terminal and .slice(2) takes out the first two, which is the current path
    // 2nd index is the command, third is the init path
    const args = parseArgs(process.argv.slice(2))

    if (args.command === 'init') {
        const { skipped } = await initAlbum(args.folder)
        console.log(`Wrote album.json in ${args.folder}`)
        for (const name of skipped) {
            console.log(`Skipped: ${name}`)
        }
    }
}

main().catch((error) => {
    // cleans up the error message to be a bit more readable
    console.error(error instanceof Error ? error.message : error)
    // marks as failed but doesn't quit whole run
    process.exitCode = 1
})