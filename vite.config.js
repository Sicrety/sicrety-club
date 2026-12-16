import { catalogPlugin } from './scripts/i18n/catalog-plugin.mjs'
import { autoPlugin } from './scripts/i18n/engine.mjs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { mkdirSync, copyFileSync, rmSync, readFileSync, readdirSync, lstatSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'

// Only the approved SICRETY assets may be served or copied into dist.
const publicDir = resolve('.sicrety-public')
mkdirSync(publicDir, { recursive: true })
// Keep approved files stable while dev and production builds run concurrently.
const approved = new Set()
function publishAsset(name) {
  approved.add(name)
  const source = resolve('public', name), target = resolve(publicDir, name)
  mkdirSync(resolve(target, '..'), { recursive: true })
  if (existsSync(target) && lstatSync(target).isFile() && readFileSync(source).equals(readFileSync(target))) return
  if (existsSync(target) && !lstatSync(target).isFile()) rmSync(target, {recursive:true,force:true})
  copyFileSync(source, target)
}
for (const name of ['club-icon.png','sicrety-logo.webp','sicrety-logo-dark.webp','sicrety-mark.webp','sicrety-favicon.png','usdx.webp','sicrety-pink-hero.webp','robots.txt','site.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','llms.txt']) {
  publishAsset(name)
}
for (const name of ['club-favicon-32.png','club-favicon-64.png','club-favicon.ico','club-apple-touch.png','club-icon-192.png']) { if (existsSync(resolve('public',name))) publishAsset(name) }
mkdirSync(resolve(publicDir,'club-media'),{recursive:true}); for(const name of ['hero.webp','women.webp','men.webp','trans.webp','nonbinary.webp','couples.webp','all.webp','access.webp']) publishAsset('club-media/'+name)
// Remove only unapproved files, never the complete live asset directory.
function prune(dir, prefix='') {
  for (const item of readdirSync(dir, {withFileTypes:true})) {
    const name = prefix + item.name, target = resolve(dir,item.name)
    if (item.isDirectory()) {
      if ([...approved].some(key=>key.startsWith(name+'/'))) prune(target,name+'/')
      else rmSync(target,{recursive:true,force:true})
    } else if (!approved.has(name)) rmSync(target,{force:true})
  }
}
prune(publicDir)
const pagesBase = process.env.SICRETY_PAGES === '1' ? '/sicrety-club/' : '/'
// Rewrite runtime references to approved public assets for the project site.
function pagesPublicPaths() {
  return { name: 'sicrety-pages-public-paths', enforce: 'pre', transform(code, id) {
    if (pagesBase === '/' || !id.replaceAll('\\', '/').includes('/src/') || !/\.[jm]sx?$/.test(id) || id.includes('/i18n/')) return null
    let next = code
    for (const name of approved) {
      for (const quote of ['"', "'", '`']) next = next.split(quote + '/' + name + quote).join(quote + pagesBase + name + quote)
    }
    return next === code ? null : next
  }}
}
export default defineConfig({ base: pagesBase, plugins: [pagesPublicPaths(), catalogPlugin(), autoPlugin(), react()], publicDir, server: { host: '127.0.0.1', fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/public/**'] } } })
