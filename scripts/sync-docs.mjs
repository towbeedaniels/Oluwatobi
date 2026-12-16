// Copies the static build for GitHub Pages into docs/, the folder Pages serves
// from master. Actions builds are unavailable on this account, so the built
// site is committed and Pages publishes it on push.
import { cpSync, existsSync, rmSync, writeFileSync } from 'node:fs'

const root = new URL('../', import.meta.url)
const from = new URL('dist/client', root)
const to = new URL('docs', root)

if (!existsSync(from)) {
  console.error('Run the Vite build first: dist/client is missing.')
  process.exit(1)
}

rmSync(to, { recursive: true, force: true })
cpSync(from, to, { recursive: true })
writeFileSync(new URL('.nojekyll', to), '')
console.log('Copied the static site to docs/')
