/* Animais do servidor (etapa 2): o servidor decide onde cada bicho está e o que faz; os jogadores só desenham.
   Terreno: lv.bin = grade 161x161 (0 água, 1 areia, 2 grama) gerada pelo próprio jogo. Se o relevo do jogo mudar, gere de novo. */
import fs from 'node:fs';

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
export const obj = (tx, ty) => { if (tx < 0 || ty < 0 || tx >= W || ty >= H || gm[ty * W + tx] === 0) return 0; const h = hi(tx * 7 + 1, ty * 13 + 5); return h < 470 ? 1 : h < 590 ? 2 : 0; };   // 1 árvore, 2 moita
const trunk = (tx, ty) => [tx * T + 32 + (((hi(tx, ty + 9) - 512) * 30) >> 10), ty * T + 40 + (((hi(tx + 4, ty) - 512) * 20) >> 10)];
export const cut = new Map();   // árvores/moitas cortadas: chave -> hora do corte (rebrotam depois de REGROW)
const REGROW = 10 * 60 * 1000;
export function cutTree(p, key) {   // 1 cortou, 2 já estava cortada, 0 inválido
  const tx = Math.floor(key / 100000), ty = key % 100000;
  if (!(key > 0) || !obj(tx, ty)) return 0;
  const [qx, qy] = trunk(tx, ty); if (Math.hypot(qx - p.x, qy - p.y) > 260) return 0;
  if (cut.has(key)) return 2; cut.set(key, Date.now()); return 1;
}
export function regrow(broadcast) { const now = Date.now(); for (const [k, t] of cut) if (now - t > REGROW) { cut.delete(k); broadcast({ t: 'tg', k, g: 0 }); } }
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
    if (!th) for (const q of A.values()) if (PRED[q.nm] && Math.abs(q.x - o.x) < 220 && Math.abs(q.y - o.y) < 220 && Math.hypot(q.x - o.x, q.y - o.y) < 220) { th = [q.x, q.y]; break; }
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
const nearLand = (x, y) => !blocked(x, y) || !blocked(x + 36, y) || !blocked(x - 36, y) || !blocked(x, y + 36) || !blocked(x, y - 36);

/* nome, quantidade no mapa 300x300, andar, correr, modo rápido (igual ao jogo) */
const SP = [['wolf', 80, 36.0, 101.2], ['urso', 40, 30.0, 93.8], ['boar', 120, 28.5, 81.0], ['deer', 120, 31.5, 96.0], ['fawn', 80, 33.0, 88.5], ['rabbit', 160, 27.0, 90.0], ['fox', 80, 33.0, 105.0], ['esquilo', 120, 34.5, 93.8], ['lince', 80, 33.0, 96.0],
  ['gator', 40, 24.0, 75.0], ['woodpecker', 80, 25.5, 25.5, 'fly'], ['urubu', 80, 22.5, 22.5, 'fly'], ['gull', 80, 25.5, 78.8, 'fly'], ['caranguejo', 120, 37.5, 112.5], ['fox_cria', 40, 28.5, 75.0], ['rabbit_cria', 80, 25.5, 67.5], ['lince_cria', 40, 28.5, 75.0], ['esquilo_cria', 40, 30.0, 78.8]];
const HPT = { wolf: 60, urso: 130, boar: 70, deer: 50, fawn: 25, rabbit: 12, fox: 28, esquilo: 8, lince: 45, gator: 110, woodpecker: 8, urubu: 14, gull: 10, caranguejo: 12, fox_cria: 14, rabbit_cria: 8, lince_cria: 18, esquilo_cria: 5 };
const PRED = { wolf: [8, 1.8], urso: [16, 2.2], boar: [7, 1.8], lince: [6, 1.6], gator: [14, 2.4] };   // dano e intervalo de quem ataca
const ROW = new Map(SP.map(r => [r[0], r]));
const rnd = (a, b) => a + Math.random() * (b - a);
const A = new Map();           // id -> bicho
const respawn = [];            // { nm, t }
let nextId = 1;

const BEACH = new Set(['rabbit', 'deer', 'fawn', 'caranguejo', 'esquilo', 'fox', 'gull', 'boar']);
const sand = (x, y) => { const tx = Math.floor(x / T), ty = Math.floor(y / T); return tx >= 0 && ty >= 0 && tx < W && ty < H && lv[ty * VW + tx] === 1; };
function place(nm, players, minPlayer) {
  let x = 0, y = 0;
  for (let t = 0; t < 40; t++) {
    x = rnd(T * 3, (W - 3) * T); y = rnd(T * 3, (H - 3) * T);
    if (nm !== 'gator' && ROW.get(nm)[4] !== 'fly' && (nm === 'caranguejo' ? !nearLand(x, y) : blocked(x, y))) continue;
    if (BEACH.has(nm) && t < 39 && Math.random() < .6 && !sand(x, y)) continue;   // boa parte nasce na areia da praia
    if (nm === 'gator' && !blocked(x, y) && t < 39) continue;   // jacaré começa na água quando dá
    let ok = true; for (const p of players) if (Math.hypot(p.x - x, p.y - y) < minPlayer) { ok = false; break; }
    if (ok) break;
  }
  return [x, y];
}
function make(nm, players, minPlayer) {
  const [x, y] = place(nm, players, minPlayer), row = ROW.get(nm);
  const o = { id: nextId++, nm, w: row[2], r: row[3], fast: row[4] || 'run', x, y, dn: (Math.random() * 8) | 0, run: false, tm: rnd(.5, 4), hp: HPT[nm] || 20, mhp: HPT[nm] || 20, cd: 0, fear: 0, bt: 0 };
  if (nm === 'woodpecker') { const t = findTree(x, y, 6); if (t) perch(o, t[0], t[1]); }
  A.set(o.id, o); return o;
}
export function dumpAnimals() { return { a: [...A.values()].map(o => [o.nm, Math.round(o.x), Math.round(o.y), o.hp, o.dn]), r: respawn.map(q => [q.nm, Math.round(q.t)]) }; }   // para o salvamento
export function initAnimals(saved) {
  if (saved && Array.isArray(saved.a) && saved.a.length) {   // volta os bichos de onde estavam
    for (const [nm, x, y, hp, dn] of saved.a) {
      if (!ROW.has(nm)) continue; const row = ROW.get(nm);
      const o = { id: nextId++, nm, w: row[2], r: row[3], fast: row[4] || 'run', x, y, dn: dn | 0, run: false, tm: rnd(.5, 4), hp: Math.min(hp, HPT[nm] || 20), mhp: HPT[nm] || 20, cd: 0, fear: 0, bt: 0 };
      if (nm === 'woodpecker') { const t = findTree(x, y, 6); if (t) perch(o, t[0], t[1]); }
      A.set(o.id, o);
    }
    for (const [nm, t] of saved.r || []) if (ROW.has(nm)) respawn.push({ nm, t });
    return A.size;
  }
  const start = [{ x: 1037, y: 1658 }];   // ninguém nasce em cima do ponto de início
  for (const [nm, c0] of SP) { const c = Math.max(1, Math.round(c0 * W * H / 45000)); for (let k = 0; k < c; k++) make(nm, start, PRED[nm] ? 900 : 250); }
  return A.size;
}

/* um passo de simulação; send(player, msg) avisa o jogador atacado */
export function stepAnimals(dt, players, send) {
  for (let k = respawn.length - 1; k >= 0; k--) { const q = respawn[k]; q.t -= dt; if (q.t <= 0) { respawn.splice(k, 1); make(q.nm, players, 1800); } }
  if (!players.length) return;
  for (const o of A.values()) {
    let np = null, nd = 1e9;   // jogador mais perto (mas fica no mesmo alvo enquanto ele estiver por perto, para não alternar entre dois jogadores)
    if (o.tp) { const q = players.find(p => p.id === o.tp); if (q) { const d = Math.hypot(q.x - o.x, q.y - o.y); if (d < 420) { np = q; nd = d; } } }
    if (!np) { o.tp = 0; for (const p of players) { const d = Math.hypot(p.x - o.x, p.y - o.y); if (d < nd) { nd = d; np = p; } } if (np && nd < 300) o.tp = np.id; }
    if (!np || nd > 2400) continue;   // longe de todos: fica parado (não gasta nada)
    o.tm -= dt; o.cd -= dt;
    if (o.nm === 'woodpecker' && wpTick(o, dt, nd, np)) continue;
    const pr = PRED[o.nm]; let stop = false, chase = false;
    if (o.fear > 0) { o.fear -= dt; const al = Math.atan2(o.y - np.y, o.x - np.x), cd = Math.abs(((al - o.dn * .7854 + 9.4248) % 6.2832) - 3.1416); if (cd > .6) o.dn = (Math.round(al / .7854) + 8) & 7; o.run = true; o.tm = .4; }
    else if (pr && nd < 220 && Date.now() > np.grace && !(np.inW && o.nm !== 'gator')) {
      const al = Math.atan2(np.y - o.y, np.x - o.x), nn = (Math.round(al / .7854) + 8) & 7, cd = Math.abs(((al - o.dn * .7854 + 9.4248) % 6.2832) - 3.1416); if (cd > .6) o.dn = nn;
      o.run = true; o.tm = .3; chase = true;
      if (nd < 40) { stop = true; if (o.cd <= 0) { o.cd = pr[1]; o.bt = .7; send(np, { t: 'd', d: pr[0], nm: o.nm }); } }
    }
    else if (o.tm <= 0) { o.tm = rnd(1.5, 5); o.dn = (Math.random() * 8) | 0; o.run = Math.random() < .3; }
    if (o.tm <= 0) o.tm = rnd(1.5, 5);
    if (o.bt > 0) { o.bt -= dt; stop = true; }
    if (stop) continue;
    const v = o.run ? o.r : o.w, ang = o.dn * .7854, nx = o.x + Math.cos(ang) * v * dt, ny = o.y + Math.sin(ang) * v * dt;
    const bad = (x, y) => x < T * 2 || x > (W - 2) * T || y < T * 2 || y > (H - 2) * T || (o.fast !== 'fly' && o.nm !== 'gator' && (o.nm === 'caranguejo' ? !nearLand(x, y) : blocked(x, y)));
    if (!bad(nx, ny)) { o.x = nx; o.y = ny; }
    else if (chase) { if (!bad(nx, o.y)) o.x = nx; else if (!bad(o.x, ny)) o.y = ny; }
    else { o.dn = (o.dn + 4) & 7; o.tm = rnd(1.5, 4); }
  }
}

/* bichos perto do jogador: [id, nome, x, y, direção, correndo, tempo de mordida] */
export function nearAnimals(p, rx = 1700, ry = 1400) {
  const out = [];
  for (const o of A.values()) { if (Math.abs(o.x - p.x) > rx || Math.abs(o.y - p.y) > ry) continue; out.push([o.id, o.nm, Math.round(o.x), Math.round(o.y), o.dn, o.run ? 1 : 0, o.bt > 0 ? Math.round(o.bt * 100) / 100 : 0, o.pk ? 1 : 0, o.pk ? o.lift : 0]); }
  return out;
}

/* golpe de um jogador num bicho; devolve { morreu, carne, couro } ou null se o golpe não vale */
export function hitAnimal(p, id, dmg) {   // dmg já vem calculado pelo servidor (arma do jogador)
  const o = A.get(id); if (!o) return null;
  if (Math.hypot(o.x - p.x, o.y - p.y) > 170) return null;   // folga para lag
  dmg = Math.max(1, Math.min(30, +dmg || 6));
  o.hp -= dmg; o.fear = PRED[o.nm] ? 0 : 3; if (PRED[o.nm]) o.cd = Math.min(o.cd, .3);
  if (o.hp > 0) return { morreu: false };
  A.delete(id); respawn.push({ nm: o.nm, t: 150 });
  return { morreu: true, nm: o.nm, carne: Math.max(1, Math.round(o.mhp / 30)), couro: o.mhp >= 45 ? 1 : 0 };
}
