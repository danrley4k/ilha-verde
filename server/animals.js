/* Animais do servidor (etapa 2): o servidor decide onde cada bicho está e o que faz; os jogadores só desenham.
   Terreno: lv.bin = grade 161x161 (0 água, 1 areia, 2 grama) gerada pelo próprio jogo. Se o relevo do jogo mudar, gere de novo. */
import fs from 'node:fs';
import { poolNear } from './agua.js';

export const T = 64, W = 80, H = 50;
export const MAPID = 'ilha-antiga-80x50';   // muda quando o mapa muda: o salvamento de árvores e bichos de outro mapa é ignorado
const VW = W + 1;
const lv = new Uint8Array(fs.readFileSync(new URL('./lv.bin', import.meta.url)));

export function blocked(x, y) {   // mesma conta do jogo: água = bloqueado
  const tx = Math.floor(x / T), ty = Math.floor(y / T);
  if (tx < 0 || ty < 0 || tx >= W || ty >= H) return true;
  const i = ty * VW + tx, wa = lv[i] === 0 ? 1 : 0, wb = lv[i + 1] === 0 ? 1 : 0, wc = lv[i + VW] === 0 ? 1 : 0, wd = lv[i + VW + 1] === 0 ? 1 : 0;
  if (wa + wb + wc + wd === 0) return false;
  const u = x / T - tx, v = y / T - ty;
  return (1 - u) * (1 - v) * wa + u * (1 - v) * wb + (1 - u) * v * wc + u * v * wd > .5;
}
const gm = new Uint8Array(fs.readFileSync(new URL('./gm.bin', import.meta.url)));   // 1 = grama (onde nascem árvores e moitas)
const hi = (x, y) => { let h = Math.imul(x | 0, 73856093) ^ Math.imul(y | 0, 19349663); h = Math.imul(h ^ (h >>> 13), 1274126177); return (h ^ (h >>> 16)) >>> 22; };   // mesmo sorteio do jogo
const NTREE = 140, NEXTRA = 60;   /* 7 espécies x 20 árvores, espalhadas (mesmo sorteio no cliente e no servidor) */
let TSET = null;
function treeSet(gmv) {
  if (TSET) return TSET; if (!gmv || !gmv.length) return null;
  for (const gap of [3, 2, 1]) {
    const S = new Map(), pts = [];
    for (let i = 0; i < 40000 && S.size < NTREE; i++) {
      const tx = hi(i * 5 + 1, 77) % W, ty = hi(i * 9 + 2, 91) % H;
      if (gmv[ty * W + tx] !== 1 || Math.abs(tx - 16) < 4 && Math.abs(ty - 25) < 4) continue;
      let ok = true; for (const q of pts) if (Math.abs(q[0] - tx) < gap && Math.abs(q[1] - ty) < gap) { ok = false; break; }
      if (!ok) continue; pts.push([tx, ty]); S.set(tx * 100000 + ty, (S.size) % 7);
    }
    if (S.size >= NTREE || gap === 1) {
      for (let i = 40000; i < 90000 && S.size < NTREE + NEXTRA; i++) {   // árvores extras (carvalho, bétula, faia, salgueiro): igual ao cliente
        const tx = hi(i * 5 + 1, 77) % W, ty = hi(i * 9 + 2, 91) % H;
        if (gmv[ty * W + tx] !== 1 || Math.abs(tx - 16) < 4 && Math.abs(ty - 25) < 4) continue;
        let ok = true; for (const q of pts) if (Math.abs(q[0] - tx) < 2 && Math.abs(q[1] - ty) < 2) { ok = false; break; }
        if (!ok) continue; pts.push([tx, ty]); S.set(tx * 100000 + ty, 7 + (S.size - NTREE) % 4);
      }
      TSET = S; break; }
  }
  return TSET;
}
export const obj = (tx, ty) => { if (tx < 0 || ty < 0 || tx >= W || ty >= H) return 0; const S = treeSet(gm); return S && S.has(tx * 100000 + ty) ? 1 : 0; };
export { gm, hi };
const trunk = (tx, ty) => [tx * T + 32 + (((hi(tx, ty + 9) - 512) * 30) >> 10), ty * T + 40 + (((hi(tx + 4, ty) - 512) * 20) >> 10)];
let TLIST = null;
export const treeList = () => {   // [chave, espécie (0..6), x, y, desvio da estação] de cada árvore, igual ao jogo
  if (TLIST) return TLIST; const S = treeSet(gm); if (!S) return []; TLIST = [];
  for (const [k, sp] of S) { const tx = Math.floor(k / 100000), ty = k % 100000, q = trunk(tx, ty); TLIST.push([k, sp % 11, q[0], q[1], (hi(Math.floor(q[1]) + 3, Math.floor(q[0]) + 17) % 1000 / 1000 - .5) * .24]); }
  return TLIST;
};
export const cut = new Map();   // árvores/moitas cortadas: chave -> hora do corte (rebrotam depois de REGROW)
const REGROW = 10 * 60 * 1000;
export const logs = new Map();   // árvores derrubadas: o toco e o tronco ficam no chão até um jogador tirar (e a árvore só rebrota depois disso)
import { shrubPos, SH_KEY } from './shrubs.js';
export function cutTree(p, key) {   // 1 cortou, 2 já estava cortada, 0 inválido
  if (key >= SH_KEY) { const q = shrubPos(key); if (!q || Math.hypot(q[0] - p.x, q[1] - p.y) > 260) return 0; if (cut.has(key)) return 2; cut.set(key, Date.now()); return 1; }   // moita ou cogumelo
  const tx = Math.floor(key / 100000), ty = key % 100000;
  if (!(key > 0) || !obj(tx, ty)) return 0;
  const [qx, qy] = trunk(tx, ty); if (Math.hypot(qx - p.x, qy - p.y) > 160) return 0;
  if (cut.has(key)) return 2; cut.set(key, Date.now()); logs.set(key, Date.now()); return 1;
}
export function removeLog(p, key) {   // 1 tirou o tronco e o toco, 0 inválido
  if (!logs.has(key)) return 0; const tx = Math.floor(key / 100000), ty = key % 100000, [qx, qy] = trunk(tx, ty);
  if (Math.hypot(qx - p.x, qy - p.y) > 200) return 0; logs.delete(key); cut.set(key, Date.now()); return 1;
}
export function regrow(broadcast) { const now = Date.now(); for (const [k, t] of cut) if (now - t > REGROW && !logs.has(k)) { cut.delete(k); broadcast({ t: 'tg', k, g: 0 }); } }
function findTree(x, y, rad, minD, fx, fy) {
  const cx = Math.floor(x / T), cy = Math.floor(y / T); let best = null, bn = 0;
  for (let ty = cy - rad; ty <= cy + rad; ty++) for (let tx = cx - rad; tx <= cx + rad; tx++) {
    if (obj(tx, ty) !== 1 || cut.has(tx * 100000 + ty)) continue;
    if (minD) { const [qx, qy] = trunk(tx, ty); if (Math.hypot(qx - fx, qy - fy) < minD) continue; }
    if (Math.random() * ++bn < 1) best = [tx, ty];
  }
  return best;
}
function perch(o, tx, ty) { const [qx, qy] = trunk(tx, ty), sd = hi(tx, ty) & 1 ? 1 : -1; o.x = qx + sd * 10; o.y = qy + 2; o.dn = sd > 0 ? 4 : 0; o.pk = 1; o.lift = 26 + (hi(tx + 2, ty) & 15); o.run = false; o.fl = 0; o.tg = null; o.chk = Math.random() * .4; }
function wpTick(o, dt, dp, np) {   // pica-pau: bica o tronco e voa para outra árvore quando alguém chega perto
  if (o.pk) {
    o.chk -= dt; if (o.chk > 0) return true; o.chk = .4;
    let th = dp < 240 ? [np.x, np.y] : null;
    if (!th) for (const q of A.values()) if (!q.dead && PRED[q.nm] && Math.abs(q.x - o.x) < 220 && Math.abs(q.y - o.y) < 220 && Math.hypot(q.x - o.x, q.y - o.y) < 220) { th = [q.x, q.y]; break; }
    if (th) { o.pk = 0; o.lift = 0; o.run = true; o.fl = 1.4; o.tg = null; o.th = th; o.dn = (Math.round(Math.atan2(o.y - th[1], o.x - th[0]) / .7854) + 8) & 7; }
    return true;
  }
  if (o.fl === undefined || !o.run) return false;
  o.fl -= dt;
  if (o.fl <= 0 && !o.tg) { const t = findTree(o.x, o.y, 9, 280, o.th ? o.th[0] : np.x, o.th ? o.th[1] : np.y); if (t) { const [qx, qy] = trunk(t[0], t[1]); o.tg = { x: qx, y: qy, tx: t[0], ty: t[1] }; } else o.fl = 1.5; }
  let dx, dy;
  if (o.tg) { dx = o.tg.x - o.x; dy = o.tg.y - o.y; const d = Math.hypot(dx, dy); if (d < 12) { perch(o, o.tg.tx, o.tg.ty); return true; } dx /= d; dy /= d; o.dn = (Math.round(Math.atan2(dy, dx) / .7854) + 8) & 7; }
  else { dx = Math.cos(o.dn * .7854); dy = Math.sin(o.dn * .7854); }
  o.x += dx * 95 * dt; o.y += dy * 95 * dt; return true;
}
let fruitHooks = null;   // { near(x, y, r) -> fruto | null, take(id) -> bool }: os frutos vivem em fruits.js (o servidor liga os dois)
export const setFruitHooks = h => { fruitHooks = h; };
const ALERT = new Set(['deer', 'fawn', 'rabbit', 'esquilo', 'rabbit_cria', 'esquilo_cria', 'fox_cria']);   // percebem o jogador: param, olham, e fogem se ele continuar vindo
const SCAV = new Set(['wolf', 'urso', 'fox', 'urubu']);   // comem carniça (bicho morto) quando estão com fome
const MOM = { fox_cria: 'fox', rabbit_cria: 'rabbit', lince_cria: 'lince', esquilo_cria: 'esquilo', fawn: 'deer' };   // filhote segue a mãe
const FRUITER = new Set(['gamba', 'castor', 'boar', 'urso', 'deer', 'fawn', 'esquilo', 'fox']);   // quem come castanha, noz e pinha caídas
const nearLand = (x, y) => !blocked(x, y) || !blocked(x + 36, y) || !blocked(x - 36, y) || !blocked(x, y + 36) || !blocked(x, y - 36);

/* nome, quantidade no mapa 300x300, andar, correr, modo rápido (igual ao jogo) */
const SP = [['wolf', 80, 36.0, 101.2], ['urso', 40, 30.0, 93.8], ['boar', 120, 28.5, 81.0], ['deer', 120, 31.5, 96.0], ['fawn', 80, 33.0, 88.5], ['rabbit', 160, 27.0, 90.0], ['fox', 80, 33.0, 105.0], ['esquilo', 120, 34.5, 93.8], ['lince', 80, 33.0, 96.0],
  ['gator', 40, 24.0, 75.0], ['woodpecker', 80, 25.5, 25.5, 'fly'], ['urubu', 80, 22.5, 22.5, 'fly'], ['gull', 80, 25.5, 78.8, 'fly'], ['caranguejo', 120, 37.5, 112.5], ['fox_cria', 40, 28.5, 75.0], ['rabbit_cria', 80, 25.5, 67.5], ['lince_cria', 40, 28.5, 75.0], ['esquilo_cria', 40, 30.0, 78.8],
  ['gamba', 60, 27.0, 78.0], ['castor', 30, 22.5, 66.0], ['coruja', 40, 24.0, 84.0, 'fly'], ['cobra', 50, 21.0, 64.0]];
const HPT = { wolf: 60, urso: 130, boar: 70, deer: 50, fawn: 25, rabbit: 12, fox: 28, esquilo: 8, lince: 45, gator: 110, woodpecker: 8, urubu: 14, gull: 10, caranguejo: 12, fox_cria: 14, rabbit_cria: 8, lince_cria: 18, esquilo_cria: 5, gamba: 22, castor: 40, coruja: 12, cobra: 10 };
const PRED = { wolf: [8, 1.8], urso: [16, 2.2], boar: [7, 1.8], lince: [6, 1.6], gator: [14, 2.4] };   // dano e intervalo de quem ataca
const ROW = new Map(SP.map(r => [r[0], r]));
const rnd = (a, b) => a + Math.random() * (b - a);
const A = new Map();           // id -> bicho
let nextId = 1;

const safe = (x, y, m = 34) => !blocked(x, y) && !blocked(x + m, y) && !blocked(x - m, y) && !blocked(x, y + m) && !blocked(x, y - m) && !blocked(x + m * .7, y + m * .7) && !blocked(x - m * .7, y - m * .7) && !blocked(x + m * .7, y - m * .7) && !blocked(x - m * .7, y + m * .7);   // em terra firme e longe da água
const EDGE = T * 3;
const BEACH = new Set(['rabbit', 'deer', 'fawn', 'caranguejo', 'esquilo', 'fox', 'gull', 'boar']);
const sand = (x, y) => { const tx = Math.floor(x / T), ty = Math.floor(y / T); return tx >= 0 && ty >= 0 && tx < W && ty < H && lv[ty * VW + tx] === 1; };
function place(nm, players, minPlayer) {
  let x = 0, y = 0;
  if (nm === 'gator') {   // jacaré só nasce na água (e perto da borda); se não achar longe de todos, aceita mais perto, mas nunca em terra
    for (let t = 0; t < 3000; t++) {
      const px = rnd(EDGE, (W - 3) * T), py = rnd(EDGE, (H - 3) * T); if (!blocked(px, py) || safe(px, py, 150) && false) continue;
      let ok = true; const need = t < 1500 ? minPlayer : Math.min(minPlayer, 250); for (const p of players) if (Math.hypot(p.x - px, p.y - py) < need) { ok = false; break; }
      x = px; y = py; if (ok) break;
    }
    return [x, y];
  }
  for (let t = 0; t < 400; t++) {
    x = rnd(EDGE, (W - 3) * T); y = rnd(EDGE, (H - 3) * T);
    if (nm === 'gator') { if (!blocked(x, y) && t < 399) continue; }   // jacaré começa na água quando dá
    else if (nm === 'caranguejo') { if (!safe(x, y, 14) || (safe(x, y, 80) && t < 250)) continue; }
    else if (nm === 'castor') { if (!safe(x, y, 14) || (safe(x, y, 200) && t < 300)) continue; }   // castor: perto da água (rio, lago, praia)   // caranguejo: na areia, perto da água mas nunca dentro dela
    else if (!safe(x, y, 38)) continue;
    if (BEACH.has(nm) && t < 100 && Math.random() < .6 && !sand(x, y)) continue;   // boa parte nasce na areia da praia
    let ok = true; for (const p of players) if (Math.hypot(p.x - x, p.y - y) < minPlayer) { ok = false; break; }
    if (ok) break;
  }
  return [x, y];
}
function make(nm, players, minPlayer, at, sx) {
  const [x, y] = at || place(nm, players, minPlayer), row = ROW.get(nm);
  const o = { id: nextId++, nm, w: row[2], r: row[3], fast: row[4] || 'run', x, y, dn: (Math.random() * 8) | 0, run: false, tm: rnd(.5, 4), hp: HPT[nm] || 20, mhp: HPT[nm] || 20, cd: 0, fear: 0, bt: 0, sat: rnd(0, 30), eat: 0, dead: 0, ac: '', acT: 0, hg: rnd(55, 100), th: rnd(60, 100), sx: sx || (Math.random() < .5 ? 'm' : 'f'), age: 0, gest: 0, rest: rnd(0, 900) };
  if (nm === 'woodpecker') { const t = findTree(x, y, 6); if (t) perch(o, t[0], t[1]); }
  A.set(o.id, o); return o;
}
export function dumpAnimals() { return { a: [...A.values()].filter(o => !o.dead).map(o => [o.nm, Math.round(o.x), Math.round(o.y), o.hp, o.dn, Math.round(o.hg), Math.round(o.th), o.sx, Math.round(o.age), Math.round(o.gest), Math.round(o.rest)]), m: away.slice() }; }   // para o salvamento
export function initAnimals(saved) {
  if (saved && Array.isArray(saved.a) && saved.a.length) {   // volta os bichos de onde estavam
    for (const q of saved.m || []) if (MIGR.has(q[0])) away.push(q);
    for (const [nm, x, y, hp, dn, hg, th, sx, age, gest, rest] of saved.a) {
      if (!ROW.has(nm)) continue; const row = ROW.get(nm);
      const o = { id: nextId++, nm, w: row[2], r: row[3], fast: row[4] || 'run', x, y, dn: dn | 0, run: false, tm: rnd(.5, 4), hp: Math.min(hp, HPT[nm] || 20), mhp: HPT[nm] || 20, cd: 0, fear: 0, bt: 0, sat: rnd(0, 30), eat: 0, dead: 0, ac: '', acT: 0, hg: isFinite(hg) ? hg : rnd(55, 100), th: isFinite(th) ? th : rnd(60, 100), sx: sx === 'm' || sx === 'f' ? sx : (Math.random() < .5 ? 'm' : 'f'), age: age > 0 ? age : (GROW[nm] ? rnd(0, GROW[nm][0] * 1440) : 0), gest: gest > 0 ? gest : 0, rest: rest > 0 ? rest : rnd(0, 900) };
      if (nm === 'woodpecker') { const t = findTree(x, y, 6); if (t) perch(o, t[0], t[1]); }
      A.set(o.id, o);
    }
    return A.size;
  }
  const start = [{ x: 1037, y: 1658 }];   // ninguém nasce em cima do ponto de início
  for (const [nm, c0] of SP) { const c = Math.max(1, Math.round(c0 * W * H / 45000)); for (let k = 0; k < c; k++) { const o = make(nm, start, PRED[nm] ? 900 : 250); if (GROW[nm]) o.age = rnd(0, GROW[nm][0] * 1440); } }
  return A.size;
}

/* quem caça quem, alcance de visão, dano e intervalo entre ataques */
const PREY = { wolf: ['deer', 'fawn', 'rabbit', 'boar', 'rabbit_cria', 'lince_cria', 'gamba', 'castor'], urso: ['deer', 'fawn', 'boar', 'rabbit'], lince: ['rabbit', 'esquilo', 'fawn', 'rabbit_cria', 'esquilo_cria', 'gamba', 'cobra'], fox: ['rabbit', 'esquilo', 'rabbit_cria', 'esquilo_cria', 'caranguejo', 'cobra'], gator: ['deer', 'fawn', 'boar', 'rabbit', 'caranguejo', 'wolf', 'fox', 'lince'] };   // jacaré: pega até predador que vai beber
const RIV = { wolf: ['fox', 'lince'], urso: ['wolf'], lince: ['fox'] };   // rivais: briga rara de fome extrema, não é refeição fixa (na vida real quase nunca viram comida)
const THREAT = {}; for (const [pn, l] of Object.entries(PREY)) for (const n of l) (THREAT[n] ||= new Set()).add(pn); for (const [pn, l] of Object.entries(RIV)) for (const n of l) (THREAT[n] ||= new Set()).add(pn);
const SEE = { wolf: 420, urso: 360, lince: 340, fox: 300, gator: 150 }, ADMG = { wolf: 16, urso: 30, lince: 14, fox: 8, gator: 28 }, ACD = { wolf: 1.8, urso: 2.2, lince: 1.6, fox: 1.5, gator: 2.4 };
const SMALL = new Set(['rabbit', 'esquilo', 'rabbit_cria', 'esquilo_cria', 'caranguejo']);
const DEAD_MS = 150000;   // o corpo fica no chão por 2,5 min (dá tempo de urubu, lobo, urso e raposa sentirem o cheiro)
/* fome e sede de verdade: 100 = cheio, 0 = morrendo. Perda por dia do jogo (1 dia = 24 min reais): [fome, sede, ganho de fome por segundo comendo, tipo]. Carnívoro só enche a fome caçando; herbívoro come em várias rodadas por dia; bebe cerca de 1 vez por dia */
const DAYS = 1440, DEF_NEED = [120, 60, 3, 'o'];
const NEED = { wolf: [30, 55, 0, 'c'], lince: [50, 40, 0, 'c'], fox: [80, 55, 2, 'c'], urso: [70, 60, 3, 'o'], gator: [20, 25, 0, 'c'], urubu: [90, 45, 3, 'o'], gull: [120, 40, 3, 'o'], caranguejo: [100, 15, 3, 'o'],
  deer: [140, 90, 3.5, 'h'], fawn: [150, 110, 3.5, 'h'], boar: [120, 100, 3, 'o'], lince_cria: [0, 40, 0, 'c'], woodpecker: [0, 0, 0, 'o'], rabbit: [150, 70, 3, 'h'], esquilo: [150, 60, 3, 'h'], gamba: [110, 70, 3, 'o'], castor: [100, 110, 3, 'h'], coruja: [60, 35, 3, 'o'], cobra: [25, 30, 3, 'o'] };
const need = o => NEED[o.nm] || NEED[String(o.nm).replace(/_cria$/, '')] || DEF_NEED;
export const STATS = { hunts: 0, kills: 0, giveups: 0 };
function kill(o) { o.dead = Date.now(); o.hp = 0; o.run = false; o.bt = 0; o.eat = 0; o.prey = 0; o.flT = 0; o.fear = 0; o.ac = ''; }
const angDiff = (a, b) => Math.abs(((a - b + 9.4248) % 6.2832) - 3.1416);
const bad = (o, x, y) => x < EDGE || x > (W - 3) * T || y < EDGE || y > (H - 3) * T || (o.nm === 'gator' ? safe(x, y, 150) : o.fast !== 'fly' ? (o.nm === 'caranguejo' ? !safe(x, y, 14) || safe(x, y, 130) : o.nm === 'castor' ? !safe(x, y, 14) || safe(x, y, 200) : !safe(x, y, o.mg || 30)) : ((o.nm === 'gull' || o.nm === 'coruja') && !o.run && !o.ac && blocked(x, y)));   // gaivota andando fica em terra; só voando passa pela água   // jacaré vive na água e na beirada (nunca longe dela)

/* hábitos: o que cada bicho sabe fazer (só o que tem animação) e quanto dura [mín, máx] em segundos; down/wake = tempo de deitar/levantar */
const HAB = {
  wolf: { eat: [6, 10], drink: [6, 10], idle: [3, 8], groom: [3, 5], sleep: [25, 50], down: 1.5, wake: 1 },   // groom do lobo = uivar
  urso: { eat: [8, 16], drink: [6, 10], idle: [3, 8], sleep: [25, 50], wake: 1 },
  boar: { eat: [8, 16], drink: [5, 9], idle: [3, 8], sleep: [25, 50], down: 1.4, wake: 1.3 },
  deer: { eat: [8, 16], drink: [5, 9], idle: [3, 8], sleep: [25, 50], down: .7, wake: .6 },
  fawn: { eat: [6, 12], drink: [5, 8], idle: [3, 8], sleep: [25, 50], down: .7, wake: .7 },
  rabbit: { eat: [5, 10], drink: [4, 7], groom: [3, 6], idle: [2, 6], sleep: [20, 40] },
  fox: { eat: [5, 9], drink: [5, 8], idle: [3, 8], groom: [3, 6], sleep: [25, 50], down: 1, wake: 1 },
  esquilo: { eat: [5, 10], drink: [4, 7], groom: [3, 6], idle: [2, 6], sleep: [20, 40], down: 1, wake: 1 },
  lince: { eat: [6, 10], drink: [5, 8], groom: [3, 6], idle: [3, 8], sleep: [25, 50], down: 1, wake: 1 },
  gator: { eat: [5, 8], drink: [5, 8], idle: [4, 10], sleep: [30, 60], wake: 1 },
  caranguejo: { eat: [4, 8], drink: [3, 5], groom: [3, 6], idle: [2, 5] },   // groom do caranguejo = cavar; hide = se esconder (defender) quando alguém chega perto
  gull: { eat: [6, 12], drink: [3, 6], groom: [3, 6], idle: [3, 8], sleep: [20, 40], float: [8, 16], fish: [3, 4] },   // gaivota: bica na areia, boia na água, pesca
  urubu: { eat: [5, 9], drink: [4, 7], idle: [4, 10] },
  fox_cria: { eat: [4, 8], drink: [3, 6], idle: [2, 6], sleep: [20, 40], down: 1, wake: 1 },
  rabbit_cria: { eat: [4, 8], drink: [3, 6], idle: [2, 6], sleep: [20, 40], down: 1, wake: 1 },
  lince_cria: { eat: [4, 8], drink: [3, 6], groom: [3, 5], idle: [2, 6], sleep: [20, 40], down: 1, wake: 1 },
  esquilo_cria: { eat: [4, 8], drink: [3, 6], groom: [3, 5], idle: [2, 6], sleep: [20, 40] },
  gamba: { eat: [5, 9], drink: [4, 7], idle: [3, 8], sleep: [25, 50], down: 1.2, wake: 1 },
  castor: { eat: [8, 14], drink: [5, 9], idle: [3, 8], sleep: [25, 50], down: 1.2, wake: 1 },
  coruja: { eat: [5, 9], drink: [4, 7], idle: [4, 10], sleep: [25, 50], down: 1.2, wake: 1 },
  cobra: { eat: [6, 10], drink: [4, 7], idle: [4, 10], sleep: [30, 60], down: 1.2, wake: 1 },
};
const GRAZER = new Set(['castor', 'gamba', 'urso', 'boar', 'deer', 'fawn', 'rabbit', 'esquilo', 'rabbit_cria', 'fox_cria', 'esquilo_cria']);   // só comem em terreno de grama
const NOCT = new Set(['fox', 'lince', 'wolf', 'fox_cria', 'lince_cria', 'gamba', 'coruja']);   // noturnos: dormem de dia, caçam à noite
const WIN = { rabbit: [[10, 15], [22, 28]], rabbit_cria: [[10, 15], [22, 28]] };   // janelas de sono (hora do jogo; 28 = 4h da manhã seguinte): coelho é de amanhecer e entardecer
const winOf = nm => WIN[nm] || (NOCT.has(nm) ? [[8, 17.5]] : [[20, 29.5]]);   // diurnos: dormem das 20h às 5h30; noturnos: das 8h às 17h30
export const ACODE = { eat: 2, idle: 3, drink: 4, sleep: 5, groom: 6, down: 7, wake: 8, float: 9, dive: 10, fish: 11, hide: 12 };   // estado enviado ao cliente (0 andando, 1 morto)
const gameMin = () => Math.floor(Date.now() / 1000) % 1440;   // mesma hora do jogo (dia de 24 min: 1 min de jogo por segundo)
const inWin = (nm, off = 0) => { const h = (gameMin() - off) / 60; for (const [a, b] of winOf(nm)) if ((h >= a && h < b) || (h + 24 >= a && h + 24 < b)) return true; return false; };   // está na hora de dormir deste bicho?
const winLeft = nm => { const h = gameMin() / 60; for (const [a, b] of winOf(nm)) { if (h >= a && h < b) return (b - h) * 60; if (h + 24 >= a && h + 24 < b) return (b - h - 24) * 60; } return 0; };   // segundos (= minutos de jogo) até acabar a janela de sono
const dawnDusk = () => { const h = gameMin() / 60; return (h >= 5 && h < 9) || (h >= 16 && h < 20); };   // horas de comer e beber mais
const grass = (x, y) => { const tx = Math.floor(x / T), ty = Math.floor(y / T); return tx >= 0 && ty >= 0 && tx < W && ty < H && gm[ty * W + tx] === 1; };
const setAc = (o, ac, t) => { o.ac = ac; o.acT = t; o.ac0 = Date.now(); o.run = false; o.scav = 0; };
function waterDir(o) {   // direção (0–7) onde há água por perto, ou -1
  const ds = []; for (let d = 0; d < 8; d++) { const a = d * .7854, c = Math.cos(a), s = Math.sin(a); for (const r of [90, 150, 230, 330, 420]) if (blocked(o.x + c * r, o.y + s * r)) { ds.push([r, d]); break; } }
  if (!ds.length) return -1; ds.sort((p, q) => p[0] - q[0]); return ds[0][1];
}
function landDir(o) {   // direção (0–7) da terra firme mais perto, ou -1
  const ds = []; for (let d = 0; d < 8; d++) { const a = d * .7854, c = Math.cos(a), sn = Math.sin(a); for (const r of [60, 120, 200, 300, 420]) if (safe(o.x + c * r, o.y + sn * r, 20)) { ds.push([r, d]); break; } }
  if (!ds.length) return -1; ds.sort((p, q) => p[0] - q[0]); return ds[0][1];
}
function chooseAct(o) {   // fim de uma caminhada: decide o que fazer em seguida; segue a rotina do bicho (dorme na hora de dormir, come e bebe mais ao amanhecer e entardecer)
  const h = HAB[o.nm]; if (!h) return;
  const wet = blocked(o.x, o.y), win = inWin(o.nm), dd = dawnDusk() ? 1.8 : 1;
  if (win && h.sleep && !wet) {   // hora de dormir: quase sempre dorme, até o fim da janela
    if (Math.random() < .8) { o.nap = false; o.slT = Math.max(20, winLeft(o.nm) * rnd(.9, 1.05)); if (h.down) setAc(o, 'down', h.down); else setAc(o, 'sleep', o.slT); return; }
    if (h.idle && Math.random() < .5) { setAc(o, 'idle', rnd(...h.idle)); return; }
    return;
  }
  if (fruitHooks && FRUITER.has(o.nm) && !wet && o.hg < 88 && Math.random() < .6) { const f = fruitHooks.near(o.x, o.y, 280, o.nm); if (f) { o.fid = f.id; setAc(o, 'fruitgo', 12); return; } }   // fruto no chão por perto: vai comer
  const opts = [['walk', o.nm === 'caranguejo' ? 1.5 : 5]];   // caranguejo anda pouco (a faixa de praia dele é estreita)
  if (h.idle) opts.push(['idle', o.nm === 'caranguejo' ? 4 : 2]);
  if (h.eat && !wet && (!GRAZER.has(o.nm) || grass(o.x, o.y))) { const nn = need(o); if (nn[2] > 0 || o.nm === 'gull') opts.push(['eat', 3 * dd * (o.hg < 40 ? 4 : o.hg < 70 ? 1.5 : o.hg < 90 ? .4 : .08)]); else opts.push(['eat', .15]); }   // carnívoro "come" de verdade só a caça
  if (h.groom) opts.push(['groom', 1.5]);
  if (h.drink && !wet && !(o.nodrink > Date.now())) opts.push(['drink', 1.5 * dd * (o.th < 40 ? 5 : o.th < 70 ? 1.2 : o.th < 90 ? .3 : .05)]);
  if (h.float && !(o.nm === 'gull' && wet)) { opts.push(['float', 1.2]); opts.push(['fish', 1.2]); }
  if (o.nm === 'gull') { for (const q of opts) if (q[0] === 'eat') q[1] = 6; }   // gaivota passa mais tempo bicando na areia
  if (h.sleep && !wet) opts.push(['sleep', .15]);   // soneca rápida fora da hora
  let r = Math.random() * opts.reduce((a, q) => a + q[1], 0), pick = 'walk'; for (const q of opts) { if ((r -= q[1]) < 0) { pick = q[0]; break; } }
  if (pick === 'walk') return;
  if (pick === 'float' || pick === 'fish') { const d = waterDir(o); if (d < 0) return; o.dd = d; o.then = pick; setAc(o, 'watergo', 14); return; }
  if (pick === 'drink') {
    const d = waterDir(o), pl = poolNear(o.x, o.y, 560); o.pl = 0;   // poça da chuva: se estiver mais perto que a água do mapa, vai nela
    if (pl && (d < 0 || Math.hypot(pl.x - o.x, pl.y - o.y) < 330)) { o.pl = pl.id; o.dd = ((Math.round(Math.atan2(pl.y - o.y, pl.x - o.x) / .7854) % 8) + 8) & 7; setAc(o, 'drinkgo', 22); return; }
    if (d < 0) return; o.dd = d; setAc(o, 'drinkgo', 16); return;
  }
  if (pick === 'sleep') { o.nap = true; o.slT = rnd(...h.sleep); if (h.down) setAc(o, 'down', h.down); else setAc(o, 'sleep', o.slT); return; }
  setAc(o, pick, rnd(...h[pick]));
}
function endAct(o) {   // acabou o tempo da atividade (ou foi interrompida): passa para a próxima fase
  const h = HAB[o.nm] || {};
  if (o.ac === 'down') { setAc(o, 'sleep', o.slT || 30); return; }
  if (o.ac === 'sleep' && h.wake) { setAc(o, 'wake', h.wake); return; }
  if (o.ac === 'dive') { setAc(o, 'fish', 2.2); return; }
  if (o.ac === 'fish') { if (Math.random() < .55) setAc(o, 'eat', rnd(3, 5)); else setAc(o, 'float', rnd(4, 8)); return; }
  if ((o.ac === 'float' || (o.ac === 'eat' && blocked(o.x, o.y))) && o.nm === 'gull') { const d = landDir(o); if (d >= 0) { o.dd = d; setAc(o, 'landgo', 14); return; } }
  o.ac = ''; o.tm = rnd(3, 8);
}
function interrupt(o) {   // assustou: larga o que fazia (dormindo, levanta primeiro quando sabe)
  if (!o.ac) return; const h = HAB[o.nm] || {};
  if (o.ac === 'sleep' && h.wake) setAc(o, 'wake', h.wake); else if (o.ac !== 'down' && o.ac !== 'wake') { o.ac = ''; o.tm = rnd(1, 3); }
}

/* anda um passo rumo ao ângulo desejado: só vira quando precisa (sem tremer) e, se há água/borda na frente, desliza ao lado em vez de dar meia-volta */
function move(o, want, step, wander) {
  const base = Math.round(want / .7854), order = [];
  if (wander || angDiff(want, o.dn * .7854) < .6) order.push(o.dn);
  for (const k of (!wander && (o.nm === 'gator' || o.prey || (PRED[o.nm] && !(o.fear > 0) && !(o.flT > 0))) ? [0, 1, -1, 2, -2] : [0, 1, -1, 2, -2, 3, -3])) order.push((base + k + 16) & 7);   // quem persegue não dá meia-volta (o jacaré ia e voltava, girando parado)
  for (const d of order) {
    const a = d * .7854, c = Math.cos(a), s = Math.sin(a), nx = o.x + c * step, ny = o.y + s * step;
    const la = (o.mg || 30) < 30 ? 10 : 30;
    if (bad(o, o.x + c * la, o.y + s * la) || bad(o, nx, ny)) continue;
    o.dn = d; o.x = nx; o.y = ny; return true;
  }
  if (!wander && o.nm === 'gator') o.dn = (base + 16) & 7;   // preso na água: fica olhando para quem ele quer pegar
  return false;
}
function sense(o) {
  const th = THREAT[o.nm];
  if (th) {   // presa: só percebe o predador faminto quando ele chega perto (ou se ele a estiver caçando)
    let best = null, bd = SMALL.has(o.nm) ? 190 : 220;
    for (const q of A.values()) { if (q === o || q.dead || q.eat > 0 || !th.has(q.nm)) continue; if (Math.abs(q.x - o.x) > bd || Math.abs(q.y - o.y) > bd) continue; const d = Math.hypot(q.x - o.x, q.y - o.y); if (d < bd && ((!(q.sat > 0) && q.hg < 45) || q.prey === o.id)) { bd = d; best = q; } }
    if (best && !(o.calm > Date.now())) { if (!(o.flT > 0)) o.react = .35; o.fl = { x: best.x, y: best.y }; o.flT = Math.max(o.flT || 0, 1.6); }
  }
  if (SCAV.has(o.nm) && o.hg < 65 && !o.prey && !o.ac && !o.carc && !inWin(o.nm)) {   // faminto e sem presa viva: sente o cheiro de um bicho morto por perto
    let best = null, bd = 520; for (const q of A.values()) { if (!q.dead || q === o) continue; const d = Math.hypot(q.x - o.x, q.y - o.y); if (d < bd) { bd = d; best = q; } }
    if (best) { o.carc = best.id; setAc(o, 'carriongo', 25); }
  }
  const pl = PREY[o.nm];
  if (pl && !(o.sat > 0) && o.hg < 45 && !o.prey && !inWin(o.nm)) {   // predador faminto: escolhe a presa viva mais perto
    let best = null, bd = SEE[o.nm];
    for (const q of A.values()) { if (q.dead || !pl.includes(q.nm)) continue; if (Math.abs(q.x - o.x) > bd || Math.abs(q.y - o.y) > bd) continue; const d = Math.hypot(q.x - o.x, q.y - o.y); if (d < bd) { bd = d; best = q; } }
    if (best) { o.prey = best.id; o.huntT = 25; o.riv = 0; STATS.hunts++; }
  }
  const rl = RIV[o.nm];
  if (rl && !(o.sat > 0) && o.hg < 30 && !o.prey && !inWin(o.nm) && Math.random() < .004) {   // faminto demais e sem presa: briga com um rival (raro)
    let best = null, bd = SEE[o.nm] * .7;
    for (const q of A.values()) { if (q.dead || !rl.includes(q.nm) || q.hib) continue; const d = Math.hypot(q.x - o.x, q.y - o.y); if (d < bd) { bd = d; best = q; } }
    if (best) { o.prey = best.id; o.huntT = 14; o.riv = 1; o.rivH = 0; STATS.rivais = (STATS.rivais || 0) + 1; }
  }
}

/* reprodução: ninguém renasce do nada. Macho e fêmea adultos acasalam, a fêmea fica prenhe e pare; o filhote cresce e vira adulto */
const BREED = { wolf: [.9, 1, 2, null], urso: [1.6, 1, 2, null], boar: [1, 2, 3, null], deer: [1.3, 1, 1, 'fawn'], rabbit: [.5, 2, 4, 'rabbit_cria'], fox: [.7, 2, 3, 'fox_cria'], esquilo: [.6, 2, 3, 'esquilo_cria'], lince: [.8, 1, 2, 'lince_cria'], gator: [1.2, 1, 2, null], woodpecker: [.4, 1, 2, null], urubu: [.5, 1, 1, null], gull: [.4, 1, 2, null], caranguejo: [.3, 2, 4, null], gamba: [.7, 2, 4, null], castor: [1.1, 1, 3, null], coruja: [.9, 1, 3, null], cobra: [.6, 2, 4, null] };   // dias de gestação (do jogo), filhotes min/máx, filhote
const GROW = { fawn: [1.2, 'deer'], fox_cria: [.8, 'fox'], rabbit_cria: [.5, 'rabbit'], lince_cria: [1, 'lince'], esquilo_cria: [.5, 'esquilo'] };   // dias até virar adulto
const famOf = nm => MOM[nm] || nm;
const cnt0 = n => Math.max(1, Math.round(ROW.get(n)[1] * W * H / 45000));
const CAP = {}; for (const nm in BREED) CAP[nm] = Math.ceil(1.1 * (cnt0(nm) + (BREED[nm][3] ? cnt0(BREED[nm][3]) : 0)));   // teto da população (comida e espaço)
Object.assign(STATS, { nasc: 0, cresc: 0, migr: 0 });
const migT = {};
const HIBER = { urso: [2.1, 3.0], gator: [2.0, 3.1], cobra: [2.0, 3.1] };   // fase da estação (2 a 3 = inverno) em que hibernam
const hibOn = (o, now) => { const r = HIBER[o.nm]; if (!r || now < (o.hibOff || 0)) return false; const ph = (now / 1440000) % 4; return ph >= r[0] && ph < r[1]; };
const MIGR = new Set(['urubu', 'gull']), away = [];   // aves que vão embora no inverno e voltam na primavera
function babyAt(nm, mom) {
  let bx = mom.x, by = mom.y; const wet = blocked(mom.x, mom.y);
  for (let k = 0; k < 8; k++) { const tx = mom.x + rnd(-26, 26), ty = mom.y + rnd(-26, 26); if (blocked(tx, ty) === wet && tx > EDGE && ty > EDGE && tx < (W - 3) * T && ty < (H - 3) * T) { bx = tx; by = ty; break; } }
  const b = make(nm, [], 0, [bx, by]); b.hg = 100; b.th = 90; b.mom = mom.id; return b;
}
function lifeStep(dt, players) {
  const pop = {}, ml = {}, fm = {}, list = [...A.values()], ph = (Date.now() / 1440000) % 4;
  for (const o of list) { if (o.dead) continue; const f = famOf(o.nm); pop[f] = (pop[f] || 0) + 1; if (BREED[o.nm]) { const m = o.sx === 'm' ? ml : fm; m[o.nm] = (m[o.nm] || 0) + 1; } }
  for (const o of list) {
    if (o.dead) continue;
    if (o.mate > 0) o.mate -= dt; if (o.birthT > 0) o.birthT -= dt;
    const gr = GROW[o.nm];
    if (gr) { o.age += dt; if (o.age >= gr[0] * DAYS) { const a = make(gr[1], [], 0, [o.x, o.y], Math.random() < .5 ? 'm' : 'f'); a.hg = o.hg; a.th = o.th; a.hp = Math.max(1, a.mhp * o.hp / o.mhp); a.dn = o.dn; A.delete(o.id); STATS.cresc++; } continue; }
    const br = BREED[o.nm]; if (!br || o.sx !== 'f') continue;
    if (o.gest > 0) {
      o.gest -= dt; if (o.gest > 0) continue;
      let n = Math.min(br[1] + Math.floor(Math.random() * (br[2] - br[1] + 1)), CAP[o.nm] - (pop[o.nm] || 0));
      if (n <= 0) { o.gest = 120; continue; }   // sem espaço/comida agora: espera mais um pouco
      for (let k = 0; k < n; k++) babyAt(br[3] || o.nm, o); pop[o.nm] = (pop[o.nm] || 0) + n; STATS.nasc += n;
      o.birthT = 3; o.gest = 0; o.rest = Math.max(.8, br[0] * 1.3) * DAYS; if (o.ac !== 'sleep') { o.run = false; o.tm = 3; } continue;
    }
    if (o.rest > 0) { o.rest -= dt; continue; }
    if ((o.mt = (o.mt || 0) - dt) > 0) continue; o.mt = 3 + Math.random() * 2;
    if (o.hg < 60 || o.th < 40 || o.hp < o.mhp * .7 || (ph > 1 && ph < 2.5) || (pop[o.nm] || 0) >= CAP[o.nm] || o.prey || o.fear > 0 || o.ac === 'sleep' || o.ac === 'down') continue;   // época: do fim do inverno ao verão
    for (const q of list) {
      if (q.nm !== o.nm || q.sx !== 'm' || q.dead || q.hg < 50 || Math.abs(q.x - o.x) > 160 || Math.abs(q.y - o.y) > 160 || Math.hypot(q.x - o.x, q.y - o.y) > 160 || q.prey || q.fear > 0 || q.ac === 'sleep') continue;
      o.gest = br[0] * DAYS * rnd(.9, 1.15); o.mate = q.mate = 3;
      for (const z of [o, q]) { const h = HAB[z.nm]; if (h && h.idle) setAc(z, 'idle', 3); }
      break;
    }
  }
  if (MIGR.size) {
    const inv = ph >= 2.15 && ph < 3.0;
    if (inv) { for (const o of list) if (!o.dead && MIGR.has(o.nm) && Math.random() < dt / 40) { away.push([o.nm, o.sx]); A.delete(o.id); } }
    else if (away.length && Math.random() < dt / 20) { const [nm, sx] = away.shift(); make(nm, players, 1800, null, sx); }
  }
  for (const nm in BREED) {   // rede de segurança: se a espécie quase acabou, chega um bicho de fora do mapa
    migT[nm] = (migT[nm] || 0) - dt; if (migT[nm] > 0 || (MIGR.has(nm) && away.some(q => q[0] === nm))) continue;
    const m = ml[nm] || 0, f = fm[nm] || 0, need = !m ? 'm' : !f ? 'f' : m + f < 4 ? (m < f ? 'm' : 'f') : null;
    if (need) { make(nm, players, 1800, null, need); STATS.migr++; migT[nm] = .5 * DAYS; }
  }
}
/* um passo de simulação; send(player, msg) avisa o jogador atacado */
let poisonFn = null; export const setPoison = f => { poisonFn = f; };   // servidor: veneno da cobra
let hurtFn = null; export const setHurt = f => { hurtFn = f; };   // servidor: tira a vida do jogador mordido (o servidor é quem manda na vida)
export function stepAnimals(dt, players, send) {
  const now = Date.now();
  lifeStep(dt, players);
  for (const [id, o] of A) if (o.dead && now - o.dead > DEAD_MS) A.delete(id);
  if (!players.length) return;
  for (const o of A.values()) {
    if (o.dead) continue;
    if (HIBER[o.nm] && hibOn(o, now)) {   // inverno: urso hiberna na toca e jacaré fica parado no frio; gastam quase nada e só acordam se alguém chegar muito perto
      if (!o.hib) { o.hib = 1; o.prey = 0; o.run = false; o.fear = 0; o.flT = 0; o.bt = 0; o.alT = 0; o.hold = false; if (o.nm === 'urso' && !blocked(o.x, o.y)) { o.nap = false; setAc(o, 'sleep', 9999); } else o.ac = ''; }
      const nd3 = need(o); o.hg = Math.max(0, o.hg - nd3[0] * dt / DAYS * .12); o.th = Math.max(0, o.th - nd3[1] * dt / DAYS * .12); o.run = false;
      if (players.some(p => Math.hypot(p.x - o.x, p.y - o.y) < 70)) { o.hibOff = now + 90000; o.hib = 0; interrupt(o); } else continue;
    } else if (o.hib) o.hib = 0;
    if (o.seed && now > o.seedAt) { if (fruitHooks && fruitHooks.drop) fruitHooks.drop(o.x, o.y, o.seed, o.nm); o.seed = null; }   // semente sai depois de um tempo, longe da árvore
    let np = null, nd = 1e9;   // jogador mais perto (mas fica no mesmo alvo enquanto ele estiver por perto, para não alternar entre dois jogadores)
    if (o.tp) { const q = players.find(p => p.id === o.tp); if (q) { const d = Math.hypot(q.x - o.x, q.y - o.y); if (d < 420) { np = q; nd = d; } } }
    if (!np) { o.tp = 0; for (const p of players) { const d = Math.hypot(p.x - o.x, p.y - o.y); if (d < nd) { nd = d; np = p; } } if (np && nd < 300) o.tp = np.id; }
    if (!np || nd > 2400) {   // longe de todos: não anda, mas segue a rotina do dia (dorme à noite, acorda de manhã) para estar certo quando alguém chegar
      if ((o.fz = (o.fz || 0) - dt) <= 0 && !o.pk) {
        o.fz = 3 + Math.random() * 2; const h = HAB[o.nm], sl = o.ac === 'sleep' || o.ac === 'down' || o.ac === 'wake';
        if (o.ac === 'drinkgo' || o.ac === 'watergo' || o.ac === 'landgo' || o.ac === 'fruitgo') o.ac = '';
        if (o.eat > 0) o.eat -= 4;
        if (h && h.sleep && inWin(o.nm) && !sl && !blocked(o.x, o.y)) { o.nap = false; o.run = false; o.hold = false; setAc(o, 'sleep', Math.max(20, winLeft(o.nm))); }   // hora de dormir: já amanhece dormindo
        else if (o.ac === 'sleep' && !o.nap && !inWin(o.nm) && !inWin(o.nm, 12)) { o.ac = ''; o.tm = rnd(1, 4); }   // amanheceu: acorda
        else if (o.ac && !sl && (o.acT -= 4) <= 0) { o.ac = ''; o.tm = rnd(1, 4); }   // terminou o que fazia
      }
      continue;
    }
    if (o.nm === 'gator') { if (!blocked(o.x, o.y) && safe(o.x, o.y, 150)) { o.lost = (o.lost || 0) + dt; if (o.lost > 3) { const [nx, ny] = place('gator', players, 500); o.x = nx; o.y = ny; o.lost = 0; o.ac = ''; o.prey = 0; o.run = false; o.tm = rnd(1, 3); } } else o.lost = 0; }   // jacaré preso em terra firme (não consegue andar): volta para a água
    if (!(o.hg >= 0)) o.hg = rnd(55, 100); if (!(o.th >= 0)) o.th = rnd(60, 100);
    { const nd2 = need(o), sl = o.ac === 'sleep' || o.ac === 'down', wetN = blocked(o.x, o.y);   // fome e sede
      o.hg = Math.max(0, o.hg - nd2[0] * dt / DAYS * (sl ? .5 : 1)); o.th = Math.max(0, o.th - nd2[1] * dt / DAYS * (sl ? .5 : 1));
      if ((o.ac === 'eat' || o.ac === 'peck') && nd2[2] && !wetN) o.hg = Math.min(100, o.hg + nd2[2] * dt);
      if ((o.ac === 'drink' && !wetN) || (wetN && (o.nm === 'gator' || o.nm === 'gull' || o.nm === 'caranguejo'))) o.th = Math.min(100, o.th + 6 * dt);
      if (o.hg <= 0 || o.th <= 0) { o.hp -= o.mhp * dt / (2 * DAYS); if (o.hp <= 0) { kill(o); continue; } }   // sem comer ou beber por muito tempo: perde vida (leva dias)
      else if (o.hg > 60 && o.th > 40 && o.hp < o.mhp) o.hp = Math.min(o.mhp, o.hp + o.mhp * dt / DAYS); }   // bem alimentado: se cura em um dia
    o.tm -= dt; o.cd -= dt; if (o.sat > 0) o.sat -= dt; if (o.stun > 0) { o.stun -= dt; continue; }
    if (o.nm === 'woodpecker' && wpTick(o, dt, nd, np)) continue;
    if (o.nm === 'cobra' && !o.hib && o.ac !== 'sleep' && !(o.bt > 0) && o.cd <= 0 && nd < 52 && now > np.grace && !np.inW) {   // bote: só quando o jogador chega muito perto; dano pequeno + veneno, e ela foge em seguida
      const w = Math.atan2(np.y - o.y, np.x - o.x); o.dn = ((Math.round(w / .7854) % 8) + 8) & 7; o.cd = 6; o.bt = .7; o.run = false; o.fear = 2.5; o.ac = '';
      if (hurtFn) hurtFn(np, 4); else send(np, { t: 'd', d: 4, nm: o.nm }); if (poisonFn) poisonFn(np); continue; }
    const pr = PRED[o.nm], onPlayer = pr && nd < 220 && now > np.grace && !(np.inW && o.nm !== 'gator');
    if (o.eat > 0 && !onPlayer) { o.eat -= dt; o.run = false; continue; }   // comendo a caça: parado
    o.eat = 0;
    if ((o.sn = (o.sn || 0) - dt) <= 0) { o.sn = .25 + Math.random() * .1; sense(o); }
    if (o.ac === 'down' || o.ac === 'wake') { if ((o.acT -= dt) <= 0) endAct(o); continue; }   // deitando / levantando: termina antes de qualquer coisa
    if (ALERT.has(o.nm) && !(o.fear > 0) && !(o.flT > 0) && !o.prey && o.ac !== 'sleep') {   // alerta: percebe o jogador, para e olha; se ele continuar vindo (ou vier correndo), foge
      if (o.alT > 0) {
        o.alT -= dt; o.run = false; o.hold = true; o.dn = ((Math.round(Math.atan2(np.y - o.y, np.x - o.x) / .7854) % 8) + 8) & 7;
        if (nd < 95 || (np.run && nd < 150)) { o.alT = 0; o.flT = 3; o.fl = { x: np.x, y: np.y }; o.react = 0; o.alCd = now + 12000; }
        else if (o.alT <= 0) { o.alCd = now + 12000; o.tm = rnd(1, 3); }
        if (o.alT > 0) continue;
      } else if (!(o.alCd > now) && nd < 240 && (np.run || nd < 150) && !np.inW) { if (o.ac) { o.ac = ''; o.run = false; } o.alT = rnd(1.5, 3); o.hold = true; continue; }
    }
    if (o.nm === 'caranguejo' && nd < 140 && o.ac !== 'hide' && o.ac !== 'dive') setAc(o, 'hide', rnd(2.5, 4));   // caranguejo se esconde/defende quando alguém chega perto
    const urgent = o.fear > 0 || onPlayer || o.flT > 0 || o.prey;
    if (urgent && o.ac) interrupt(o);
    if (o.ac === 'sleep' && nd < 100) interrupt(o);   // jogador chegou perto: acorda
    if (o.ac === 'sleep' && !o.nap) { if (o.wk === undefined) o.wk = rnd(0, 25); if (!inWin(o.nm) && !inWin(o.nm, o.wk)) { o.wk = undefined; interrupt(o); } }   // amanheceu (ou anoiteceu, para os noturnos): acorda, cada um num momento
    if (o.ac && o.ac !== 'drinkgo' && o.ac !== 'watergo' && o.ac !== 'landgo' && o.ac !== 'fruitgo' && o.ac !== 'carriongo' && o.ac !== 'wake') { if ((o.acT -= dt) <= 0) endAct(o); continue; }   // comendo, bebendo, parado, se limpando, dormindo
    if (o.ac === 'wake') { continue; }
    let want = null, wander = false, hold = false; o.hold = false;
    { const pq = o.prey && A.get(o.prey); o.near = o.ac === 'drinkgo' || !!(pq && pq.nm === 'caranguejo'); o.mg = o.near ? 12 : 30; if (!safe(o.x, o.y, o.mg)) o.mg = safe(o.x, o.y, 12) ? 12 : 3; }   // se já está colado na água, deixa andar para sair em vez de ficar preso   // beber ou caçar caranguejo: pode chegar bem perto da água
    if (o.ac === 'watergo' || o.ac === 'landgo') {   // gaivota voa até a água (para boiar/pescar) ou de volta para a areia
      o.acT -= dt; const a = o.dd * .7854; o.run = true;
      const arrived = o.ac === 'watergo' ? blocked(o.x, o.y) : safe(o.x, o.y, 20);
      if (arrived) { if (o.ac === 'watergo') { o.run = false; setAc(o, o.then === 'fish' ? 'dive' : 'float', o.then === 'fish' ? 1 : rnd(...HAB.gull.float)); } else { o.ac = ''; o.run = false; o.tm = rnd(2, 5); } continue; }
      if (o.acT <= 0) { o.ac = ''; o.run = false; o.tm = rnd(2, 4); continue; }
      move(o, a, o.r * .7 * dt, false); continue;
    }
    if (o.ac === 'carriongo') {   // anda até o bicho morto e come (a carcaça some)
      o.acT -= dt; const q = A.get(o.carc);
      if (!q || !q.dead || o.acT <= 0) { o.ac = ''; o.carc = 0; o.tm = rnd(2, 5); continue; }
      const a = Math.atan2(q.y - o.y, q.x - o.x);
      if (Math.hypot(q.x - o.x, q.y - o.y) < 30) { if (o.nm === 'urso') for (const z of A.values()) if (z !== o && !z.dead && z.eat > 0 && (z.nm === 'wolf' || z.nm === 'fox' || z.nm === 'lince') && Math.hypot(z.x - q.x, z.y - q.y) < 70) { z.eat = 0; z.flT = 4; z.fl = { x: o.x, y: o.y }; z.hg = Math.max(0, z.hg - 40); z.sat = 0; STATS.roubos = (STATS.roubos || 0) + 1; }   // urso rouba a refeição do predador menor
      A.delete(q.id); o.carc = 0; o.hg = Math.min(100, o.hg + 55); o.th = Math.min(100, o.th + 10); o.dn = ((Math.round(a / .7854) % 8) + 8) & 7; setAc(o, 'eat', rnd(8, 12)); o.scav = 1; continue; }
      o.run = false; if (!move(o, a, o.w * dt, false)) { o.ac = ''; o.carc = 0; o.tm = rnd(2, 5); } continue;
    }
    if (o.ac === 'fruitgo') {   // anda até o fruto; chegando, come (o fruto some para todos)
      o.acT -= dt; const f = fruitHooks && fruitHooks.get(o.fid);
      if (!f || o.acT <= 0) { o.ac = ''; o.tm = rnd(2, 5); continue; }
      const a = Math.atan2(f.y - o.y, f.x - o.x);
      if (Math.hypot(f.x - o.x, f.y - o.y) < 24) { const tkn = fruitHooks.take(o.fid); if (tkn) { o.hg = Math.min(100, o.hg + 12); o.seed = tkn.sp; o.seedAt = Date.now() + rnd(30000, 90000); o.dn = ((Math.round(a / .7854) % 8) + 8) & 7; setAc(o, 'eat', rnd(...HAB[o.nm].eat)); } else { o.ac = ''; o.tm = rnd(1, 3); } continue; }
      o.run = false; if (!move(o, a, o.w * dt, false)) { o.ac = ''; o.tm = rnd(2, 5); } continue;
    }
    if (o.ac === 'drinkgo') {   // anda até a beira da água
      o.acT -= dt; let a = o.dd * .7854, c = Math.cos(a), sn = Math.sin(a);
      if (o.pl) {   // vai até a poça (ela pode secar no caminho)
        const pl = poolNear(o.x, o.y, 700); if (!pl || pl.id !== o.pl) { o.pl = 0; o.ac = ''; o.tm = rnd(2, 5); continue; }
        a = Math.atan2(pl.y - o.y, pl.x - o.x); o.dd = ((Math.round(a / .7854) % 8) + 8) & 7;
        if (Math.hypot(pl.x - o.x, pl.y - o.y) < pl.r * .75 + 24) { setAc(o, 'drink', rnd(...HAB[o.nm].drink)); o.dn = o.dd; o.pl = 0; continue; }
        if (o.acT <= 0) { o.pl = 0; o.ac = ''; o.tm = rnd(2, 5); o.nodrink = Date.now() + 120000; continue; }
        o.run = false; if (!move(o, a, o.w * dt, false)) { o.pl = 0; o.ac = ''; o.tm = rnd(2, 5); o.nodrink = Date.now() + 120000; } continue;
      }
      if (blocked(o.x + c * 36, o.y + sn * 36)) { setAc(o, 'drink', rnd(...HAB[o.nm].drink)); o.dn = o.dd; continue; }
      if (o.acT <= 0) { o.ac = ''; o.tm = rnd(2, 5); o.nodrink = Date.now() + 120000; continue; }
      o.run = false; if (!move(o, a, o.w * dt, false)) { o.ac = ''; o.tm = rnd(2, 5); o.nodrink = Date.now() + 120000; } continue;
    }
    if (o.fear > 0) { o.fear -= dt; want = Math.atan2(o.y - np.y, o.x - np.x); o.run = true; }   // machucado pelo jogador: foge
    else if (onPlayer) {
      want = Math.atan2(np.y - o.y, np.x - o.x); o.run = true;
      if (nd < 40) { hold = true; o.dn = ((Math.round(want / .7854) % 8) + 8) & 7; if (o.cd <= 0) { o.cd = pr[1]; o.bt = .7; if (hurtFn) hurtFn(np, pr[0]); else send(np, { t: 'd', d: pr[0], nm: o.nm }); } }
    }
    else if (o.flT > 0) { o.flT -= dt; if (o.react > 0) { o.react -= dt; hold = true; } else { want = Math.atan2(o.y - o.fl.y, o.x - o.fl.x); o.run = true; } }   // percebeu o predador: pára um instante e foge (mantém a fuga por um tempo mínimo)
    else if (o.prey) {
      const q = A.get(o.prey);
      if (!q || q.dead) o.prey = 0;
      else {
        o.huntT -= dt; const d = Math.hypot(q.x - o.x, q.y - o.y); want = Math.atan2(q.y - o.y, q.x - o.x);
        o.run = d < 190; o.burst = d < 190;   // chega de mansinho (sem ser notado) e dispara no final
        if (d < 48 && o.cd > 0 && !(o.bt > 0)) { hold = true; o.dn = ((Math.round(want / .7854) % 8) + 8) & 7; }   // colado na presa esperando o próximo bote: fica parado (não corre no lugar)
        if (d < 48 && o.cd <= 0) {   // bote
          o.cd = ACD[o.nm]; o.bt = .7; q.hp -= o.riv ? ADMG[o.nm] * .5 : ADMG[o.nm]; q.hurtAt = Date.now(); q.flT = 3; q.fl = { x: o.x, y: o.y }; q.stun = .45;
          if (o.riv && q.hp > 0 && (++o.rivH >= 3 || Math.random() < .3)) { o.prey = 0; o.riv = 0; o.sat = 120; o.run = false; hold = true; }   // briga de rival: dá uns botes e larga
          if (q.hp <= 0) { kill(q); STATS.kills++; o.prey = 0; o.eat = 15; o.sat = 240; o.hg = Math.min(100, o.hg + 70); o.th = Math.min(100, o.th + 20); o.run = false; hold = true; }
        }
        if (o.prey && o.huntT <= 0) { o.prey = 0; o.sat = 20; STATS.giveups++; }   // desistiu: a presa escapou
      }
    }
    if (o.bt > 0) { o.bt -= dt; o.run = false; continue; }
    if (hold) { o.run = false; o.hold = true; continue; }
    if (want === null) {   // sem pressa: caminha devagar, de vez em quando para, come, bebe, se limpa ou dorme
      o.run = false; o.burst = false;
      if (o.tm <= 0) { chooseAct(o); if (o.ac) continue; o.tm = rnd(3, 8); o.dn = (o.dn + [0, 0, 1, -1, 2, -2][(Math.random() * 6) | 0] + 8) & 7; }
      if (MOM[o.nm]) {   // filhote: fica perto da mãe (anda até ela quando se afasta; corre se ela corre)
        if (!o.mom || !A.get(o.mom) || A.get(o.mom).dead || (o.momT = (o.momT || 0) - dt) < 0) { o.momT = 3; let b = 0, bd = 900; for (const q of A.values()) { if (q.nm !== MOM[o.nm] || q.dead) continue; const d = Math.hypot(q.x - o.x, q.y - o.y); if (d < bd) { bd = d; b = q.id; } } o.mom = b; }
        const m = o.mom && A.get(o.mom); if (m) { o.mdist = Math.hypot(m.x - o.x, m.y - o.y); if (o.mdist > 110) { want = Math.atan2(m.y - o.y, m.x - o.x); o.run = o.mdist > 260 || (m.run && o.mdist > 150); o.burst = false; } }
      }
      if (want === null) { want = o.dn * .7854; wander = true; }
    }
    if (!wander) { o.tm = .4; o.rt = (o.rt || 0) + dt; } else o.rt = Math.max(0, (o.rt || 0) - dt);
    let v = o.run ? o.r : o.w; if (o.burst) v *= 1.15; if (!wander && !o.prey && o.rt > 3) v *= .75; if (o.hp < o.mhp * .5) v *= .75;   // presa cansa na correria; machucado fica lento
    const moved = move(o, want, v * dt, wander);
    if (!wander && o.prey) { if (!moved) { o.stk = (o.stk || 0) + dt; if (o.stk > 1.2) { o.prey = 0; o.sat = 30; o.stk = 0; STATS.giveups++; STATS.stuck = (STATS.stuck || 0) + 1; STATS[o.nm] = (STATS[o.nm] || 0) + 1; } } else o.stk = 0; }   // não consegue chegar na presa (água no caminho): desiste em vez de ficar indo e voltando
    if (!wander && !o.prey) {   // fugindo/assustado e encurralado (água ou borda na frente): não fica correndo parado; desiste da fuga, anda para outro lado e ignora o susto por uns 4 s
      if (!moved) { o.cn = (o.cn || 0) + dt; if (o.cn > .7) { o.cn = 0; o.fear = 0; o.flT = 0; o.react = 0; o.run = false; o.calm = now + 4000; o.tm = rnd(.6, 1.6); o.dn = (o.dn + 2 + ((Math.random() * 5) | 0)) & 7; } } else o.cn = 0;
    }
    if (!moved && wander) { o.tm = rnd(.8, 2); o.dn = (o.dn + (Math.random() < .5 ? 2 : -2) + 8) & 7; }
  }
}

/* bichos perto do jogador: [id, nome, x, y, direção, correndo, tempo de mordida, pousado, altura, estado (0 normal, 1 morto, 2 comendo), segundos desde a morte] */
export function popAnimals() { const c = {}; let n = 0; for (const o of A.values()) if (!o.dead) { c[o.nm] = (c[o.nm] || 0) + 1; n++; } return { total: n, especies: c, nascidos: STATS.nasc, cresceram: STATS.cresc, migraram: STATS.migr, foram_embora: away.length, mortes: STATS.kills }; }
export function nearAnimals(p, rx = 1700, ry = 1400) {
  const out = [], now = Date.now();
  for (const o of A.values()) { if (Math.abs(o.x - p.x) > rx || Math.abs(o.y - p.y) > ry) continue; out.push([o.id, o.nm, Math.round(o.x), Math.round(o.y), o.dn, o.run ? 1 : 0, o.bt > 0 ? Math.round(o.bt * 100) / 100 : 0, o.pk ? 1 : 0, o.pk ? o.lift : 0, o.dead ? 1 : o.eat > 0 ? 2 : o.ac && ACODE[o.ac] ? ACODE[o.ac] : o.hold ? 3 : 0, o.dead ? Math.round((now - o.dead) / 100) / 10 : o.ac0 && o.ac && ACODE[o.ac] ? Math.round((now - o.ac0) / 100) / 10 : 0]); }
  return out;
}

/* golpe de um jogador num bicho; devolve { morreu, carne, couro } ou null se o golpe não vale */
export function hitAnimal(p, id, dmg) {   // dmg já vem calculado pelo servidor (arma do jogador)
  const o = A.get(id); if (!o || o.dead) return null;
  if (Math.hypot(o.x - p.x, o.y - p.y) > (+p.wp === 4 ? 340 : 170)) return null;   // folga para lag (arco: a flecha voa até 300 px)
  dmg = Math.max(1, Math.min(30, +dmg || 6));
  o.hibOff = Date.now() + 120000; o.hp -= dmg; o.fear = PRED[o.nm] ? 0 : 3; if (PRED[o.nm]) o.cd = Math.min(o.cd, .3); o.prey = 0;
  if (o.hp > 0) return { morreu: false };
  kill(o);
  return { morreu: true, nm: o.nm, carne: Math.max(1, Math.round(o.mhp / 30)), couro: o.mhp >= 45 ? 1 : 0 };
}

const ES = { eat: 'comendo', fruitgo: 'indo comer', drink: 'bebendo', drinkgo: 'indo beber', sleep: 'dormindo', down: 'deitando', wake: 'acordando', idle: 'descansando', float: 'boiando', dive: 'pescando', fish: 'pescando', watergo: 'indo à água', landgo: 'pousando', hide: 'escondido' };
function estado(o) {   // o que o bicho está fazendo agora (para o painel)
  if (o.dead) return 'morto'; if (o.hib) return o.nm === 'urso' || o.nm === 'cobra' ? 'hibernando' : 'parado no frio'; if (o.birthT > 0) return 'parindo'; if (o.mate > 0) return 'acasalando'; if (o.alT > 0) return 'alerta'; if (o.bt > 0) return 'atacando'; if (o.prey) return 'caçando'; if (o.flT > 0 || o.fear > 0) return 'fugindo'; if (o.eat > 0) return 'comendo a caça';
  if (o.ac === 'eat' && o.scav) return 'comendo carniça'; if (o.ac === 'carriongo') return 'indo à carniça'; if (o.mom && o.mdist > 140 && !o.ac) return 'seguindo a mãe';
  if (o.ac === 'groom') return o.nm === 'wolf' ? 'uivando' : 'se limpando'; if (o.ac && ES[o.ac]) return ES[o.ac]; if (o.react > 0) return 'alerta'; if (o.gest > 0 && !o.run) return 'grávida'; return o.run ? 'correndo' : 'andando';
}
export function animalInfo(id) { const o = A.get(id | 0); if (!o || o.dead) return null; return { t: 'at', i: o.id, nm: o.nm, hp: Math.round(o.hp), mhp: o.mhp, hg: Math.round(o.hg), th: Math.round(o.th), es: estado(o) }; }
