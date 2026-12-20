import fs from 'node:fs'
import { createHash } from 'node:crypto'
const paths = fs
  .readdirSync('dist', { recursive: true })
  .filter((s) => fs.statSync('dist/' + s).isFile())
  .map((s) => '/' + s.replaceAll('\\', '/'))
const h = createHash('sha256')
for (const path of paths) {
  if (
    !/^\/(assets\/[^/]+\.(css|js|woff2)|index\.html|icon-(192|512)\.png|manifest\.webmanifest)$/.test(
      path,
    )
  )
    throw Error('Unexpected output ' + path)
  const bytes = fs.readFileSync('dist' + path)
  if (
    /sb_secret_[a-zA-Z0-9_-]{12,}|-----BEGIN (?:RSA )?PRIVATE KEY|CODEX_MASTER_PROMPT|curriculum.seed.json|\.work\/|%PDF-/.test(
      bytes.toString(),
    )
  )
    throw Error('Private input in output')
  if (
    /^\/assets\/(cloud|storage)-/.test(path) ||
    (path.endsWith('.js') &&
      /indexedDB\.open|supabase\.co|supabase-js|DexieError|createClient\(/.test(bytes.toString()))
  )
    throw Error('Unexpected account or storage code in tutorial ' + path)
  h.update(bytes)
}
fs.writeFileSync(
  'dist/sw.js',
  'const FILES=' +
    JSON.stringify(paths) +
    ',CACHE="ca-' +
    h.digest('hex').slice(0, 16) +
    '";\n' +
    fs.readFileSync('scripts/worker.js', 'utf8'),
)
console.log(paths.length, 'approved offline files')
