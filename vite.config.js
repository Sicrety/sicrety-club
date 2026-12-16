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
for (const name of ['sicrety-logo.webp','sicrety-logo-dark.webp','sicrety-mark.webp','sicrety-favicon.png','usdx.webp','sicrety-pink-hero.webp','robots.txt','site.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','llms.txt']) {
  publishAsset(name)
}
mkdirSync(resolve(publicDir,'club-media'),{recursive:true}); for(const name of ['hero.webp','women.webp','men.webp','trans.webp','nonbinary.webp','couples.webp','all.webp','access.webp']) publishAsset('club-media/'+name)
// SICRETY Draw: publish only the 25 explicitly numbered character images.
mkdirSync(resolve(publicDir, 'sicrety-draw/characters'), { recursive: true })
for (let i = 1; i <= 25; i++) {
  const name = `${String(i).padStart(2, '0')}.webp`
  publishAsset('sicrety-draw/characters/'+name)
}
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
export default defineConfig({ plugins: [catalogPlugin(), autoPlugin(), react()], publicDir, server: { host: '127.0.0.1', fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/public/**'] } } })
