import fs from 'node:fs';
import path from 'node:path';
const forbidden=/rabbit|\b(?:t?rab|t?rusd|lcq|lqc|workseats?|9280|0x2440)\b/i;
const suffixes=new Set(['.js','.jsx','.mjs','.ts','.tsx','.css','.json','.html','.svg','.md','.txt','.webmanifest','.xml']);
const hits=[];
function walk(p){const st=fs.lstatSync(p);if(forbidden.test(p))hits.push(p+' (name)');if(st.isDirectory()){for(const name of fs.readdirSync(p))walk(path.join(p,name));return;}if(st.isFile()&&suffixes.has(path.extname(p))){const lines=fs.readFileSync(p,'utf8').split(/\r?\n/);lines.forEach((s,i)=>{if(forbidden.test(s))hits.push(`${p}:${i+1}`)});}}
for(const p of ['src','public','docs','index.html','README.md'])walk(p);
if(hits.length){console.error(hits.join('\n'));process.exitCode=1;}else console.log('SICRETY independence: PASS (text and path audit)');
