/* Mato rasteiro e cogumelos: mesmo sorteio do jogo (posições iguais no servidor e no cliente). Chave: moita 9000000+n, cogumelo 9500000+n */
import { gm, hi, treeList } from './animals.js';
export const SH_KEY = 9000000, MU_KEY = 9500000;
const T = 64, W = 80, H = 50, NSH = 320, NMU = 90;
let SH = null, MU = null;
export const SPS = ['aveleira', 'amoreira', 'azevinho', 'samambaia', 'framboesa', 'roseira', 'espinheiro', 'sabugueiro', 'zimbro', 'mirtilo', 'hera', 'campanulas', 'urtiga', 'tronco'];
const NEXTRA = 160, WX = [11, 22, 32, 42, 51, 62, 73, 83, 93, 100];
function build() {
  const tr = treeList().map(t => [t[2], t[3]]); SH = []; MU = [];
  const near = (x, y, r, L) => { for (const q of L) if (Math.abs(q[0] - x) < r && Math.abs(q[1] - y) < r && Math.hypot(q[0] - x, q[1] - y) < r) return true; return false; };
  for (let i = 0; i < 30000 && SH.length < NSH; i++) {
    const tx = hi(i * 11 + 5, 131) % W, ty = hi(i * 13 + 7, 151) % H;
    if (gm[ty * W + tx] !== 1 || (Math.abs(tx - 16) < 4 && Math.abs(ty - 25) < 4)) continue;
    const x = tx * T + 8 + hi(tx + 3, ty + i) % 48, y = ty * T + 20 + hi(ty + 9, tx + i) % 40;
    if (near(x, y, 52, tr) || near(x, y, 72, SH)) continue;
    const r = hi(i, 977) % 100; SH.push([x, y, r < 38 ? 3 : r < 58 ? 0 : r < 78 ? 1 : 2]);
  }
  for (let i = 40000; i < 80000 && SH.length < NSH + NEXTRA; i++) {   // plantas novas do sub-bosque: igual ao cliente
    const tx = hi(i * 11 + 5, 131) % W, ty = hi(i * 13 + 7, 151) % H;
    if (gm[ty * W + tx] !== 1 || (Math.abs(tx - 16) < 4 && Math.abs(ty - 25) < 4)) continue;
    const x = tx * T + 8 + hi(tx + 3, ty + i) % 48, y = ty * T + 20 + hi(ty + 9, tx + i) % 40;
    if (near(x, y, 52, tr) || near(x, y, 60, SH)) continue;
    const r = hi(i, 5555) % 100; let j = 0; while (r >= WX[j]) j++; SH.push([x, y, 4 + j]);
  }
  for (let i = 0; i < 6000 && MU.length < NMU; i++) {
    const t = tr[hi(i * 3, 5) % tr.length], a = hi(i, 41) / 1024 * 6.2832, d = 40 + hi(i, 43) % 60, x = Math.round(t[0] + Math.cos(a) * d), y = Math.round(t[1] + Math.sin(a) * d * .7 + 10);
    const tx = Math.floor(x / T), ty = Math.floor(y / T); if (tx < 1 || ty < 1 || tx >= W - 1 || ty >= H - 1 || gm[ty * W + tx] !== 1 || near(x, y, 30, MU) || near(x, y, 40, SH)) continue;
    MU.push([x, y, hi(i, 47) % 100 < 55 ? 0 : 1]);
  }
}
export const shrubs = () => { if (!SH) build(); return SH; };
export const mushrooms = () => { if (!MU) build(); return MU; };
export const shrubPos = key => { if (key >= MU_KEY) return mushrooms()[key - MU_KEY] || null; if (key >= SH_KEY) return shrubs()[key - SH_KEY] || null; return null; };

/* colheita: aveleira (avelã, fim do verão), amoreira (amora, fim do verão ao outono; espinhos machucam), cogumelos (outono e primavera). Cada moita dá uma vez por estação */
const SEAS = 1440000, pk = new Map(), season = now => (now / SEAS) % 4;
export const fruitOn = (sp, p) => sp === 0 ? p >= .5 && p < 1.05 : sp === 1 ? p >= .5 && p < 1.5 : sp === 4 || sp === 9 ? p >= .4 && p < 1 : false;
export const mushOn = p => (p >= 1.05 && p < 2) || (p >= 3.3 && p < 3.9);
export const pkList = now => { const si = Math.floor(now / SEAS), a = []; for (const [k, v] of pk) if (v === si) a.push(k); return a; };
export function pickMato(me, key, now, send, all, cut) {
  const q = shrubPos(key); if (!q || Math.hypot(q[0] - me.x, q[1] - me.y) > 90 || cut.has(key)) return;
  const p = season(now), si = Math.floor(now / SEAS);
  if (key >= MU_KEY) { if (!mushOn(p)) return; cut.set(key, now); all({ t: 'tg', k: key, g: 1 }); const it = q[2] ? 'amanita' : 'boleto'; me.inv[it] = Math.min(999, me.inv[it] + 1); send(me, { t: 'mg', k: it, n: 1 }); send(me, { t: 'inv', ...me.inv }); return; }
  if (!fruitOn(q[2], p) || pk.get(key) === si) return; pk.set(key, si); all({ t: 'pk', k: [key] });
  const it = q[2] === 0 ? 'hazelnut' : q[2] === 4 ? 'raspberry' : q[2] === 9 ? 'blueberry' : 'blackberry', n = 2 + Math.floor(Math.random() * 3); me.inv[it] = Math.min(999, me.inv[it] + n);
  if (q[2] === 1) me.hp = Math.max(1, me.hp - 2);   // espinhos
  send(me, { t: 'mg', k: it, n, e: q[2] === 1 ? 1 : 0 }); send(me, { t: 'inv', ...me.inv });
}

/* bichos comendo moita e cogumelo: cada um come o que come na vida real (urso e javali: avelã, amora, boleto; raposa: amora; esquilo: avelã e boleto; veado e filhote: avelã e amora) */
let ALL = null, CUTM = null; export const setMatoEnv = (all, cutMap) => { ALL = all; CUTM = cutMap; };
const DIET = { urso: [0, 1, 4, 9, 'm'], boar: [0, 1, 4, 9, 'm'], fox: [1, 4, 9], esquilo: [0, 'm'], deer: [0, 1, 4, 9], fawn: [0, 1, 4, 9], gamba: [1, 4, 9] }, SEED = ['aveleira', 'amoreira', 'azevinho'];
const free = (key, now) => {   // ainda tem comida nesse pé?
  const q = shrubPos(key); if (!q || (CUTM && CUTM.has(key))) return null; const p = season(now);
  if (key >= MU_KEY) return q[2] === 0 && mushOn(p) ? q : null;
  return fruitOn(q[2], p) && pk.get(key) !== Math.floor(now / SEAS) ? q : null;
};
export function nearMato(x, y, r, nm, now) {
  const d = DIET[nm]; if (!d) return null; let b = null, bd = r;
  const scan = (L, base) => { for (let i = 0; i < L.length; i++) { const q = L[i]; if (Math.abs(q[0] - x) > r || Math.abs(q[1] - y) > r) continue; if (base === MU_KEY ? (q[2] !== 0 || !d.includes('m')) : !d.includes(q[2])) continue; const dd = Math.hypot(q[0] - x, q[1] - y); if (dd < bd && free(base + i, now)) { bd = dd; b = { id: base + i, x: q[0], y: q[1] }; } } };
  scan(shrubs(), SH_KEY); scan(mushrooms(), MU_KEY); return b;
}
export const getMato = (key, now) => { const q = free(key, now); return q ? { id: key, x: q[0], y: q[1] } : null; };
export function eatMato(key, now) {   // devolve { sp: semente que o bicho vai espalhar (ou null) }
  const q = free(key, now); if (!q) return null;
  if (key >= MU_KEY) { CUTM.set(key, now); if (ALL) ALL({ t: 'tg', k: key, g: 1 }); return { sp: null }; }
  pk.set(key, Math.floor(now / SEAS)); if (ALL) ALL({ t: 'pk', k: [key] }); return { sp: SEED[q[2]] || null };
}
