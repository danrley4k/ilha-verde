import * as THREE from 'three';
/* Furtivo: o que cada animal enxerga e escuta. Pedra, tronco, moita e barranco tapam a visão; barulho passa por trás.
   Cada animal tem sus (desconfiança, 0 a 1) e viu (segundos que ainda lembra). Quem viu sabe onde você está, mesmo que se esconda. */
const cl = THREE.MathUtils.clamp, dif = (d, a) => Math.atan2(Math.sin(d - a), Math.cos(d - a)), $ = i => document.getElementById(i);
/* ol: altura do olho, fr: olho à frente do corpo, ab: meia abertura da visão, vi: alcance [correndo, andando, furtivo andando, furtivo parado], ou: ouvido [correndo, andando, furtivo rápido, furtivo devagar], me: memória */
export const SENT = {
  cervo: { ol: 1.35, fr: .75, ab: 2.55, vi: [27, 18, 12, 7.5], ou: [15, 8.5, 4.4, 1.5], me: 22 },
  coelho: { ol: .26, fr: .20, ab: 2.80, vi: [15, 10.5, 7.0, 4.6], ou: [9, 5.6, 3.0, 1.0], me: 15 },
  urso: { ol: 1.05, fr: 1.0, ab: 1.75, vi: [21, 14, 10.5, 6.5], ou: [13, 9.0, 4.2, 1.5], me: 30 },
  lobo: { ol: .72, fr: .70, ab: 1.95, vi: [34, 25, 15, 9.0], ou: [17, 10, 5.0, 1.8], me: 40 } };
export class Furtivo {
  constructor(c) { this.c = c; this.n = 0; this.est = ''; this.bar = 0; this.cob = null; this.tc = 0; this.mk = []; }
  /* tudo que tapa a visão perto de (x,z): [x, z, raio, altura, folha] */
  tampas() { const c = this.c, L = []; for (const s of c.solids) { const h = s[3] === undefined ? s[2] > .13 ? 9 : 0 : s[3]; if (h > .30) L.push([s[0], s[1], s[3] === undefined ? s[2] * .92 : s[2], h, 0]); } for (const m of c.moitas) L.push([m[0], m[1], m[2], m[3], 1]); return L; }
  /* quanto do corpo o animal enxerga (0 = nada) */
  visto(o, S) { const c = this.c, P = c.P(), f = this.furt, ox = o.x + Math.sin(o.a) * S.fr * (o.s || 1), oz = o.z + Math.cos(o.a) * S.fr * (o.s || 1), baixa = o.act === 'come' || o.act === 'bebe' || o.act === 'fareja' ? .35 : o.act === 'deita' ? .45 : o.act === 'empina' ? 1.6 : 1, oy = o.y + S.ol * (o.s || 1) * baixa, dx = P.x - ox, dz = P.z - oz, l2 = dx * dx + dz * dz, l = Math.sqrt(l2) || 1, H = f ? [.18, .52, .88] : [.35, .95, 1.60], a = [1, 1, 1];
    for (const m of this.perto) { const ex = m[0] - ox, ez = m[1] - oz, pd = Math.hypot(m[0] - P.x, m[1] - P.z), dentro = m[4] && pd < m[2] * .8; let t = (ex * dx + ez * dz) / l2; const enc = f && pd < m[2] + 1.35; if (enc && P.v < .2 && !dentro && Math.abs(dif(Math.atan2(m[0] - P.x, m[1] - P.z), Math.atan2(-dx, -dz))) < 1.32) { for (let i = 0; i < 3; i++) if (m[5] + m[3] + .30 > P.y + H[i]) a[i] = 0; continue; }   /* parado e encostado: só quem dá a volta enxerga */
      if (!dentro && (t < .03 || t > 1.0)) continue; const R = m[2] + (enc ? m[4] ? .20 : .34 : 0); if (!dentro) { const d = Math.abs(ex * dz - ez * dx) / l; if (d > R || pd - .1 < (m[4] ? 0 : m[2] * .5)) continue; } else t = 1; const top = m[5] + m[3] + (enc ? .30 : 0); for (let i = 0; i < 3; i++) if (a[i] && oy + (P.y + H[i] - oy) * Math.min(1, t) < top) a[i] = m[4] ? (f ? 0 : Math.min(a[i], .45)) : 0; }
    if (l > 5) for (let k = 1; k < 7; k++) { const t = k / 7, y = c.ter.y(ox + dx * t, oz + dz * t); for (let i = 0; i < 3; i++) if (a[i] && oy + (P.y + H[i] - oy) * t < y) a[i] = 0; }
    return (a[0] + a[1] + a[2] * 1.4) / 3.4; }
  /* barulho e jeito do corpo neste instante */
  passo(dt) {
    const c = this.c, P = c.P(), v = P.v, ferr = c.ferr(), vida = c.vida(); this.furt = !!P.ag || !!(c.C.ag && vida.faz && vida.faz.joelho); const i = P.swim ? 1 : this.furt ? v > .15 ? 2 : 3 : v > 3 ? 0 : v > .15 ? 1 : 1.5, u = ferr.uso, bar = u && (u.tipo === 'golpe') ? 17 : vida.faz && vida.faz.tipo === 'obra' ? 8 : u ? 6 : 0;
    if ((this.tc -= dt) <= 0) { this.tc = .5; const T = this.tampas(), y = m => c.ter.y(m[0], m[1]); this.perto = T.filter(m => Math.abs(m[0] - P.x) < 40 && Math.abs(m[1] - P.z) < 40); for (const m of this.perto) m[5] = y(m); this.esc = null; let q = 9; for (const m of this.perto) { const d = Math.hypot(m[0] - P.x, m[1] - P.z) - m[2]; if (d < (m[4] ? .25 : 1.15) && m[5] + m[3] > P.y + .56 && d < q) { q = d; this.esc = m; } } }
    const O = this.O = [...c.fauna().L, ...c.lobos()], N = O.length; if (!N || !this.perto) return; this.ac = (this.ac || 0) + dt; const K = Math.min(N, Math.ceil(N * dt / .16)); for (let k = 0; k < K; k++) { const o = O[this.n = (this.n + 1) % N], h = Math.min(.5, this.rel - (o.tv0 ?? this.rel)); o.tv0 = this.rel; if (h > 0) this.sente(o, h, i, v, bar); }
    this.rel = (this.rel || 0) + dt; if ((this.tq = (this.tq || 0) - dt) <= 0) { this.tq = .14; this.placar(); }
  }
  sente(o, h, i, v, bar) {
    const c = this.c, P = c.P(), S = SENT[o.esp || 'lobo'], d = Math.hypot(P.x - o.x, P.z - o.z); if (!o.vivo || d > 60 || c.vida().morto) { o.sus = 0; o.viu = 0; o.ve = 0; return; }
    const K = c.clima(), nev = K ? K.v.nev || 0 : 0, chu = K ? Math.max(K.v.chu || 0, nev * .5) : 0, neb = K ? cl(((K.v.neb || 0) - .009) * 40, 0, .5) : 0, dorme = o.act === 'deita' ? .5 : 1, come = o.act === 'come' || o.act === 'bebe' ? .72 : o.act === 'alerta' || o.act === 'empina' ? 1.2 : 1, f = i >= 2, tab = i === 1.5 ? S.vi[1] * .85 : S.vi[i];
    let Rv = tab * dorme * come * (1 - .3 * nev) * (1 - .15 * chu) * (1 - neb); if (c.tocha()) Rv = Math.max(Rv * 1.5, 9); const sabe = o.viu > 0; if (sabe) Rv = Math.max(Rv, S.vi[1]);
    let fr = 0; if (d < Rv) { const an = Math.abs(dif(Math.atan2(P.x - o.x, P.z - o.z), o.a)); if (an < S.ab || d < 1.2) fr = this.visto(o, S); } o.ve = fr > .12 ? fr : 0;
    const Re = Math.max((i === 0 ? S.ou[0] : i === 1 ? S.ou[1] : f && v > 1.3 ? S.ou[2] : f && v > .15 ? S.ou[3] : 0), bar * (S.ou[0] / 15)) * (1 - .4 * chu) * (o.act === 'deita' ? .75 : 1), ou = d < Re ? 1 - d / Re : 0;
    let g = 0; if (o.ve) g += o.ve * (f ? .30 + 1.9 * (1 - d / Rv) : .75 + 3.2 * (1 - d / Rv)); if (ou) g += .45 + 2.4 * ou;
    if (g) { const lim = o.ve || !f ? 1 : d < 1.15 ? 1 : .72; if ((o.sus || 0) < lim) o.sus = Math.min(lim, (o.sus || 0) + g * h); } else o.sus = Math.max(0, (o.sus || 0) - h * (o.viu > 0 ? 0 : .16));   /* só o barulho deixa desconfiado; ver é que entrega */
    if ((o.ve || (ou && !f)) && (o.sus || 0) >= 1) { if (!(o.viu > 0)) this.avisa(o); o.viu = S.me; o.sx = P.x; o.sz = P.z; }
    else if (o.viu > 0) { o.viu -= h; if (Math.hypot(P.x - o.sx, P.z - o.sz) < 7) { const k = Math.min(1, h * 2); o.sx += (P.x - o.sx) * k; o.sz += (P.z - o.sz) * k; } if (o.viu <= 0 || d > 52) { o.viu = 0; o.sus = Math.min(o.sus || 0, .5); } }   /* se você só se escondeu por perto, ele sabe onde */
  }
  /* quem vê avisa o bando */
  avisa(o) { const P = this.c.P(); for (const q of this.O) if (q !== o && q.vivo && (q.esp || 'lobo') === (o.esp || 'lobo') && (o.esp ? q.grupo === o.grupo : true) && Math.hypot(q.x - o.x, q.z - o.z) < 20 && !(q.viu > 0)) { q.viu = SENT[q.esp || 'lobo'].me * .8; q.sus = 1; q.sx = P.x; q.sz = P.z; } }
  /* apanhou ou levou susto: agora sabe */
  entrega(o) { const P = this.c.P(); o.sus = 1; o.viu = SENT[o.esp || 'lobo'].me; o.sx = P.x; o.sz = P.z; this.avisa(o); }
  /* aviso na tela e marcas em cima dos animais */
  placar() { const el = $('ft'); if (!el) return; const c = this.c, P = c.P(), on = this.furt && !c.vida().morto; let viu = 0, sus = 0, mem = 1; const M = []; if (on) for (const o of this.O) { if (!o.vivo) continue; const d = Math.hypot(o.x - P.x, o.z - P.z); if (d > 48) continue; if (o.viu > 0) { const k = o.viu / SENT[o.esp || 'lobo'].me; viu = Math.max(viu, k); M.push([o, 1, d]); } else if (o.sus > .16) { sus = Math.max(sus, o.sus); M.push([o, 0, d]); } }
    const e = !on ? '' : viu ? 'viu' : sus > .16 ? 'sus' : this.esc ? 'esc' : 'liv'; if (e !== this.est) { this.est = e; el.className = e; el.style.display = e ? 'flex' : 'none'; $('ftt').textContent = { viu: 'Te viram', sus: 'Desconfiados', esc: 'Escondido', liv: 'Furtivo' }[e] || ''; } $('ftb').style.transform = 'scaleX(' + (viu || (sus > .16 ? sus : 0)).toFixed(2) + ')'; this.M = M.sort((a, b) => a[2] - b[2]).slice(0, 6); }
  /* a cada quadro: põe as marcas no lugar */
  marca(cam, w, h) { const box = $('mk'); if (!box) return; const M = this.est ? this.M || [] : [], q = this.vq ||= new THREE.Vector3(); while (box.children.length < 6) box.append(document.createElement('b')); for (let i = 0; i < 6; i++) { const el = box.children[i], m = M[i]; let on = false; if (m) { const o = m[0], a = { cervo: 1.60, coelho: .46, urso: 1.50 }[o.esp] || 1.0; q.set(o.x, o.y + a * (o.s || 1) + .15, o.z).project(cam); on = q.z < 1 && Math.abs(q.x) < 1.02 && Math.abs(q.y) < 1.02; if (on) { const t = m[1] ? '!' : '?'; if (el.textContent !== t) { el.textContent = t; el.className = m[1] ? 'v' : ''; } el.style.transform = `translate(${((q.x + 1) / 2 * w).toFixed(1)}px,${((1 - q.y) / 2 * h).toFixed(1)}px) translate(-50%,-100%)`; el.style.opacity = m[1] ? 1 : Math.min(1, .35 + o.sus); } } const d = on ? 'block' : 'none'; if (el.style.display !== d) el.style.display = d; } }
}
