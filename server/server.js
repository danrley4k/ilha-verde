/* Servidor online da Última Caçada — etapas 1 e 2: jogadores, chat e animais.
   O servidor é quem manda: limita a velocidade, confere o tamanho do mapa e só manda a cada jogador quem está por perto. */
import { WebSocketServer } from 'ws';
import http from 'node:http';
import { initFish, stepFish, nearFish } from './fish.js';
import { W, H, MAPID, initAnimals, stepAnimals, nearAnimals, hitAnimal, dumpAnimals, cut, cutTree, regrow, obj, blocked } from './animals.js';
import { load, save, where } from './store.js';

const PORT = +process.env.PORT || 8787;
const MAX = +process.env.MAX_PLAYERS || 60;
const T = 64;                               // bloco de 64 px; o mapa (160x160) vem de animals.js, igual ao jogo
const SPEED_MAX = 260;                      // px/s (correndo ~130; folga para lag)
const TICK = 100;                           // ms: 10 envios por segundo
const NEAR = 2600;                          // px: só vê quem está até aqui

const SRV0 = Date.now();                    // hora de partida do servidor: os carimbos de tempo são relativos a ela
const players = new Map();                  // id -> jogador
const metr = { sum: 0, n: 0, max: 0, bytes: 0, t0: Date.now() };   // medidor: tempo de cada ciclo e bytes enviados (zera a cada leitura do health)
const store = load(), profiles = store.players;   // código do aparelho -> perfil salvo
const sameMap = store.map === MAPID;   // mapa mudou: árvores cortadas e bichos antigos não valem
if (sameMap) for (const [k, t] of store.cut) cut.set(k, t);
const ITEMS = ['wood', 'fiber', 'apple', 'meat', 'leather'];
const cleanInv = i => { const o = {}; for (const k of ITEMS) o[k] = Math.floor(num(i && i[k], 0, 999, k === 'apple' ? 3 : 0)); return o; };
function flush() {   // grava árvores cortadas e todos os perfis (os de quem está online vêm do estado atual)
  for (const p of players.values()) if (p.tok) profiles[p.tok] = { name: p.name, x: Math.round(p.x), y: Math.round(p.y), hp: p.hp, food: p.food, wat: p.wat, inv: p.inv, ts: Date.now() };
  try { save({ map: MAPID, cut: [...cut.entries()], players: profiles, animals: dumpAnimals() }); } catch (e) { console.log('erro ao salvar', e.message); }
}
let nextId = 1;

const http_ = http.createServer((req, res) => {   // o hospedeiro usa isto para saber que está vivo
  res.writeHead(200, { 'content-type': 'application/json', 'access-control-allow-origin': '*' });
  res.end(JSON.stringify({ ok: true, jogadores: players.size, max: MAX, ciclo_ms: +(metr.sum / Math.max(1, metr.n)).toFixed(2), pico_ms: +metr.max.toFixed(1), bytes_s: Math.round(metr.bytes / Math.max(1, (Date.now() - metr.t0) / 1000)) }));
  metr.sum = 0; metr.n = 0; metr.max = 0; metr.bytes = 0; metr.t0 = Date.now();
});
const wss = new WebSocketServer({ server: http_, maxPayload: 4096 });

const clean = (s, n) => String(s ?? '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, n);
const num = (v, lo, hi, d) => { v = +v; return Number.isFinite(v) ? Math.max(lo, Math.min(hi, v)) : d; };
const send = (p, o) => { if (p.ws.readyState === 1) { const s = JSON.stringify(o); metr.bytes += s.length; p.ws.send(s); } };
const all = o => { for (const p of players.values()) send(p, o); };
const stat = (p, extra) => send(p, { t: 'st', hp: Math.round(p.hp * 10) / 10, food: Math.round(p.food * 10) / 10, wat: Math.round(p.wat * 10) / 10, ...extra });
const SPAWN = [1037, 1658];   // praia do oeste, perto da jangada
function hurt(p, d, by) {   // tira vida; se zerar, quem morreu volta ao centro e todos veem no chat
  p.hp -= d;
  if (p.hp > 0) { stat(p); return; }
  p.hp = 60; p.food = Math.max(p.food, 50); p.wat = Math.max(p.wat, 50); p.x = SPAWN[0]; p.y = SPAWN[1]; p.grace = Date.now() + 5000; p.last = Date.now();
  send(p, { t: 'rs', x: p.x, y: p.y }); stat(p);
  all({ t: 'c', n: '☠', m: by ? `${by.name} derrotou ${p.name}` : `${p.name} não resistiu` });
}
const DMG = [14, 12, 24, 18, 16, 5, 6];   // dano por arma, na ordem do jogo: machado, picareta, lança, facão, arco, tocha, mãos
const dmgOf = p => DMG[+p.wp] ?? 6;
const USE = { meat: ['food', 28], apple: ['food', 10], drink: ['wat', 15], heal: ['hp', 10] };

wss.on('connection', ws => {
  let me = null;
  ws.isAlive = true; ws.on('pong', () => { ws.isAlive = true; });
  ws.on('message', buf => {
    const nowM = Date.now(); if (nowM - (ws.mt || 0) > 1000) { ws.mt = nowM; ws.mc = 0; } if (++ws.mc > 60) return;   // no máximo 60 mensagens por segundo por conexão
    let m; try { m = JSON.parse(buf); } catch { return; }
    if (!me) {
      if (m.t !== 'join') return;
      if (players.size >= MAX) { ws.send(JSON.stringify({ t: 'full' })); ws.close(); return; }
      const tok = /^[a-zA-Z0-9]{16,64}$/.test(String(m.tok || '')) ? String(m.tok) : '';
      if (tok) for (const p of players.values()) if (p.tok === tok) { p.tok = ''; send(p, { t: 'kick' }); p.ws.close(); players.delete(p.id); for (const q of players.values()) send(q, { t: 'l', id: p.id }); }   // mesmo aparelho entrando de novo: derruba a conexão antiga
      let name = clean(m.name, 16) || 'Sobrevivente'; const base = name; let k = 2;
      while ([...players.values()].some(p => p.name.toLowerCase() === name.toLowerCase())) name = base + k++;
      me = { id: nextId++, ws, name, x: num(m.x, T * 2, (W - 2) * T, SPAWN[0]), y: num(m.y, T * 2, (H - 2) * T, SPAWN[1]), dn: 2, mv: 0, run: 0, inW: 0, wp: 'hm', act: null, last: Date.now(), msgs: [], grace: Date.now() + 20000, hitT: 0, useAt: {}, hp: num(m.hp, 1, 100, 100), food: num(m.food, 0, 100, 100), wat: num(m.wat, 0, 100, 100), warn: 0, tok, inv: cleanInv(m.inv) };
      const pr = tok && profiles[tok];
      if (pr) {   // aparelho conhecido: volta do jeito que saiu
        me.x = num(pr.x, T * 2, (W - 2) * T, SPAWN[0]); me.y = num(pr.y, T * 2, (H - 2) * T, SPAWN[1]); if (blocked(me.x, me.y)) { me.x = SPAWN[0]; me.y = SPAWN[1]; }
        me.hp = pr.hp > 0 ? num(pr.hp, 1, 100, 100) : 40; me.food = num(pr.food, 0, 100, 100); me.wat = num(pr.wat, 0, 100, 100); me.inv = cleanInv(pr.inv);
      }
      players.set(me.id, me);
      send(me, { t: 'welcome', id: me.id, name, online: players.size });
      send(me, { t: 'trees', g: [...cut.keys()] }); stat(me); send(me, { t: 'inv', ...me.inv }); if (pr) send(me, { t: 'pos', x: me.x, y: me.y });
      for (const p of players.values()) if (p !== me) send(p, { t: 'j', id: me.id, name: me.name });
      for (const p of players.values()) if (p !== me) send(me, { t: 'j', id: p.id, name: p.name });
      console.log(`+ ${name} (${players.size} online)`);
      return;
    }
    if (m.t === 's') {   // estado do jogador
      const now = Date.now(), dt = Math.max(.02, Math.min(1, (now - me.last) / 1000)); me.last = now;
      let x = num(m.x, T * 2, (W - 2) * T, me.x), y = num(m.y, T * 2, (H - 2) * T, me.y);
      const d = Math.hypot(x - me.x, y - me.y), lim = SPEED_MAX * dt + 8;
      if (d > lim) { x = me.x + (x - me.x) / d * lim; y = me.y + (y - me.y) / d * lim; }   // não deixa teleportar
      me.at = now; me.x = x; me.y = y; me.dn = num(m.dn, 0, 7, me.dn) | 0; me.mv = m.mv ? 1 : 0; me.run = m.run ? 1 : 0; me.inW = m.inW ? 1 : 0;
      me.wp = clean(m.wp, 20) || 'hm';
      const a = m.a; me.act = a && typeof a === 'object' ? { set: clean(a.set, 20), an: clean(a.an, 20), t: num(a.t, 0, 60, 0), n: num(a.n, 1, 64, 8) | 0, f: num(a.f, 1, 60, 12), loop: a.loop ? 1 : 0 } : null;
    } else if (m.t === 'h') {   // golpe num bicho (confere distância e ritmo)
      const now = Date.now(); if (now - me.hitT < 250) return; me.hitT = now;
      const r = hitAnimal(me, m.id | 0, dmgOf(me)); if (r && r.morreu) { me.inv.meat = Math.min(999, me.inv.meat + r.carne); me.inv.leather = Math.min(999, me.inv.leather + r.couro); send(me, { t: 'k', nm: r.nm, carne: r.carne, couro: r.couro }); send(me, { t: 'inv', ...me.inv }); }
    } else if (m.t === 'pg') {   // medidor de ping: devolve na hora
      send(me, { t: 'pg', n: m.n });
    } else if (m.t === 'x') {   // cortou árvore/moita
      const nowX = Date.now(); if (nowX - (me.cutT || 0) < 400) return; me.cutT = nowX;   // um corte a cada 0,4 s
      const k = m.k | 0, r = cutTree(me, k);
      if (r === 1) { all({ t: 'tg', k, g: 1 }); if (obj(Math.floor(k / 100000), k % 100000) === 1) me.inv.wood = Math.min(999, me.inv.wood + 2); else me.inv.fiber = Math.min(999, me.inv.fiber + 1); } else send(me, { t: 'tg', k, g: r === 2 ? 1 : 0 });
      send(me, { t: 'inv', ...me.inv });
    } else if (m.t === 'pp') {   // golpe em outro jogador
      const now = Date.now(); if (now - me.hitT < 250) return; me.hitT = now;
      const v = players.get(m.id | 0); if (!v || v === me || now < v.grace) return;
      if (Math.hypot(v.x - me.x, v.y - me.y) > 170) return;
      const d = dmgOf(me); send(v, { t: 'pd', d, n: me.name }); hurt(v, d, me);
    } else if (m.t === 'u') {   // comer, beber, curar
      const now = Date.now(), u = USE[m.k]; if (!u) return;
      const wait = m.k === 'heal' ? 20000 : m.k === 'drink' && !me.inW ? 20000 : 700;   // bandagem e cantil têm espera; beber na água é livre
      if (now - (me.useAt[m.k] || 0) < wait) { stat(me); return; } me.useAt[m.k] = now;
      if ((m.k === 'meat' || m.k === 'apple') && me.inv[m.k] <= 0) { send(me, { t: 'inv', ...me.inv }); stat(me); return; }   // sem o item: recusa e corrige o celular
      if (m.k === 'meat' || m.k === 'apple') { me.inv[m.k]--; send(me, { t: 'inv', ...me.inv }); }
      me[u[0]] = Math.min(100, me[u[0]] + u[1]); stat(me);
    } else if (m.t === 'c') {   // chat (no máximo 4 mensagens a cada 5 s)
      const now = Date.now(); me.msgs = me.msgs.filter(t => now - t < 5000); if (me.msgs.length >= 4) return; me.msgs.push(now);
      const txt = clean(m.m, 120); if (!txt) return;
      for (const p of players.values()) send(p, { t: 'c', n: me.name, m: txt });
    }
  });
  ws.on('close', () => {
    if (!me) return; players.delete(me.id); if (me.tok) { profiles[me.tok] = { name: me.name, x: Math.round(me.x), y: Math.round(me.y), hp: me.hp, food: me.food, wat: me.wat, inv: me.inv, ts: Date.now() }; }
    for (const p of players.values()) send(p, { t: 'l', id: me.id });
    console.log(`- ${me.name} (${players.size} online)`);
  });
  ws.on('error', () => {});
});

console.log(`Peixes: ${initFish()}`);
console.log(`Animais: ${initAnimals(sameMap ? store.animals : null)}${sameMap && store.animals && store.animals.a ? ' (do salvamento)' : ''}`);
let lastA = Date.now(), tk = 0;
setInterval(() => {   // a cada TICK: move os bichos e manda a cada um os jogadores e bichos que estão perto
  const tm0 = performance.now(); tk++; const list = [...players.values()], nowA = Date.now(), dtA = Math.min(.5, (nowA - lastA) / 1000); lastA = nowA;
  stepAnimals(dtA, list, send); stepFish(dtA, list);
  for (const me of list) {
    const out = [];
    for (const p of list) {
      if (p === me) continue;
      if (Math.abs(p.x - me.x) > NEAR || Math.abs(p.y - me.y) > NEAR) continue;
      out.push([p.id, Math.round(p.x * 10) / 10, Math.round(p.y * 10) / 10, p.dn, p.mv, p.run, p.inW, p.wp, p.act, Math.round((p.at || nowA) - SRV0)]);
    }
    send(me, { t: 'p', ts: nowA - SRV0, p: out });
    if (tk % 2 === 0) send(me, { t: 'a', ts: nowA - SRV0, a: nearAnimals(me) });
    if (tk % 2 === 1) send(me, { t: 'f', ts: nowA - SRV0, f: nearFish(me) });   // peixes: também 5 por segundo, alternando com os bichos   // bichos andam devagar: 5 envios por segundo bastam e economizam internet
  }
  const d = performance.now() - tm0; metr.sum += d; metr.n++; if (d > metr.max) metr.max = d;
}, TICK);

setInterval(() => {   // 1 vez por segundo: fome, sede e vida de cada jogador (mesmas contas do jogo)
  const now = Date.now();
  for (const p of players.values()) {
    p.food = Math.max(0, p.food - .07); p.wat = Math.max(0, p.wat - .11); let extra;
    if (p.food <= 0 || p.wat <= 0) {
      p.hp = Math.max(0, p.hp - (p.food <= 0 && p.wat <= 0 ? 1.2 : .6));
      if (now - p.warn > 20000) { p.warn = now; extra = { w: p.wat <= 0 ? 2 : 1 }; }
    } else if (p.food > 30 && p.wat > 30 && p.hp < 100) p.hp = Math.min(100, p.hp + .25);
    if (p.hp <= 0) { p.hp = 40; p.food = 50; p.wat = 50; extra = { f: 1 }; }
    stat(p, extra);
  }
  regrow(all);
}, 1000);

setInterval(() => {   // derruba quem sumiu (sem resposta por 20 s)
  for (const p of players.values()) { if (!p.ws.isAlive) { p.ws.terminate(); continue; } p.ws.isAlive = false; try { p.ws.ping(); } catch {} }
}, 10000);

setInterval(flush, 10000);
for (const sg of ['SIGTERM', 'SIGINT']) process.on(sg, () => { flush(); process.exit(0); });
console.log(`Salvamento em ${where} (${Object.keys(profiles).length} perfis, ${cut.size} árvores cortadas)`);
http_.listen(PORT, () => console.log(`Servidor da Última Caçada na porta ${PORT}`));
