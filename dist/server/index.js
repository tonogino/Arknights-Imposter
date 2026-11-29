const assets = {"/":["text/html; charset=utf-8","<!doctype html>\n<html lang=\"zh-CN\">\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<meta name=\"theme-color\" content=\"#101619\">\n<title>罗德岛 · 谁是卧底</title>\n<link rel=\"stylesheet\" href=\"/style.css\">\n<body>\n<header><a href=\"/\" id=\"brand\"><span class=\"mark\">◆</span> 罗德岛<span class=\"dim\"> / </span>联络终端</a><span class=\"status\"><i></i> 联机行动</span></header>\n<main>\n<section class=\"hero\">\n<p class=\"eyebrow\">RHODES ISLAND / PARTY GAME</p>\n<h1>谁是<span>卧底</span></h1>\n<p class=\"subtitle\">一组相近的词，一个混进队伍的卧底。<br>轮流描述，找出拿到不同词的那个人。</p>\n<div class=\"tags\"><span>4–12 人</span><span>1 名卧底</span><span>明日方舟词库</span></div>\n</section>\n<section class=\"console\">\n<div class=\"panel\" id=\"entry\">\n<h2>加入行动</h2>\n<label>你的昵称<input id=\"nickname\" maxlength=\"32\" autocomplete=\"nickname\" placeholder=\"输入昵称\"></label>\n<button id=\"create\" class=\"primary\">创建房间 <span>↗</span></button>\n<div class=\"divider\"><span>或加入好友的房间</span></div>\n<form id=\"join\"><label>房间码<input id=\"code\" minlength=\"6\" maxlength=\"6\" autocomplete=\"off\" placeholder=\"6 位房间码\" required></label><button>加入房间 <span>→</span></button></form>\n</div>\n<div class=\"panel\" id=\"room\" hidden></div>\n<p id=\"notice\" role=\"status\" aria-live=\"polite\"></p>\n</section>\n</main>\n<footer>明日方舟同人小游戏 <span>·</span> 建议搭配语音通话或面对面游玩</footer>\n<script type=\"module\" src=\"/client.js\"></script>\n</body>\n</html>\r\n"],"/style.css":["text/css; charset=utf-8","*{box-sizing:border-box} :root{color-scheme:dark;--bg:#101619;--panel:#182125;--line:#354349;--text:#eff4f0;--muted:#b3c0bd;--lime:#d5f46a} body{margin:0;color:var(--text);background:radial-gradient(ellipse at 20% 34%,#243026 0%,transparent 49%),repeating-linear-gradient(90deg,transparent,transparent 47px,#202a2c 48px),var(--bg);font:16px/1.6 system-ui,\"Microsoft YaHei\",sans-serif;min-height:100vh} header,footer{padding:20px clamp(22px,6vw,92px);display:flex;justify-content:space-between;align-items:center;background:#11191bec;border-bottom:1px solid var(--line);font-size:14px;letter-spacing:.08em} a{color:inherit;text-decoration:none} .mark,.eyebrow,.hero h1 span,.word{color:var(--lime)} .mark{margin-right:8px}.dim,.status,footer{color:var(--muted)} .status i{display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--lime);margin-right:7px} main{display:grid;grid-template-columns:1.1fr 1fr;gap:clamp(28px,7vw,110px);align-items:center;min-height:calc(100vh - 130px);max-width:1360px;margin:auto;padding:55px clamp(22px,6vw,92px)} .eyebrow{font:700 13px ui-monospace,monospace;letter-spacing:.16em} h1{font-size:clamp(60px,8vw,122px);letter-spacing:-.075em;line-height:1.08;margin:18px 0 24px;font-weight:900} .subtitle{font-size:clamp(17px,2vw,22px);color:var(--muted)} .tags{display:flex;gap:8px;flex-wrap:wrap;margin-top:28px} .tags span{border:1px solid #4a5857;padding:4px 10px;font-size:14px;background:#171f20} .panel{background:var(--panel);border:1px solid var(--line);border-top:3px solid var(--lime);padding:clamp(19px,3vw,38px);box-shadow:0 20px 60px #0005} h2{font-size:25px;margin:0 0 22px} label{display:grid;gap:6px;margin:0 0 12px;color:var(--muted);font-size:14px} input,select,button{width:100%;min-height:46px;border:1px solid var(--line);border-radius:0;background:#101719;color:var(--text);font:inherit;padding:8px 12px} button{cursor:pointer;background:#222e32;font-weight:700;text-align:left} button span{float:right} button:hover{border-color:var(--lime)} button:disabled{cursor:default;opacity:.55} .primary{background:var(--lime);color:#182012;border-color:var(--lime)} :focus-visible{outline:2px solid white;outline-offset:3px} .divider{display:flex;align-items:center;gap:10px;margin:21px 0;color:var(--muted);font-size:14px} .divider::before,.divider::after{content:\"\";height:1px;background:var(--line);flex:1} #code{text-transform:uppercase;letter-spacing:.15em} #notice{margin:9px 0 0;color:#ffca9f;font-size:14px;min-height:22px;overflow-wrap:anywhere} .roomhead{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:13px} .roomhead h2{margin:0} .small{width:auto;min-height:36px;font-size:14px} .roster{list-style:none;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(115px,1fr));gap:6px} .roster li{border:1px solid var(--line);padding:5px 8px;overflow-wrap:anywhere}.out{opacity:.53}.card{padding:16px;margin:14px 0;background:#101719;border:1px solid var(--line)}.word{font-size:27px;font-weight:800;overflow-wrap:anywhere}.hint{color:var(--muted);margin:10px 0;font-size:15px}.votes{display:grid;gap:6px}.history{color:var(--muted);font-size:14px;padding-left:22px} .controls{margin-top:12px} footer{border-top:1px solid var(--line);border-bottom:0;justify-content:flex-start;gap:8px;letter-spacing:0} @media(max-width:760px){main{grid-template-columns:1fr;padding-top:32px;gap:26px;min-height:0} .tags{margin-top:16px} h1{margin-bottom:12px} header,footer{padding-block:13px}}\r\n"],"/client.js":["text/javascript; charset=utf-8","const $ = id => document.getElementById(id);\nconst root = $('room');\nconst entry = $('entry');\nconst notice = $('notice');\nconst categories = { all:'混合词库', operators:'仅六星干员', story:'剧情与世界观', gameplay:'玩法与系统' };\nlet session = readSession();\nlet room;\nlet signature = '';\nlet busy = false;\nlet epoch = 0;\nlet category;\nlet revealed = false;\nlet wordRecord = '';\nconst invited = new URL(location.href).searchParams.get('room');\nif (invited) $('code').value = invited;\n\nfunction readSession() {\n  try { return JSON.parse(sessionStorage.getItem('rhodes-room')); } catch { return null; }\n}\n\nfunction element(tag, text, className) {\n  const node = document.createElement(tag);\n  if (text != null) node.textContent = text;\n  if (className) node.className = className;\n  return node;\n}\n\nfunction button(text, execute, className) {\n  const node = element('button',text,className);\n  node.type = 'button';\n  node.addEventListener('click',execute);\n  return node;\n}\n\nfunction inviteLink() {\n  const url = new URL(location.href);\n  url.search = '';\n  url.searchParams.set('room',room.code);\n  return url.href;\n}\n\nasync function copyInvite() {\n  try {\n    await navigator.clipboard.writeText(inviteLink());\n    notice.textContent = '邀请链接已复制。';\n  } catch {\n    prompt('复制邀请链接',inviteLink());\n  }\n}\n\nfunction render(next) {\n  room = next;\n  const nextSignature = JSON.stringify(next);\n  if (signature === nextSignature) return;\n  signature = nextSignature;\n  const nextWordRecord = next.code + ':' + next.word;\n  if (wordRecord !== nextWordRecord || next.phase === 'result') revealed = false;\n  wordRecord = nextWordRecord;\n  entry.hidden = true;\n  root.hidden = false;\n  root.replaceChildren();\n\n  const host = room.host === room.me;\n  const me = room.players.find(player => player.id === room.me);\n  const title = element('div',null,'roomhead');\n  title.append(element('h2','房间 ' + room.code),button('复制邀请',copyInvite,'small'));\n  root.append(title);\n  const roster = element('ul',null,'roster');\n  for (const player of room.players) {\n    const suffix = [player.id === room.me ? '你' : '', player.id === room.host ? '房主' : '', !player.alive ? '出局' : ''].filter(Boolean);\n    roster.append(element('li',player.name + (suffix.length ? ' · ' + suffix.join(' · ') : ''),player.alive ? '' : 'out'));\n  }\n  root.append(roster);\n\n  if (room.phase === 'lobby') {\n    root.append(element('p',room.players.length + ' / 12 人 · 满 4 人可开始','hint'));\n    if (host) startControls('开始游戏');\n  } else if (room.phase === 'result') {\n    const spy = room.players.find(player => player.id === room.result.undercover);\n    const result = element('div',null,'card');\n    result.append(element('div',room.result.winner + '获胜','word'),\n      element('p','卧底：' + spy.name),element('p','平民词：' + room.result.pair[0] + '　／　卧底词：' + room.result.pair[1]));\n    root.append(result);\n    if (host) startControls('再来一局');\n  } else {\n    const card = element('div',null,'card');\n    const word = element('div',revealed ? room.word : '••••••','word');\n    const toggle = button(revealed ? '隐藏我的词' : '查看我的词',() => {\n      revealed = !revealed;\n      word.textContent = revealed ? room.word : '••••••';\n      toggle.textContent = revealed ? '隐藏我的词' : '查看我的词';\n    },'small');\n    card.append(element('div','第 ' + room.round + ' 轮 · ' + categories[room.category],'hint'),word,toggle);\n    root.append(card);\n    if (room.phase === 'describe') {\n      root.append(element('p','按名单顺序轮流描述自己的词，可用语音或当面交流。','hint'));\n      if (host) root.append(button('开始投票',() => action('openVote'),'primary'));\n    } else {\n      const voters = room.players.filter(player => player.alive);\n      const candidates = voters.filter(player => player.id !== room.me && (!room.candidates.length || room.candidates.includes(player.id)));\n      const message = !me.alive ? '你已出局，等待结果。' : room.voted ? '已投票，等待其他玩家。' : '请选择你怀疑的玩家。';\n      root.append(element('p', message + ' ' + room.voteCount + '/' + voters.length,'hint'));\n      if (me.alive && !room.voted) {\n        const options = element('div',null,'votes');\n        for (const player of candidates) options.append(button('投给 ' + player.name,() => action('vote',{target:player.id})));\n        root.append(options);\n      }\n    }\n  }\n\n  if (room.history.length) {\n    const history = element('ul',null,'history');\n    for (const line of room.history.slice(0,4)) history.append(element('li',line));\n    root.append(history);\n  }\n  const controls = element('div',null,'controls');\n  controls.append(button('返回首页',reset,'small'));\n  root.append(controls);\n}\n\nfunction startControls(label) {\n  const field = element('label','词库');\n  const select = element('select');\n  for (const [value,name] of Object.entries(categories)) {\n    const option = element('option',name);\n    option.value = value;\n    select.append(option);\n  }\n  select.value = category || room.category;\n  select.onchange = () => { category = select.value; };\n  field.append(select);\n  const start = button(label,() => action('start',{category:select.value}),'primary');\n  start.disabled = room.players.length < 4;\n  root.append(field,start);\n}\n\nfunction reset() {\n  epoch++;\n  session = null;\n  room = null;\n  category = undefined;\n  signature = '';\n  wordRecord = '';\n  revealed = false;\n  sessionStorage.removeItem('rhodes-room');\n  root.hidden = true;\n  entry.hidden = false;\n  notice.textContent = '';\n  history.replaceState(null,'',location.pathname);\n}\n\nasync function send(body, code) {\n  const headers = {};\n  if (session) headers.Authorization = session.key;\n  const options = {headers, signal:AbortSignal.timeout(6000)};\n  if (body) {\n    headers['Content-Type'] = 'application/json';\n    options.method = 'POST';\n    options.body = JSON.stringify(body);\n  }\n  const response = await fetch('/api?code=' + encodeURIComponent(code || ''),options);\n  const data = await response.json();\n  if (!response.ok) throw Object.assign(new Error(data.error),{status:response.status});\n  return data;\n}\n\nasync function action(command, fields = {}) {\n  if (busy) return;\n  busy = true;\n  const generation = ++epoch;\n  notice.textContent = '';\n  try {\n    const code = session?.code || $('code').value.trim().toUpperCase();\n    const data = await send({action:command,...fields},code);\n    if (generation !== epoch) return;\n    if (data.key) {\n      session = {key:data.key,code:data.room.code};\n      sessionStorage.setItem('rhodes-room',JSON.stringify(session));\n      history.replaceState(null,'',location.pathname + '?room=' + session.code);\n    }\n    render(data.room);\n  } catch (error) {\n    if (generation === epoch) notice.textContent = error.status ? error.message : '连接失败，请重试。';\n  } finally {\n    busy = false;\n  }\n}\n\n$('brand').onclick = event => { event.preventDefault(); reset(); };\n$('create').onclick = () => action('create',{name:$('nickname').value});\n$('join').onsubmit = event => { event.preventDefault(); action('join',{name:$('nickname').value}); };\n\nif (invited && session && session.code !== invited.toUpperCase()) session = null;\nasync function poll() {\n  if (session && !busy) {\n    const generation = epoch;\n    try {\n      const data = await send(null,session.code);\n      if (generation === epoch) render(data.room);\n    } catch (error) {\n      if (generation === epoch && [401,404].includes(error.status)) {\n        reset();\n        notice.textContent = error.message;\n      }\n    }\n  }\n  setTimeout(poll,1200);\n}\npoll();\r\n"]};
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
}

function settle(room) {
  const counts = new Map();
  for (const target of Object.values(room.votes)) counts.set(target, (counts.get(target) || 0) + 1);
  const highest = Math.max(...counts.values());
  const leaders = [...counts].filter(([, count]) => count === highest).map(([id]) => id);
  room.votes = {};
  if (leaders.length > 1) {
    room.candidates = leaders;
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
    candidates: room.candidates, voted: Boolean(room.votes[player.id]),
    voteCount: Object.keys(room.votes).length,
    result: room.phase === 'result' ? { winner: room.winner, pair: room.pair, undercover: room.undercover } : null,
  };
}

function play(room, player, body) {
  const {action} = body;
  if (action === 'vote') {
    if (room.phase !== 'vote' || !player.alive || room.votes[player.id]) fail('当前无法投票。');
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
    room.phase = 'vote';
  } else {
    fail('当前阶段无法执行此操作。');
  }
}

const ttl = 12 * 60 * 60 * 1000;
const json = (body, status = 200) => Response.json(body, {status, headers: {'Cache-Control':'no-store'}});

async function api(request, store) {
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
      if (body.action === 'join') {
        if (room.phase !== 'lobby') fail('这局已经开始。');
        const player = addPlayer(room, nameOf(body));
        if (await store.update(room, record.version)) return json({key:player.key, room:view(room, player)});
        continue;
      }
      const player = room.players.find(entry => entry.key === key);
      if (!player) fail('请先加入房间。',401);
      if (method === 'GET') return json({room:view(room, player)});
      play(room, player, body);
      if (await store.update(room, record.version)) return json({room:view(room, player)});
    }
    fail('房间暂时繁忙，请重试。',503);
  } catch (error) {
    if (!error.status) console.error(error);
    return json({error:error.status ? error.message : '服务器暂时无法处理请求。'}, error.status || 500);
  }
}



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
