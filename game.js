const words = {
  operators: [
    ['能天使','空弦'], ['星熊','塞雷娅'], ['夜莺','闪灵'], ['银灰','棘刺'],
    ['艾雅法拉','伊芙利特'], ['刻俄柏','艾雅法拉'], ['风笛','推进之王'],
    ['煌','山'], ['安洁莉娜','铃兰'], ['莫斯提马','夕'], ['傀影','温蒂'],
    ['陈','假日威龙陈'], ['斯卡蒂','浊心斯卡蒂'], ['泥岩','星熊'],
    ['早露','黑'], ['瑕光','塞雷娅'], ['麦哲伦','凯尔希'], ['陈','史尔特尔'],
  ],
  story: [
    ['罗德岛','整合运动'], ['龙门','切尔诺伯格'], ['源石','矿石病'],
    ['雷姆必拓','卡西米尔'], ['莱茵生命','黑钢国际'],
    ['天灾','矿石病'], ['龙门近卫局','整合运动'], ['拉特兰','叙拉古'],
  ],
  gameplay: [
    ['公开招募','干员寻访'], ['龙门币','合成玉'], ['合成玉','至纯源石'],
    ['精英化','技能专精'], ['基建','宿舍'], ['贸易站','制造站'],
    ['集成战略','保全派驻'], ['危机合约','尖灭测试作战'],
    ['部署费用','再部署时间'], ['先锋','近卫'], ['狙击','术师'],
    ['医疗','重装'], ['高台位','地面位'], ['物理伤害','法术伤害'],
    ['作战记录','龙门币'], ['理智','部署费用'], ['代理指挥','助战干员'],
    ['模组','潜能'], ['红门','蓝门'], ['自动回复','攻击回复'],
  ],
};
const pick = items => items[Math.floor(Math.random() * items.length)];
const fail = (message, status = 400) => { throw Object.assign(new Error(message), { status }); };
const living = room => room.players.filter(player => player.alive);

function nameOf(body) {
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  if (!name || [...name].length > 16) fail('昵称需要 1–16 个字。');
  return name;
}

function addPlayer(room, name) {
  if (room.players.length >= 12) fail('房间已满。');
  if (room.players.some(player => player.name === name)) fail('这个昵称已被使用。');
  const player = { id: crypto.randomUUID(), key: crypto.randomUUID(), name, alive: true };
  room.players.push(player);
  return player;
}

function start(room, category) {
  const categories = category === 'all' ? Object.keys(words) : [category];
  if (!Object.hasOwn(words, category) && category !== 'all') fail('请选择有效词库。');
  const pool = categories.flatMap(key => words[key]);
  let choices = pool.filter(pair => !room.used.includes(pair.join('|')));
  if (!choices.length) {
    room.used = [];
    choices = pool;
  }
  const pair = pick(choices);
  room.used.push(pair.join('|'));
  room.pair = Math.random() < 0.5 ? pair : [...pair].reverse();
  room.undercover = pick(room.players).id;
  room.players.forEach(player => { player.alive = true; });
  room.category = category;
  room.round = 1;
  room.phase = 'describe';
  room.votes = {};
  room.candidates = [];
  room.history = [];
  room.winner = null;
  room.undercoverName = room.players.find(player => player.id === room.undercover).name;
}

function settle(room) {
  const counts = new Map();
  for (const target of Object.values(room.votes)) counts.set(target, (counts.get(target) || 0) + 1);
  const highest = Math.max(...counts.values());
  const leaders = [...counts].filter(([, count]) => count === highest).map(([id]) => id);
  room.votes = {};
  if (leaders.length > 1) {
    room.candidates = leaders;
    room.ballot = crypto.randomUUID();
    room.history.unshift('平票，仅对并列玩家重新投票。');
    return;
  }
  const eliminated = room.players.find(player => player.id === leaders[0]);
  eliminated.alive = false;
  room.candidates = [];
  room.history.unshift(`第 ${room.round} 轮 · ${eliminated.name} 出局`);
  if (eliminated.id === room.undercover || living(room).length <= 2) {
    room.phase = 'result';
    room.winner = eliminated.id === room.undercover ? '平民' : '卧底';
  } else {
    room.round++;
    room.phase = 'describe';
  }
}

function view(room, player) {
  return {
    code: room.code, phase: room.phase, round: room.round, category: room.category,
    host: room.players[0].id, me: player.id, history: room.history,
    players: room.players.map(({id,name,alive}) => ({id,name,alive})),
    word: room.pair?.[Number(room.undercover === player.id)],
    ballot: room.ballot || null, candidates: room.candidates, voted: Boolean(room.votes[player.id]),
    voteCount: Object.keys(room.votes).length,
    result: room.phase === 'result' ? { winner: room.winner, pair: room.pair, undercover: room.undercover, undercoverName: room.undercoverName ?? room.players.find(entry => entry.id === room.undercover)?.name } : null,
  };
}

function play(room, player, body) {
  const {action} = body;
  if (action === 'vote') {
    if (room.phase !== 'vote' || !player.alive || room.votes[player.id] || (room.ballot && room.ballot !== body.ballot)) fail('当前无法投票。');
    const eligible = room.candidates.length ? room.candidates : living(room).map(({id}) => id);
    if (!eligible.includes(body.target) || player.id === body.target) fail('请选择其他候选玩家。');
    room.votes[player.id] = body.target;
    if (living(room).every(({id}) => room.votes[id])) settle(room);
    return;
  }
  if (room.players[0].id !== player.id) fail('只有房主可以操作。', 403);
  if (action === 'start' && ['lobby','result'].includes(room.phase)) {
    if (room.players.length < 4) fail('至少需要 4 人才能开始。');
    start(room, body.category);
  } else if (action === 'openVote' && room.phase === 'describe') {
    room.ballot = crypto.randomUUID();
    room.phase = 'vote';
  } else {
    fail('当前阶段无法执行此操作。');
  }
}

const ttl = 12 * 60 * 60 * 1000;
const json = (body, status = 200) => Response.json(body, {status, headers: {'Cache-Control':'no-store'}});

export async function api(request, store) {
  try {
    const method = request.method;
    if (!['GET','POST'].includes(method)) fail('不支持该请求。',405);
    if (method === 'POST' && !request.headers.get('content-type')?.startsWith('application/json')) fail('请求格式错误。');
    const raw = method === 'POST' ? await request.text() : '{}';
    if (raw.length > 4096) fail('请求过长。',413);
    let body;
    try { body = JSON.parse(raw); } catch { fail('请求格式错误。'); }
    if (!body || typeof body !== 'object') fail('请求格式错误。');
    const url = new URL(request.url);
    const key = request.headers.get('Authorization');
    if (body.action === 'create') {
      const name = nameOf(body);
      await store.purge(Date.now() - ttl);
      for (let attempt = 0; attempt < 10; attempt++) {
        const code = crypto.randomUUID().replaceAll('-','').slice(0,6).toUpperCase();
        const room = { code, phase:'lobby', players:[], round:0, category:'all', used:[], votes:{}, candidates:[], history:[] };
        const player = addPlayer(room, name);
        if (await store.insert(room)) return json({ key:player.key, room:view(room, player) });
      }
      fail('创建房间失败，请重试。',503);
    }
    const code = String(url.searchParams.get('code') || '').toUpperCase();
    if (!/^[0-9A-F]{6}$/.test(code)) fail('请输入 6 位房间码。');
    for (let attempt = 0; attempt < 12; attempt++) {
      const record = await store.get(code);
      if (!record || record.updated < Date.now() - ttl) fail('房间不存在或已过期。',404);
      const room = JSON.parse(record.data);
      if (!room.players.length) fail('房间已关闭。',404);
      if (body.action === 'join') {
        if (!['lobby','result'].includes(room.phase)) fail('这局已经开始。');
        const player = addPlayer(room, nameOf(body));
        if (await store.update(room, record.version)) return json({key:player.key, room:view(room, player)});
        continue;
      }
      const player = room.players.find(entry => entry.key === key);
      if (!player) fail('请先加入房间。',401);
      if (method === 'GET') return json({room:view(room, player)});
      if (body.action === 'leave') {
        if (!['lobby','result'].includes(room.phase)) fail('请等本局结束后退出。');
        if (room.phase === 'result' && player.id === room.undercover) room.undercoverName = player.name;
        room.players = room.players.filter(entry => entry.id !== player.id);
        if (await store.update(room, record.version)) return json({left:true});
        continue;
      }
      play(room, player, body);
      if (await store.update(room, record.version)) return json({room:view(room, player)});
    }
    fail('房间暂时繁忙，请重试。',503);
  } catch (error) {
    if (!error.status) console.error(error);
    return json({error:error.status ? error.message : '服务器暂时无法处理请求。'}, error.status || 500);
  }
}

