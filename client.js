const $ = id => document.getElementById(id);
const root = $('room');
const entry = $('entry');
const notice = $('notice');
const categories = { all:'混合词库', operators:'仅六星干员', story:'剧情与世界观', gameplay:'玩法与系统' };
let session = readSession();
let room;
let signature = '';
let busy = false;
let offline = false;
let epoch = 0;
let category;
let revealed = false;
let wordRecord = '';
const invited = new URL(location.href).searchParams.get('room');
if (invited) $('code').value = invited;

function readSession() {
  try { return JSON.parse(sessionStorage.getItem('rhodes-room')); } catch { return null; }
}

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text != null) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function button(text, execute, className) {
  const node = element('button',text,className);
  node.type = 'button';
  node.addEventListener('click',execute);
  return node;
}

function inviteLink() {
  const url = new URL(location.href);
  url.search = '';
  url.searchParams.set('room',room.code);
  return url.href;
}

async function copyInvite() {
  try {
    await navigator.clipboard.writeText(inviteLink());
    notice.textContent = '邀请链接已复制。';
  } catch {
    prompt('复制邀请链接',inviteLink());
  }
}

function render(next) {
  room = next;
  const nextSignature = JSON.stringify(next);
  if (signature === nextSignature) return;
  signature = nextSignature;
  const nextWordRecord = next.code + ':' + next.word;
  if (wordRecord !== nextWordRecord || next.phase === 'result') revealed = false;
  wordRecord = nextWordRecord;
  entry.hidden = true;
  root.hidden = false;
  root.replaceChildren();

  const host = room.host === room.me;
  const me = room.players.find(player => player.id === room.me);
  const title = element('div',null,'roomhead');
  title.append(element('h2','房间 ' + room.code),button('复制邀请',copyInvite,'small'));
  root.append(title);
  const roster = element('ul',null,'roster');
  for (const player of room.players) {
    const suffix = [player.id === room.me ? '你' : '', player.id === room.host ? '房主' : '', !player.alive ? '出局' : ''].filter(Boolean);
    roster.append(element('li',player.name + (suffix.length ? ' · ' + suffix.join(' · ') : ''),player.alive ? '' : 'out'));
  }
  root.append(roster);

  if (room.phase === 'lobby') {
    root.append(element('p',room.players.length + ' / 12 人 · 满 4 人可开始','hint'));
    if (host) startControls('开始游戏');
  } else if (room.phase === 'result') {
    const result = element('div',null,'card');
    result.append(element('div',room.result.winner + '获胜','word'),
      element('p','卧底：' + room.result.undercoverName),element('p','平民词：' + room.result.pair[0] + '　／　卧底词：' + room.result.pair[1]));
    root.append(result);
    if (host) startControls('再来一局');
  } else {
    const card = element('div',null,'card');
    const word = element('div',revealed ? room.word : '••••••','word');
    const toggle = button(revealed ? '隐藏我的词' : '查看我的词',() => {
      revealed = !revealed;
      word.textContent = revealed ? room.word : '••••••';
      toggle.textContent = revealed ? '隐藏我的词' : '查看我的词';
    },'small');
    card.append(element('div','第 ' + room.round + ' 轮 · ' + categories[room.category],'hint'),word,toggle);
    root.append(card);
    if (room.phase === 'describe') {
      root.append(element('p','按名单顺序轮流描述自己的词，可用语音或当面交流。','hint'));
      if (host) root.append(button('开始投票',() => action('openVote'),'primary'));
    } else {
      const voters = room.players.filter(player => player.alive);
      const candidates = voters.filter(player => player.id !== room.me && (!room.candidates.length || room.candidates.includes(player.id)));
      const message = !me.alive ? '你已出局，等待结果。' : room.voted ? '已投票，等待其他玩家。' : '请选择你怀疑的玩家。';
      root.append(element('p', message + ' ' + room.voteCount + '/' + voters.length,'hint'));
      if (me.alive && !room.voted) {
        const ballot = room.ballot;
        const options = element('div',null,'votes');
        for (const player of candidates) options.append(button('投给 ' + player.name,() => action('vote',{target:player.id,ballot})));
        root.append(options);
      }
    }
  }

  if (room.history.length) {
    const history = element('ul',null,'history');
    for (const line of room.history.slice(0,4)) history.append(element('li',line));
    root.append(history);
  }
  const controls = element('div',null,'controls');
  if (['lobby','result'].includes(room.phase)) {
    controls.append(button('退出房间',() => action('leave'),'small'));
  }
  root.append(controls);
}

function startControls(label) {
  const field = element('label','词库');
  const select = element('select');
  for (const [value,name] of Object.entries(categories)) {
    const option = element('option',name);
    option.value = value;
    select.append(option);
  }
  select.value = category || room.category;
  select.onchange = () => { category = select.value; };
  field.append(select);
  const start = button(label,() => action('start',{category:select.value}),'primary');
  start.disabled = room.players.length < 4;
  root.append(field,start);
}

function reset() {
  epoch++;
  session = null;
  offline = false;
  room = null;
  category = undefined;
  signature = '';
  wordRecord = '';
  revealed = false;
  sessionStorage.removeItem('rhodes-room');
  root.hidden = true;
  entry.hidden = false;
  notice.textContent = '';
  history.replaceState(null,'',location.pathname);
}

async function send(body, code) {
  const headers = {};
  if (session) headers.Authorization = session.key;
  const options = {headers, signal:AbortSignal.timeout(6000)};
  if (body) {
    headers['Content-Type'] = 'application/json';
    options.method = 'POST';
    options.body = JSON.stringify(body);
  }
  const response = await fetch('/api?code=' + encodeURIComponent(code || ''),options);
  const data = await response.json();
  if (!response.ok) throw Object.assign(new Error(data.error),{status:response.status});
  return data;
}

async function action(command, fields = {}) {
  if (busy) return;
  busy = true;
  const generation = ++epoch;
  notice.textContent = '';
  try {
    const code = session?.code || $('code').value.trim().toUpperCase();
    const data = await send({action:command,...fields},code);
    if (generation !== epoch) return;
    if (data.key) {
      session = {key:data.key,code:data.room.code};
      sessionStorage.setItem('rhodes-room',JSON.stringify(session));
      history.replaceState(null,'',location.pathname + '?room=' + session.code);
    }
    if (data.left) reset();
    else render(data.room);
  } catch (error) {
    if (generation === epoch) notice.textContent = error.status ? error.message : '连接失败，请重试。';
  } finally {
    busy = false;
  }
}

$('brand').onclick = event => {
  event.preventDefault();
  if (!session) return;
  if (['lobby','result'].includes(room?.phase)) action('leave');
  else notice.textContent = '请等本局结束后退出。';
};
$('create').onclick = () => action('create',{name:$('nickname').value});
$('join').onsubmit = event => { event.preventDefault(); action('join',{name:$('nickname').value}); };

if (invited && session && session.code !== invited.toUpperCase()) session = null;
async function poll() {
  if (session && !busy) {
    const generation = epoch;
    try {
      const data = await send(null,session.code);
      if (generation === epoch) {
        if (offline) notice.textContent = '';
        offline = false;
        render(data.room);
      }
    } catch (error) {
      if (generation !== epoch) {
        setTimeout(poll,1200);
        return;
      }
      if ([401,404].includes(error.status)) {
        reset();
        notice.textContent = error.message;
      } else {
        offline = true;
        notice.textContent = '连接中断，正在重连…';
      }
    }
  }
  setTimeout(poll,1200);
}
poll();
