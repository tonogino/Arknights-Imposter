import {api} from '../game.js';
import {redisStore} from '../redis-store.js';

export default {
  fetch(request) {
    const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
    const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
    if (!url || !token) {
      return Response.json({error:'服务器尚未配置联机房间数据库。'}, {
        status:503,
        headers:{'Cache-Control':'no-store'},
      });
    }
    const scope = process.env.VERCEL_ENV || 'local';
    return api(request,redisStore(url,token,scope));
  },
};
