/* Frutos que caem das árvores no outono (castanheiro: ouriço, nogueira: noz, abeto: pinha). O servidor sorteia, avisa todos e decide quem pegou primeiro. */
import { treeList, cut } from './animals.js';

const SEAS = 1440000;                         // 1 estação = 1 dia do jogo = 24 min (igual ao cliente)
const KIND = {                                // espécie (ordem do jogo: abeto, tília, nogueira, álamo, castanheiro, olmo, freixo)
  0: { sp: 'abeto', it: null, n: 0, h: 150, life: 10000, a: 1, b: 2 },
  2: { sp: 'nogueira', it: 'walnut', n: 1, h: 150, life: 25000, a: 1, b: 1.45 },
  7: { sp: 'carvalho', it: null, n: 0, h: 150, life: 25000, a: 1, b: 1.45 },
  9: { sp: 'faia', it: null, n: 0, h: 150, life: 25000, a: 1, b: 1.45 },
  4: { sp: 'castanheiro', it: 'chestnut', n: 2, h: 148, life: 25000, a: 1, b: 1.75 },
};
const MAXF = 28, EVERY = 1100, LAND = 2300;   // no máximo 28 frutos no chão; um sorteio a cada 1,1 s; só pega depois de pousar
export const fruits = new Map();
let ALL = null, onExpire = null;
export const setOnExpire = fn => { onExpire = fn; };   // fruto que ninguém pegou nem comeu (pode virar muda)              // id -> fruto
let seq = 0, nextAt = 0;
const season = now => (now / SEAS) % 4;

/* sorteia um fruto perto de algum jogador (só onde alguém vê) e manda para todos */
export function stepFruits(now, list, all) {
  ALL = all; for (const [id, f] of fruits) if (now - f.t0 > f.life + 1500) { fruits.delete(id); if (onExpire) onExpire(f); }
  if (now < nextAt || !list.length || fruits.size >= MAXF) return; nextAt = now + EVERY; if (Math.random() > .8) return;
  const me = list[(Math.random() * list.length) | 0], ph = season(now), c = [];
  for (const t of treeList()) {
    const K = KIND[t[1]]; if (!K || Math.abs(t[2] - me.x) > 420 || Math.abs(t[3] - me.y) > 300 || cut.has(t[0])) continue;
    const p = (ph + t[4] + 4) % 4; if (p < K.a || p >= K.b) continue; c.push([t, K]);
  }
  if (!c.length) return; const [t, K] = c[(Math.random() * c.length) | 0];
  const f = { id: ++seq, k: t[0], sp: K.sp, it: K.it, n: K.n, life: K.life, x: Math.round(t[2] + (Math.random() - .5) * 70), y: Math.round(t[3] + 2 + Math.random() * 24), h: Math.round(K.h * (.35 + Math.random() * .35)), d: Math.round((.3 + Math.random() * .25) * 100) / 100, t0: now };
  fruits.set(f.id, f); all({ t: 'fr', f: [pub(f, now)] });
}
const pub = (f, now) => ({ i: f.id, k: f.k, sp: f.sp, x: f.x, y: f.y, h: f.h, d: f.d, age: now - f.t0 });
export const fruitsFor = now => { const a = []; for (const f of fruits.values()) a.push(pub(f, now)); return a; };

/* jogador pegou: confere que o fruto existe, já pousou, dá para pegar e está perto */
export function pickFruit(me, id, now, send, all) {
  const f = fruits.get(id | 0); if (!f) { send(me, { t: 'fp', i: id | 0 }); return; }
  if (!f.it || now - f.t0 < LAND || Math.abs(f.x - me.x) > 70 || Math.abs(f.y - me.y) > 60) return;
  fruits.delete(f.id); me.inv[f.it] = Math.min(999, me.inv[f.it] + f.n);
  all({ t: 'fp', i: f.id }); send(me, { t: 'fg', k: f.it, n: f.n }); send(me, { t: 'inv', ...me.inv });
}

/* para os bichos: fruto pousado mais perto, pegar pelo id e comer (some para todos) */
export const getFruit = id => { const f = fruits.get(id); return f && Date.now() - f.t0 > LAND ? f : null; };
export function nearFruit(x, y, r) { let b = null, bd = r; const now = Date.now(); for (const f of fruits.values()) { if (now - f.t0 < LAND) continue; const d = Math.hypot(f.x - x, f.y - y); if (d < bd) { bd = d; b = f; } } return b; }
export function eatFruit(id) { const f = getFruit(id); if (!f) return null; fruits.delete(id); if (ALL) ALL({ t: 'fp', i: id }); return f; }   // devolve o fruto comido (o bicho solta a semente depois)
