/* Água da chuva: o servidor lê a chuva real (Open-Meteo, São Paulo) e mantém uma "umidade da ilha" de 0 a 1.
   Quanto mais úmido, mais poças e lagoas aparecem em lugares diferentes; na seca elas encolhem e somem.
   O mar e os rios do mapa não mudam. As poças não bloqueiam o caminho: o jogador anda por cima e os bichos vão beber nelas. */
const LAT = -23.55, LON = -46.63;                 // São Paulo
const FETCH_MS = 20 * 60 * 1000, GROW_MS = 90000, MAXP = 12, MINSEP = 320;
export const pools = new Map();                    // id -> { id, x, y, r, t0, end }
export const clima = { m: .3, rain: 0, at: 0, real: false };
let ENV = null, ALL = null, pid = 0, lastFetch = 0, lastSpawn = 0, lastShrink = 0;
export const setAguaEnv = (env, all) => { ENV = env; ALL = all; };

const pub = p => [p.id, p.x, p.y, p.r, p.t0, p.end || 0];
export const aguaMsg = () => ({ t: 'agua', m: Math.round(clima.m * 100) / 100, rain: clima.rain, real: clima.real ? 1 : 0, now: Date.now(), pl: [...pools.values()].map(pub) });
export const dumpAgua = () => ({ m: clima.m, pl: [...pools.values()].map(pub) });
export function loadAgua(d) { if (!d) return; if (typeof d.m === 'number') clima.m = d.m; for (const q of d.pl || []) { pools.set(q[0], { id: q[0], x: q[1], y: q[2], r: q[3], t0: q[4], end: q[5] || 0 }); if (q[0] > pid) pid = q[0]; } }
const push = () => { if (ALL) ALL(aguaMsg()); };

/* nível da poça (0 a 1): enche em 90 s depois de nascer e esvazia em 90 s depois que a seca começa */
export const poolLv = (p, now = Date.now()) => { let k = Math.min(1, (now - p.t0) / GROW_MS); if (p.end) k = Math.min(k, Math.max(0, 1 - (now - p.end) / GROW_MS)); return k; };
/* poça mais perto de (x, y) até o raio R, que já tenha um pouco de água */
export function poolNear(x, y, R) {
  let best = null, bd = R; const now = Date.now();
  for (const p of pools.values()) { if (p.end || poolLv(p, now) < .5) continue; const d = Math.hypot(p.x - x, p.y - y); if (d < bd) { bd = d; best = p; } }
  return best;
}

/* ---- chuva real ---- */
async function fetchWx(now) {
  lastFetch = now;
  try {
    const u = `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&hourly=precipitation&current=precipitation&past_days=3&forecast_days=1&timezone=UTC`;
    const r = await fetch(u, { signal: AbortSignal.timeout(8000) }); if (!r.ok) throw new Error('http ' + r.status);
    const j = await r.json(), T = j.hourly.time, P = j.hourly.precipitation; let s = 0;
    for (let i = 0; i < T.length; i++) { const h = (now - Date.parse(T[i] + 'Z')) / 3600000; if (h < 0 || h > 72 || P[i] == null) continue; s += P[i] * Math.pow(.5, h / 36); }   // chuva de 36 horas atrás vale metade
    clima.m = Math.max(0, Math.min(1, 1 - Math.exp(-s / 15))); clima.rain = (j.current && j.current.precipitation > .05) ? 1 : 0; clima.at = now; clima.real = true;
    console.log('clima real: umidade', clima.m.toFixed(2), 'chovendo', clima.rain, '(', s.toFixed(1), 'mm ponderados )');
  } catch (e) { console.log('clima: sem resposta (' + e.message + '), mantém a umidade anterior'); clima.real = false; }
  push();
}

/* ---- poças ---- */
function spot() {
  if (!ENV) return null;
  for (let n = 0; n < 60; n++) {
    const x = 160 + Math.random() * (ENV.W * ENV.T - 320), y = 160 + Math.random() * (ENV.H * ENV.T - 320), r = 80 + Math.random() * 70;
    if (ENV.blocked(x, y) || ENV.blocked(x - r, y) || ENV.blocked(x + r, y) || ENV.blocked(x, y - r * .7) || ENV.blocked(x, y + r * .7)) continue;
    let ok = true;
    for (const t of ENV.trees()) if (Math.hypot(t[2] - x, t[3] - y) < r * .8 + 20) { ok = false; break; }
    if (ok) for (const p of pools.values()) if (Math.hypot(p.x - x, p.y - y) < MINSEP) { ok = false; break; }
    if (!ok) continue;
    if (n < 30) { let near = false; for (const a of [0, 1, 2, 3, 4, 5, 6, 7]) for (const d of [260, 420]) if (ENV.blocked(x + Math.cos(a * .785) * d, y + Math.sin(a * .785) * d)) near = true; if (!near) continue; }   // nas primeiras tentativas prefere lugar baixo, perto da água
    return { x: Math.round(x), y: Math.round(y), r: Math.round(r) };
  }
  return null;
}
export function stepAgua(now) {
  if (now - lastFetch > FETCH_MS) fetchWx(now);
  let ch = false;
  for (const [id, p] of pools) if (p.end && now - p.end > GROW_MS + 2000) { pools.delete(id); ch = true; }
  const live = [...pools.values()].filter(p => !p.end), target = Math.min(MAXP, Math.round(clima.m * 11));
  if (live.length < target && now - lastSpawn > 20000) { lastSpawn = now; const s = spot(); if (s) { const p = { id: ++pid, x: s.x, y: s.y, r: s.r, t0: now, end: 0 }; pools.set(p.id, p); ch = true; } }
  else if (live.length > target && now - lastShrink > 45000) { lastShrink = now; live.sort((a, b) => a.t0 - b.t0); live[0].end = now; ch = true; }   // a mais antiga seca primeiro
  if (ch) push();
}
