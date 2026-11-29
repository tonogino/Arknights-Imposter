import {api} from './game.js';
import {assets} from './assets.js';

function database(db) {
  return {
    get: code => db.prepare('SELECT data, version, updated FROM rooms WHERE code = ?').bind(code).first(),
    async insert(room) {
      const result = await db.prepare('INSERT OR IGNORE INTO rooms VALUES (?, 0, ?, ?)')
        .bind(room.code,Date.now(),JSON.stringify(room)).run();
      return result.meta.changes === 1;
    },
    async update(room, version) {
      const result = await db.prepare('UPDATE rooms SET data = ?, updated = ?, version = version + 1 WHERE code = ? AND version = ?')
        .bind(JSON.stringify(room),Date.now(),room.code,version).run();
      return result.meta.changes === 1;
    },
    purge: before => db.prepare('DELETE FROM rooms WHERE updated < ?').bind(before).run(),
  };
}

export default {
  fetch(request, env) {
    const path = new URL(request.url).pathname;
    if (path === '/api') return api(request, database(env.DB));
    if (!Object.hasOwn(assets,path)) return new Response('未找到页面',{status:404});
    const [type,body] = assets[path];
    return new Response(body,{headers:{'Content-Type':type,'X-Content-Type-Options':'nosniff'}});
  },
};
