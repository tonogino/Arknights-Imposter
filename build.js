import {mkdir,readFile,writeFile,copyFile,cp} from 'node:fs/promises';

const assets = {};
for (const [url,file,type] of [
  ['/','index.html','text/html'],
  ['/style.css','style.css','text/css'],
  ['/client.js','client.js','text/javascript'],
]) {
  assets[url] = [type + '; charset=utf-8', await readFile(file,'utf8')];
}
await mkdir('dist/server',{recursive:true});
await mkdir('dist/.openai',{recursive:true});
const game = (await readFile('game.js','utf8')).replace('export async function api','async function api');
const worker = (await readFile('worker.js','utf8')).replace(/^import[^\n]*\n/gm,'');
await writeFile('dist/server/index.js',`const assets = ${JSON.stringify(assets)};\n${game}\n${worker}`);
await copyFile('.openai/hosting.json','dist/.openai/hosting.json');
await cp('migrations','dist/migrations',{recursive:true});
