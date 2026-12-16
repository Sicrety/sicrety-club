import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { canonicalFor, metaFor } from '../src/config/route-meta.js'

const routes = ['/club','/club/login','/club/member','/club/creator','/club/business']

const template = await readFile('dist/index.html', 'utf8')
const escape = value => value.replace(/[&<>"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[char])

for (const route of ['/', ...routes]) {
  const [title, description] = metaFor(route)
  const canonical = canonicalFor(route)
  const html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${escape(title)}</title>`)
    .replace(/(<meta (?:name|property)="(?:og:|twitter:)?description" content=")[^"]*/g, (_, start) => start + escape(description))
    .replace(/(<meta (?:name|property)="(?:og|twitter):title" content=")[^"]*/g, (_, start) => start + escape(title))
    .replace(/(<meta property="og:url" content="|<link rel="canonical" href=")[^"]*/g, (_, start) => start + canonical)
  const destination = join('dist', route)
  await mkdir(destination, { recursive: true })
  await writeFile(join(destination, 'index.html'), html)
}

await writeFile('dist/404.html', template)
