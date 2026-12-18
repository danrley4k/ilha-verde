/* Água da chuva: o servidor lê a chuva real (Open-Meteo, São Paulo) e mantém uma "umidade da ilha" de 0 a 1.
   Quanto mais úmido, mais poças e lagoas aparecem em lugares diferentes; na seca elas encolhem e somem.
   O mar e os rios do mapa não mudam. As poças não bloqueiam o caminho: o jogador anda por cima e os bichos vão beber nelas. */
const LAT = -23.55, LON = -46.63;                 // São Paulo
const FETCH_MS = 20 * 60 * 1000, GROW_MS = 90000, MAXP = 12, MINSEP = 320;
export const pools = new Map();                    // id -> { id, x, y, r, t0, end }
export const clima = { m: .3, rain: 0, ws: 0, at: 0, real: false };
let ENV = null, ALL = null, pid = 0, lastFetch = 0, lastSpawn = 0, lastShrink = 0;
export const stress = new Map(), mortas = new Map();   // árvore (chave) -> estresse de sede 0..1 / hora da morte
let lastSeca = 0, secaSig = '', wetC = null, wetPools = '';
export const setAguaEnv = (env, all) => { ENV = env; ALL = all; };

const pub = p => [p.id, p.x, p.y, p.r, p.t0, p.end || 0];
export const aguaMsg = () => ({ t: 'agua', m: Math.round(clima.m * 100) / 100, rain: clima.rain, ws: clima.ws, real: clima.real ? 1 : 0, now: Date.now(), pl: [...pools.values()].map(pub) });
export const dumpAgua = () => ({ m: clima.m, pl: [...pools.values()].map(pub), st: [...stress.entries()].map(([k, v]) => [k, Math.round(v * 1000) / 1000]), dd: [...mortas.entries()] });
export function loadAgua(d) { if (!d) return; for (const q of d.st || []) stress.set(q[0], q[1]); for (const q of d.dd || []) mortas.set(q[0], q[1]); if (typeof d.m === 'number') clima.m = d.m; for (const q of d.pl || []) { pools.set(q[0], { id: q[0], x: q[1], y: q[2], r: q[3], t0: q[4], end: q[5] || 0 }); if (q[0] > pid) pid = q[0]; } }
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
    const u = `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&hourly=precipitation&current=precipitation,wind_speed_10m,wind_gusts_10m&past_days=3&forecast_days=1&timezone=UTC`;
    const r = await fetch(u, { signal: AbortSignal.timeout(8000) }); if (!r.ok) throw new Error('http ' + r.status);
    const j = await r.json(), T = j.hourly.time, P = j.hourly.precipitation; let s = 0;
    for (let i = 0; i < T.length; i++) { const h = (now - Date.parse(T[i] + 'Z')) / 3600000; if (h < 0 || h > 72 || P[i] == null) continue; s += P[i] * Math.pow(.5, h / 36); }   // chuva de 36 horas atrás vale metade
    clima.m = Math.max(0, Math.min(1, 1 - Math.exp(-s / 15))); clima.rain = (j.current && j.current.precipitation > .05) ? 1 : 0; clima.ws = Math.round(Math.max(j.current.wind_speed_10m || 0, (j.current.wind_gusts_10m || 0) * .6)); clima.at = now; clima.real = true;
    console.log('clima real: umidade', clima.m.toFixed(2), 'chovendo', clima.rain, 'vento', clima.ws, 'km/h', '(', s.toFixed(1), 'mm ponderados )');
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
  stepSeca(now);
  if (now - lastFetch > FETCH_MS) fetchWx(now);
  let ch = false;
  for (const [id, p] of pools) if (p.end && now - p.end > GROW_MS + 2000) { pools.delete(id); ch = true; }
  const live = [...pools.values()].filter(p => !p.end), target = Math.min(MAXP, Math.round(clima.m * 11));
  if (live.length < target && now - lastSpawn > 20000) { lastSpawn = now; const s = spot(); if (s) { const p = { id: ++pid, x: s.x, y: s.y, r: s.r, t0: now, end: 0 }; pools.set(p.id, p); ch = true; } }
  else if (live.length > target && now - lastShrink > 45000) { lastShrink = now; live.sort((a, b) => a.t0 - b.t0); live[0].end = now; ch = true; }   // a mais antiga seca primeiro
  if (ch) push();
}

/* ---- sede das árvores ----
   Árvore com água por perto (rio, lago, mar ou poça) nunca seca. As outras, quando a umidade da ilha fica baixa por muito tempo (dias sem chuva real),
   vão ficando doentes (folhas amareladas) e morrem. Voltando a chover elas se recuperam, se ainda estiverem vivas. Árvore morta fica de pé até alguém cortar. */
const DRY_M = .2, WET_M = .35, KILL_S = 18 * 3600, HEAL_S = 3 * 3600, WATER_R = 420;
export const secaMsg = () => ({ t: 'seca', now: Date.now(), d: [...mortas.entries()], s: [...stress.entries()].filter(([k, v]) => v > .5 && !mortas.has(k)).map(q => q[0]) });
function waterNear(t) {   // [chave, esp, x, y]: tem água por perto? (a do mapa não muda, então a conta fica guardada)
  if (!wetC) wetC = new Map();
  let w = wetC.get(t[0]);
  if (w === undefined) { w = false; for (let a = 0; a < 8 && !w; a++) for (const d of [120, 240, WATER_R]) if (ENV.blocked(t[2] + Math.cos(a * .785) * d, t[3] + Math.sin(a * .785) * d)) { w = true; break; } wetC.set(t[0], w); }
  if (w) return true;
  for (const p of pools.values()) if (!p.end && Math.hypot(p.x - t[2], p.y - t[3]) < WATER_R * .8) return true;
  return false;
}
export function stepSeca(now, k = 1) {   // k > 1 acelera o tempo (só para testar)
  if (!ENV || now - lastSeca < 30000) return; const dt = Math.min(600, (now - (lastSeca || now - 30000)) / 1000) * k; lastSeca = now;
  let ch = false;
  for (const t of ENV.trees()) {
    const key = t[0];
    if (ENV.cut.has(key)) { if (stress.delete(key)) ch = true; if (mortas.delete(key)) ch = true; continue; }   // foi cortada: some a seca (a que rebrota nasce viva)
    if (mortas.has(key)) continue;
    const wet = waterNear(t), cur = stress.get(key) || 0; let v = cur;
    if (!wet && clima.m < DRY_M) v += dt / KILL_S; else if (wet || clima.m > WET_M) v -= dt / HEAL_S;
    v = Math.max(0, Math.min(1, v));
    if (v >= 1) { mortas.set(key, now); stress.delete(key); ch = true; console.log('árvore morreu de sede', key); continue; }
    if (v !== cur) { if (v > 0) stress.set(key, v); else stress.delete(key); if ((v > .5) !== (cur > .5)) ch = true; }
  }
  if (ch) ALL && ALL(secaMsg());
}
