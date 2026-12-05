/**
 * Sync CareVia @apply styles from carevia.css into globals.css.
 * Needed because Next/Turbopack empties @apply in separate CSS entries
 * that use @reference — styles must live in the main Tailwind entry.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const careviaPath = join(root, 'app', 'carevia.css')
const globalsPath = join(root, 'app', 'globals.css')

const markerStart = '/* CareVia component styles'
const markerEndNote =
  '/* CareVia component styles — must live in globals.css; Turbopack empties @apply in separate CSS entries */'

let carevia = readFileSync(careviaPath, 'utf8')
carevia = carevia
  .replace(/^@reference[^;]+;\s*/m, '')
  .replace(/\/\*[\s\S]*?SOURCE OF TRUTH[\s\S]*?\*\//, '')
  .replace(/\/\*[\s\S]*?CareVia layout[\s\S]*?\*\//, '')
  .replace(/@theme\s*\{[\s\S]*?\}\s*/, '')
  .trim()

let globals = readFileSync(globalsPath, 'utf8')
if (globals.includes(markerStart)) {
  globals = globals.replace(/\r?\n\/\* CareVia component styles[\s\S]*$/, '').trimEnd()
}

globals = `${globals}\n\n${markerEndNote}\n${carevia}\n`
writeFileSync(globalsPath, globals)
console.log('Synced carevia.css → globals.css')
