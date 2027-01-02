import { test, expect, describe } from 'vitest'
import { parseArgs } from '../src/args'

describe('parseArgs', () => {
    test('init command and valid folder name returns command and folder', () => {
        expect(parseArgs(['init', 'C:\\Photos\\Ella'])).toEqual({
            command: 'init',
            folder: 'C:\\Photos\\Ella'
        })
    })

    test('no args throws a usage error', () => {
        expect(() => parseArgs([])).toThrow('Usage')
    })

    test('invalid command throws a usage error', () => {
        expect(() => parseArgs(['explode', 'x'])).toThrow('Usage')
    })

    test('valid command with no folder', () => {
        expect(() => parseArgs(['init'])).toThrow('Usage')
    })

    test('remote present returns true in upload command', () => {
        expect(parseArgs(['upload', 'C:\\Photos\\Ella', '--remote'])).toEqual({
            command: 'upload',
            folder: 'C:\\Photos\\Ella',
            remote: true
        })
    })

    test('flags other than --remote cause function to throw', () => {
        expect(() => parseArgs(['upload', 'C:\\Photos\\Ella', '--remote', '--local'])).toThrow()
    })
})