/* Mudas e cocô. Fruto esquecido no chão ou semente que o bicho espalhou pode virar muda; a muda cresce sozinha (muda -> jovem -> árvore adulta). */
import { treeList, blocked } from './animals.js';

const DUNG_LIFE = 360000, SPROUT_MIN = 60000, SPROUT_MAX = 120000, MAXD = 40, MAXS = 80, SPACE = 70;   // cocô some em 6 min; pode brotar entre 1 e 2 min
export const GROW_MS = 2160000;   // 1,5 dia do jogo (36 min) até virar árvore adulta; metade disso é "muda", o resto "jovem" (o cliente calcula pela idade)
const SHRUBS = new Set(['aveleira', 'amoreira', 'azevinho']);   // semente de moita nasce moita (fibra), não árvore
export const saps = new Map(), dung = new Map();
let ALL = null, sid = 0, did = 0;
export const setFloraAll = f => { ALL = f; };

export const loadSaps = list => { for (const q of list || []) { saps.set(q[0], { id: q[0], sp: q[1], x: q[2], y: q[3], t0: q[4], hits: 0 }); if (q[0] > sid) sid = q[0]; } };
export const dumpSaps = () => [...saps.values()].map(s => [s.id, s.sp, s.x, s.y, s.t0]);
const pubS = (s, now) => [s.id, s.sp, s.x, s.y, now - s.t0];
export const sapsFor = now => [...saps.values()].map(s => pubS(s, now));
export const dungFor = () => [...dung.values()].map(d => [d.id, d.sp, d.x, d.y]);

function okSpot(x, y) {
  if (blocked(x, y) || blocked(x - 24, y) || blocked(x + 24, y) || blocked(x, y - 24) || blocked(x, y + 24)) return false;
  for (const t of treeList()) if (Math.hypot(t[2] - x, t[3] - y) < SPACE) return false;
  for (const s of saps.values()) if (Math.hypot(s.x - x, s.y - y) < SPACE) return false;
  return true;
}
export function makeSap(x, y, sp, now = Date.now()) {
  if (saps.size >= MAXS || !okSpot(x, y)) return false;
  const s = { id: ++sid, sp, x: Math.round(x), y: Math.round(y), t0: now, hits: 0 }; saps.set(s.id, s);
  if (ALL) ALL({ t: 'sp', s: [pubS(s, now)] }); return true;
}
/* fruto que ninguém pegou nem comeu: 15% das nozes/castanhas e 8% das pinhas viram muda onde caíram */
export function fruitExpired(f) { if (Math.random() < (f.it ? .15 : .08)) makeSap(f.x, f.y, f.sp); }
/* bicho que comeu fruto solta a semente depois. Esquilo enterra (muda direto); os outros deixam cocô */
export function drop(x, y, sp, nm) {
  if (nm === 'esquilo' && Math.random() < .5) { if (makeSap(x + (Math.random() - .5) * 60, y + (Math.random() - .5) * 40, sp)) return; }
  if (dung.size >= MAXD) { const k = dung.keys().next().value; dung.delete(k); if (ALL) ALL({ t: 'dgx', i: k }); }
  const d = { id: ++did, sp, x: Math.round(x), y: Math.round(y), t0: Date.now(), sprout: Date.now() + SPROUT_MIN + Math.random() * (SPROUT_MAX - SPROUT_MIN) };
  dung.set(d.id, d); if (ALL) ALL({ t: 'dg', d: [[d.id, d.sp, d.x, d.y]] });
}
export function stepFlora(now) {
  for (const [id, d] of dung) {
    if (now > d.sprout && !d.tried) { d.tried = 1; if (Math.random() < .4 && makeSap(d.x, d.y, d.sp, now)) { dung.delete(id); if (ALL) ALL({ t: 'dgx', i: id }); continue; } }
    if (now - d.t0 > DUNG_LIFE) { dung.delete(id); if (ALL) ALL({ t: 'dgx', i: id }); }
  }
}
/* jogador cortou a muda/árvore: muda e jovem caem em 1 golpe (fibra); adulta leva 5 (madeira e fibra) */
export function chopSap(me, id, now, send, all) {
  const s = saps.get(id | 0); if (!s || Math.abs(s.x - me.x) > 90 || Math.abs(s.y - me.y) > 90) return;
  const adult = now - s.t0 >= GROW_MS; if (adult && ++s.hits < 5) { send(me, { t: 'xh', i: s.id, h: s.hits }); return; }
  saps.delete(s.id); const g = adult && !SHRUBS.has(s.sp) ? { wood: 3, fiber: 1 } : { fiber: 1 };
  for (const k in g) me.inv[k] = Math.min(999, (me.inv[k] | 0) + g[k]);
  all({ t: 'spx', i: s.id }); send(me, { t: 'inv', ...me.inv });
}
