import {createServer} from 'node:http';
import {Readable} from 'node:stream';
import {DatabaseSync} from 'node:sqlite';
import {readFile} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';

const build = spawnSync(process.execPath,['build.js'],{stdio:'inherit'});
if (build.status !== 0) process.exit(1);
const {default: worker} = await import('./dist/server/index.js');
const db = new DatabaseSync(process.env.ROOM_DB || 'rooms.sqlite');
db.exec(await readFile('migrations/0000_rooms.sql','utf8'));
const env = { DB: {
  prepare(sql) {
    const statement = db.prepare(sql);
    return { bind: (...args) => ({
      first: () => statement.get(...args),
      run: () => ({meta:{changes:statement.run(...args).changes}}),
    }) };
  },
} };

const port = Number(process.env.PORT || 3000);
const host = process.env.BIND_HOST || '0.0.0.0';
createServer(async (incoming,outgoing) => {
  try {
    const request = new Request('http://localhost' + incoming.url,{
      method:incoming.method,headers:incoming.headers,
      ...(incoming.method === 'POST' ? {body:Readable.toWeb(incoming),duplex:'half'} : {}),
    });
    const response = await worker.fetch(request, env);
    outgoing.writeHead(response.status,Object.fromEntries(response.headers));
    outgoing.end(Buffer.from(await response.arrayBuffer()));
  } catch (error) {
    console.error(error);
    outgoing.writeHead(500).end();
  }
}).listen(port,host,() => console.log('http://localhost:' + port));
