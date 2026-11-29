const ttlSeconds = 12 * 60 * 60;
const compareAndSet = `
local current = redis.call('GET', KEYS[1])
if not current or cjson.decode(current).version ~= tonumber(ARGV[1]) then
  return 0
end
redis.call('SET', KEYS[1], ARGV[2], 'EX', ARGV[3])
return 1
`;

export function redisStore(url, token, scope) {
  const key = code => 'rhodes-undercover:' + scope + ':room:' + code;
  const record = (room, version) => JSON.stringify({
    updated:Date.now(),
    version,
    data:JSON.stringify(room),
  });

  async function command(...args) {
    const response = await fetch(url,{
      method:'POST',
      headers:{Authorization:'Bearer ' + token,'Content-Type':'application/json'},
      body:JSON.stringify(args),
      signal:AbortSignal.timeout(4000),
    });
    if (!response.ok) throw new Error('Room database HTTP ' + response.status);
    const payload = await response.json();
    if (payload.error) throw new Error('Room database rejected the command');
    return payload.result;
  }

  return {
    async get(code) {
      const result = await command('GET',key(code));
      return result === null ? null : JSON.parse(result);
    },
    async insert(room) {
      return await command('SET',key(room.code),record(room,0),'NX','EX',ttlSeconds) === 'OK';
    },
    async update(room, version) {
      return await command('EVAL',compareAndSet,1,key(room.code),version,record(room,version + 1),ttlSeconds) === 1;
    },
    purge() {
      // Redis automatically removes rooms when their expiry is reached.
    },
  };
}
