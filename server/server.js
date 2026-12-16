/* Servidor online da Última Caçada — etapas 1 e 2: jogadores, chat e animais.
   O servidor é quem manda: limita a velocidade, confere o tamanho do mapa e só manda a cada jogador quem está por perto. */
import { WebSocketServer } from 'ws';
import http from 'node:http';
import { W, H, initAnimals, stepAnimals, nearAnimals, hitAnimal } from './animals.js';

const PORT = +process.env.PORT || 8787;
const MAX = +process.env.MAX_PLAYERS || 60;
const T = 64;                               // bloco de 64 px; o mapa (160x160) vem de animals.js, igual ao jogo
const SPEED_MAX = 260;                      // px/s (correndo ~130; folga para lag)
const TICK = 100;                           // ms: 10 envios por segundo
const NEAR = 2600;                          // px: só vê quem está até aqui

const players = new Map();                  // id -> jogador
let nextId = 1;

const http_ = http.createServer((req, res) => {   // o hospedeiro usa isto para saber que está vivo
  res.writeHead(200, { 'content-type': 'application/json', 'access-control-allow-origin': '*' });
  res.end(JSON.stringify({ ok: true, jogadores: players.size, max: MAX }));
});
const wss = new WebSocketServer({ server: http_, maxPayload: 4096 });

const clean = (s, n) => String(s ?? '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, n);
const num = (v, lo, hi, d) => { v = +v; return Number.isFinite(v) ? Math.max(lo, Math.min(hi, v)) : d; };
const send = (p, o) => { if (p.ws.readyState === 1) p.ws.send(JSON.stringify(o)); };

wss.on('connection', ws => {
  let me = null;
  ws.isAlive = true; ws.on('pong', () => { ws.isAlive = true; });
  ws.on('message', buf => {
    let m; try { m = JSON.parse(buf); } catch { return; }
    if (!me) {
      if (m.t !== 'join') return;
      if (players.size >= MAX) { ws.send(JSON.stringify({ t: 'full' })); ws.close(); return; }
      let name = clean(m.name, 16) || 'Sobrevivente'; const base = name; let k = 2;
      while ([...players.values()].some(p => p.name.toLowerCase() === name.toLowerCase())) name = base + k++;
      me = { id: nextId++, ws, name, x: num(m.x, T * 2, (W - 2) * T, W * T / 2), y: num(m.y, T * 2, (H - 2) * T, H * T / 2), dn: 2, mv: 0, run: 0, inW: 0, wp: 'hm', act: null, last: Date.now(), msgs: [], grace: Date.now() + 20000, hitT: 0 };
      players.set(me.id, me);
      send(me, { t: 'welcome', id: me.id, name, online: players.size });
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
      me.x = x; me.y = y; me.dn = num(m.dn, 0, 7, me.dn) | 0; me.mv = m.mv ? 1 : 0; me.run = m.run ? 1 : 0; me.inW = m.inW ? 1 : 0;
      me.wp = clean(m.wp, 20) || 'hm';
      const a = m.a; me.act = a && typeof a === 'object' ? { set: clean(a.set, 20), an: clean(a.an, 20), t: num(a.t, 0, 60, 0), n: num(a.n, 1, 64, 8) | 0, f: num(a.f, 1, 60, 12), loop: a.loop ? 1 : 0 } : null;
    } else if (m.t === 'h') {   // golpe num bicho (confere distância e ritmo)
      const now = Date.now(); if (now - me.hitT < 250) return; me.hitT = now;
      const r = hitAnimal(me, m.id | 0, m.dmg); if (r && r.morreu) send(me, { t: 'k', nm: r.nm, carne: r.carne, couro: r.couro });
    } else if (m.t === 'c') {   // chat (no máximo 4 mensagens a cada 5 s)
      const now = Date.now(); me.msgs = me.msgs.filter(t => now - t < 5000); if (me.msgs.length >= 4) return; me.msgs.push(now);
      const txt = clean(m.m, 120); if (!txt) return;
      for (const p of players.values()) send(p, { t: 'c', n: me.name, m: txt });
    }
  });
  ws.on('close', () => {
    if (!me) return; players.delete(me.id);
    for (const p of players.values()) send(p, { t: 'l', id: me.id });
    console.log(`- ${me.name} (${players.size} online)`);
  });
  ws.on('error', () => {});
});

console.log(`Animais: ${initAnimals()}`);
let lastA = Date.now();
setInterval(() => {   // a cada TICK: move os bichos e manda a cada um os jogadores e bichos que estão perto
  const list = [...players.values()], nowA = Date.now(), dtA = Math.min(.5, (nowA - lastA) / 1000); lastA = nowA;
  stepAnimals(dtA, list, send);
  for (const me of list) {
    const out = [];
    for (const p of list) {
      if (p === me) continue;
      if (Math.abs(p.x - me.x) > NEAR || Math.abs(p.y - me.y) > NEAR) continue;
      out.push([p.id, Math.round(p.x * 10) / 10, Math.round(p.y * 10) / 10, p.dn, p.mv, p.run, p.inW, p.wp, p.act]);
    }
    send(me, { t: 'p', p: out });
    send(me, { t: 'a', a: nearAnimals(me) });
  }
}, TICK);

setInterval(() => {   // derruba quem sumiu (sem resposta por 20 s)
  for (const p of players.values()) { if (!p.ws.isAlive) { p.ws.terminate(); continue; } p.ws.isAlive = false; try { p.ws.ping(); } catch {} }
}, 10000);

http_.listen(PORT, () => console.log(`Servidor da Última Caçada na porta ${PORT}`));
