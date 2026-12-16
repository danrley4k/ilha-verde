/* Peixes do mundo: quantidade limitada, os mesmos para todos os jogadores. Nadam, comem, às vezes pulam e (raro) caem na areia,
   onde se debatem por muito tempo até morrer. Morto some e só volta bem depois. */
import fs from 'fs';
import { T, W, H, blocked } from './animals.js';
const fw = new Uint8Array(fs.readFileSync(new URL('./fw.bin', import.meta.url)));   // 1 = água funda (onde peixe nada), gerada pelo jogo
const rnd = (a, b) => a + Math.random() * (b - a);
const okW = (x, y) => { const tx = Math.floor(x / T), ty = Math.floor(y / T); return tx > 0 && ty > 0 && tx < W - 1 && ty < H - 1 && fw[ty * W + tx] === 1; };
const okF = (x, y) => okW(x, y) && okW(x + 30, y) && okW(x - 30, y) && okW(x, y + 30) && okW(x, y - 30) && okW(x + 21, y + 21) && okW(x - 21, y - 21) && okW(x + 21, y - 21) && okW(x - 21, y + 21);
export const FISHN = +process.env.FISH || 28;
export const ST = { swim: 0, eat: 1, jump: 2, flop: 3, die: 4, dead: 5 };
const F = new Map(), respawn = []; let nextId = 1;
const JUMP = 1.7, EAT = 1.7, DIE = 1.7, FLOP = 45, BODY = 60, BACK = 300;   // duração (s) do pulo, da refeição, da morte, de se debater em terra, do corpo e da volta de um peixe novo
function make() {
  for (let t = 0; t < 400; t++) { const x = rnd(T * 2, (W - 2) * T), y = rnd(T * 2, (H - 2) * T); if (!okF(x, y)) continue; const o = { id: nextId++, x, y, a: rnd(0, 6.283), sp: rnd(22, 36), st: 0, t: rnd(1, 3), ac0: Date.now() }; F.set(o.id, o); return o; }
  return null;
}
export function initFish() { for (let i = 0; i < FISHN; i++) make(); return F.size; }
const set = (o, st, t) => { o.st = st; o.t = t; o.ac0 = Date.now(); };
function landSpot(o) {   // areia perto, na direção de algum lado: onde o peixe pode cair pulando
  const ds = []; for (let d = 0; d < 8; d++) { const a = d * .7854; for (const r of [90, 130, 170, 210, 250]) { const x = o.x + Math.cos(a) * r, y = o.y + Math.sin(a) * r; if (!blocked(x, y) && x > T * 2 && y > T * 2 && x < (W - 2) * T && y < (H - 2) * T) { ds.push({ x, y, a }); break; } } }
  return ds.length ? ds[(Math.random() * ds.length) | 0] : null;
}
export function stepFish(dt, players) {
  for (let k = respawn.length - 1; k >= 0; k--) { respawn[k] -= dt; if (respawn[k] <= 0) { respawn.splice(k, 1); make(); } }
  if (!players.length) return;
  for (const [id, o] of F) {
    o.t -= dt;
    if (o.st === 0) {
      if (o.t <= 0) {
        const r = Math.random();
        if (r < .16) set(o, 1, EAT * (Math.random() < .4 ? 2 : 1));   // come (parado, perto da superfície)
        else if (r < .20) { const ls = Math.random() < .05 ? landSpot(o) : null; o.land = ls; if (ls) o.a = ls.a; set(o, 2, JUMP); }   // pula; raramente cai na areia
        else { o.a += (Math.random() - .5) * 2; o.t = rnd(1.5, 4.5); }
      }
      const nx = o.x + Math.cos(o.a) * o.sp * dt, ny = o.y + Math.sin(o.a) * o.sp * dt;
      if (okF(nx, ny)) { o.x = nx; o.y = ny; } else { o.a += 2.2 + Math.random(); o.t = Math.min(o.t, .6); }
    } else if (o.st === 1) { if (o.t <= 0) set(o, 0, rnd(1.5, 4)); }
    else if (o.st === 2) {
      if (o.land) { const k = Math.min(1, dt / Math.max(.05, o.t)); o.x += (o.land.x - o.x) * k; o.y += (o.land.y - o.y) * k; }
      else { const nx = o.x + Math.cos(o.a) * o.sp * 1.4 * dt, ny = o.y + Math.sin(o.a) * o.sp * 1.4 * dt; if (okF(nx, ny)) { o.x = nx; o.y = ny; } }
      if (o.t <= 0) { if (o.land) { o.x = o.land.x; o.y = o.land.y; o.land = null; set(o, 3, FLOP); } else set(o, 0, rnd(1.5, 4)); }
    }
    else if (o.st === 3) { if (o.t <= 0) set(o, 4, DIE); }
    else if (o.st === 4) { if (o.t <= 0) set(o, 5, BODY); }
    else if (o.st === 5) { if (o.t <= 0) { F.delete(id); respawn.push(BACK); } }
  }
}
/* peixes perto do jogador: [id, x, y, direção 0–7, estado, segundos no estado] */
export function nearFish(p, rx = 1400, ry = 1100) {
  const out = [], now = Date.now();
  for (const o of F.values()) { if (Math.abs(o.x - p.x) > rx || Math.abs(o.y - p.y) > ry) continue; out.push([o.id, Math.round(o.x), Math.round(o.y), ((Math.round(o.a / .7854) % 8) + 8) % 8, o.st, Math.round((now - o.ac0) / 100) / 10]); }
  return out;
}
