import * as THREE from 'three';
/* Movimentos tirados dos quadros do jogo 2D (vista de lado, 8 quadros por ciclo).
   Cada tabela tem a pose medida em cada quadro; aqui a curva passa por esses 8 pontos e o jogo desenha quantos quadros por segundo quiser. */
const D = Math.PI / 180, V = (x, y, z) => new THREE.Vector3(x, y, z), X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
export const cyc = (t, p) => { const n = t.length, x = ((p % 1) + 1) % 1 * n, i = Math.floor(x), f = x - i, a = t[(i + n - 1) % n], b = t[i % n], c = t[(i + 1) % n], d = t[(i + 2) % n]; return b + .5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a))); };
/* pessoa: quadros hm/walk/east e hm/run/east (perna de perto = direita); ângulos em graus, + = para a frente */
const HW = { th: [-24, -19, 4, 25, 30, 13, 0, -12], kn: [16, 62, 72, 32, 5, 10, 4, 6], ft: [-22, -34, -8, 6, 16, 0, 0, -3], sh: [26, 17, 0, -17, -28, -18, 0, 16], el: [32, 26, 18, 12, 10, 12, 18, 27] };
const HR = { th: [-38, -20, 14, 58, 50, 30, 16, -12], kn: [52, 98, 112, 84, 26, 20, 44, 24], ft: [-60, -70, -40, -5, 14, 0, 0, -20], sh: [34, 26, 2, -32, -52, -40, -6, 24], el: [98, 96, 92, 88, 84, 88, 92, 96], up: [.07, .01, 0, .02, .07, .01, 0, .02], ln: [15, 17, 21, 19, 15, 17, 21, 19] };
/* lobo: quadros wolf/walk/east e wolf/run/east; posição de cada pata em pixels do sprite (x: + frente do quadril/ombro, y: altura do chão) */
const PX = .031;
const WW = { hx: [1.3, -1.2, -3.8, -7, -1, 6, 4.4, 2.6], hy: [0, 0, 0, 1.6, 5, .6, 0, 0], fx: [2.6, .7, -1.8, -4.6, -7, 1, 8, 5.2], fy: [0, 0, 0, 0, .8, 5.4, 1.4, 0] };
const WR = { hx: [7, 11, 1, -12, -18, -15, -9, -1], hy: [2.5, 0, 0, 0, 5, 8, 7, 5], h2: [6, 10, 10, 0, -14, -13, -5, 3], h2y: [4, 1, 0, 0, 1, 6, 7, 6], fx: [-9, -2, 3.5, 11, 19, 12, 1, -11], fy: [5, 8, 11, 11, 5, 0, 0, 0], f2: [-6, 2, 7, 12, 20, 24, 15, 4], f2y: [0, 8, 12, 13, 9, 5, 0, 0], up: [.05, .02, 0, .03, .08, .07, .02, .02], pt: [-3, 1, 9, 9, 3, -4, -6, -6], sp: [10, 14, 4, -6, -11, -7, -1, 5] };

class Rig {
  constructor(scene) { this.b = {}; this.o = []; scene.traverse(n => { if (n.isBone) { const p = n.parent && n.parent.isBone ? this.b[n.parent.name] : null, e = { n, p, off: n.position.clone(), q: new THREE.Quaternion(), w: V(0, 0, 0) }; this.b[n.name] = e; this.o.push(e); } }); this.root = this.o[0]; }
  put(k, q, pos) { const e = this.b[k]; e.q.copy(q); if (e.p) { e.w.copy(e.off).applyQuaternion(e.p.q).add(e.p.w); e.n.quaternion.copy(e.p.q).invert().multiply(q); } else { e.w.copy(pos); e.n.position.copy(pos); e.n.quaternion.copy(q); } return e.w; }
}
const q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), q3 = new THREE.Quaternion(), rx = (a, o = new THREE.Quaternion()) => o.setFromAxisAngle(X, a), ry = (a, o = new THREE.Quaternion()) => o.setFromAxisAngle(Y, a), rz = (a, o = new THREE.Quaternion()) => o.setFromAxisAngle(Z, a);
const lerp = (a, b, t) => a + (b - a) * t;

export class Human {
  constructor(scene) { this.r = new Rig(scene); const b = this.r.b, al = (a, c, to) => new THREE.Quaternion().setFromUnitVectors(b[c].off.clone().normalize(), to.normalize()); this.al = {};
    for (const [s, i] of [['L', 1], ['R', -1]]) { this.al['thigh' + s] = al('', 'shin' + s, V(.045 * i, -1, .0)); this.al['shin' + s] = al('', 'foot' + s, V(.01 * i, -1, -.02)); this.al['arm' + s] = al('', 'fore' + s, V(.13 * i, -1, 0)); this.al['fore' + s] = al('', 'hand' + s, V(-.04 * i, -1, .05)); }
    this.ph = 0; this.w = 0; this.rn = 0; this.sw = 0; this.t = 0; }
  /* pé firme: dobra a perna em 2 ossos para o tornozelo chegar no alvo */
  leg(s, tgt) { const r = this.r, a = r.b['thigh' + s], b = r.b['shin' + s], c = r.b['foot' + s], H = a.w, K = b.w.clone(), A = c.w.clone(), l1 = K.distanceTo(H), l2 = A.distanceTo(K), d = tgt.clone().sub(H), L = THREE.MathUtils.clamp(d.length(), .3, (l1 + l2) * .9992); d.normalize(); const kh = K.clone().sub(H), pole = kh.clone().addScaledVector(d, -kh.dot(d)); if (pole.lengthSq() < 1e-6) pole.set(0, 0, 1); pole.normalize(); const ca = THREE.MathUtils.clamp((l1 * l1 + L * L - l2 * l2) / (2 * l1 * L), -1, 1), K2 = H.clone().addScaledVector(d, ca * l1).addScaledVector(pole, Math.sqrt(1 - ca * ca) * l1), A2 = H.clone().addScaledVector(d, L); const q = new THREE.Quaternion(); q.setFromUnitVectors(kh.normalize(), K2.clone().sub(H).normalize()).multiply(a.q); r.put('thigh' + s, q.clone()); q.setFromUnitVectors(A.sub(K).normalize(), A2.sub(K2).normalize()).multiply(b.q); r.put('shin' + s, q.clone()); }
  update(dt, speed, swim, o = {}) {
    this.t += dt; const wk = Math.min(1, speed / 1.0), rn = THREE.MathUtils.smoothstep(speed, 2.2, 3.8); this.w += (wk - this.w) * Math.min(1, dt * 9); this.rn += (rn - this.rn) * Math.min(1, dt * 7); this.sw += ((swim ? 1 : 0) - this.sw) * Math.min(1, dt * 4);
    const w = this.w, R = this.rn, S = this.sw; this.ph = (this.ph + dt * (S > .5 ? .55 + speed * .3 : speed / lerp(1.55, 2.95, R))) % 1; const p = this.ph, r = this.r, t = this.t, br = Math.sin(t * 1.7);
    const g = (k, ph, idle) => lerp(idle, lerp(cyc(HW[k], ph), cyc(HR[k], ph), R), w) * D;
    const ac = THREE.MathUtils.clamp((o.acc || 0) * 1.5, -9, 9); const lean = (lerp(lerp(1 + br * .5, 3, w), cyc(HR.ln, p), R * w) + ac) * D, tw = Math.sin((p - .5) * 2 * Math.PI) * lerp(6, 11, R) * D * w, pitch = lerp(lean, 72 * D, S);
    const hipQ = ry(tw * .7).multiply(rz(Math.cos(p * 2 * Math.PI) * 2.5 * D * w * (1 - S))).multiply(rx(lerp(lean * .35, pitch, S)));
    const base = V(0, .925, 0), Hq = r.root.off; r.put('hips', hipQ, base);
    const kick = Math.sin(t * 9), foot = [];
    for (const [s, off, i] of [['R', 0, -1], ['L', .5, 1]]) {
      let th = g('th', p + off, 1.5 * i), kn = g('kn', p + off, 4), ft = g('ft', p + off, 0);
      if (S > .01) { const k = kick * i; th = lerp(th, -72 * D + k * .22, S); kn = lerp(kn, .25 - k * .18, S); ft = lerp(ft, -130 * D, S); }
      r.put('thigh' + s, rx(-th).multiply(this.al['thigh' + s])); r.put('shin' + s, rx(-(th - kn)).multiply(this.al['shin' + s])); const a = r.put('foot' + s, rx(-ft).multiply(ry(.10 * i))); const tq = rx(-Math.max(ft, ft * .35)).multiply(ry(.10 * i)); const c = r.put('toe' + s, tq); foot.push(a.y - .072, c.y - .030);
    }
    const G = o.ground, sw0 = 1 - S, hs = Math.sin(t * .42) * .022 * (1 - w) * sw0; const low = Math.min(...foot), up = lerp(0, cyc(HR.up, p), R * w), dy = lerp(-low + up, 0, S);   /* o pé mais baixo encosta no chão */
    let gd = 0; const FT = []; for (const s of ['R', 'L']) { const c = r.b['foot' + s].w, g = G ? THREE.MathUtils.clamp(G(c.x, c.z + .04), -.45, .45) : 0; FT.push([s, c.clone(), g]); } gd = Math.min(FT[0][2], FT[1][2]) * sw0; this.gd = (this.gd || 0) + (gd - (this.gd || 0)) * Math.min(1, dt * 12 + (dt ? 0 : 1));
    const DY = dy + this.gd; r.root.w.y += DY; r.root.n.position.y += DY; r.root.w.x += hs; r.root.n.position.x += hs; for (const e of r.o) if (e !== r.root) { e.w.y += DY; e.w.x += hs; }
    if (S < .5) for (const [s, c0, g] of FT) { const i = s === 'L' ? 1 : -1, fq = r.b['foot' + s].q.clone(), tq = r.b['toe' + s].q.clone(); c0.y += dy + g; this.leg(s, c0); const h = c0.y - g - .072, ct = THREE.MathUtils.clamp(1 - h / .09, 0, 1); let sl = null; if (G && ct > 0) { const e = .09, px = Math.atan2(G(c0.x, c0.z + .04 + e) - G(c0.x, c0.z + .04 - e), 2 * e), pz = Math.atan2(G(c0.x + e, c0.z) - G(c0.x - e, c0.z), 2 * e); sl = rx(-px * ct).multiply(rz(pz * ct * .8)); } if (sl) { fq.premultiply(sl); tq.premultiply(sl); } r.put('foot' + s, fq); r.put('toe' + s, tq); if (o.passo && w > .5) { const on = h < .035; if (on && !this['on' + s]) o.passo(s, c0, speed); this['on' + s] = on; } }
    const ct = q3.copy(ry(-tw * .9)).multiply(rx(lerp(lean, pitch * .92, S))).clone(); r.put('spine', ry(tw * .1).multiply(rx(lerp(lean * .8, pitch, S)))); r.put('chest', ct); r.put('neck', ry(-tw * .3 + THREE.MathUtils.clamp(o.look || 0, -1.1, 1.1) * .3).multiply(rx(lerp(lean * .6, 25 * D, S)))); r.put('head', ry(THREE.MathUtils.clamp(o.look || 0, -1.1, 1.1) * .7 + (Math.sin(t * .43) * .22 + Math.sin(t * .19 + 2) * .25) * (1 - w) * (o.look ? .3 : 1)).multiply(rx(lerp(lean * .15 + br * .01, 4 * D, S))));
    for (const [s, off, i] of [['R', 0, -1], ['L', .5, 1]]) {
      let sh = g('sh', p + off, 2), el = g('el', p + off, 14 + br); const ab = lerp(.0, .10, R);
      r.put('clav' + s, ct); let qa = q1.copy(ct).multiply(rz(ab * i, q2)).multiply(rx(-sh, new THREE.Quaternion())).multiply(this.al['arm' + s]).clone(), qf = q1.copy(ct).multiply(rz(ab * i, q2)).multiply(ry(-i * .35 * R, new THREE.Quaternion())).multiply(rx(-(sh + el), new THREE.Quaternion())).multiply(this.al['fore' + s]).clone();
      if (S > .01) { const c = p * 2 * Math.PI + off * 2 * Math.PI, a = c % (2 * Math.PI), sq = q1.copy(ct).multiply(rx(-(Math.PI - a), new THREE.Quaternion())).multiply(rz(.25 * i, q2)).multiply(this.al['arm' + s]).clone(), be = Math.max(0, Math.sin(a - Math.PI)) * 1.3 + .1, sf = q1.copy(ct).multiply(rx(-(Math.PI - a + be), new THREE.Quaternion())).multiply(this.al['fore' + s]).clone(); qa.slerp(sq, S); qf.slerp(sf, S); }
      r.put('arm' + s, qa); r.put('fore' + s, qf); r.put('hand' + s, qf);
    }
  }
}

/* perna em 2 ossos no plano lateral: devolve ângulos (contra a vertical para baixo, + = frente) */
const ik = (dy, dz, l1, l2, s, mn = .60) => { const L = THREE.MathUtils.clamp(Math.hypot(dy, dz), Math.max((l1 + l2) * mn, Math.abs(l1 - l2) * 1.03), (l1 + l2) * .9985), a = Math.atan2(dz, -dy), c1 = Math.acos(THREE.MathUtils.clamp((l1 * l1 + L * L - l2 * l2) / (2 * l1 * L), -1, 1)), c2 = Math.acos(THREE.MathUtils.clamp((l2 * l2 + L * L - l1 * l1) / (2 * l2 * L), -1, 1)); return [a + s * c1, a - s * c2]; };
/* trote: patas cruzadas juntas (diagonal), entre o andar e o galope */
const WT = { hx: [7, 3.6, 0, -3.8, -7.6, -5.5, 1, 6.5], hy: [0, 0, 0, 0, 1.2, 6, 6.2, 2], fx: [7.4, 3.6, 0, -3.8, -7.4, -4.6, 2.4, 7.2], fy: [0, 0, 0, 0, 1.4, 6.6, 6.4, 2] };
/* poses paradas, medidas nos quadros wolf_sit/sit, wolf_howl/howl, wolf_c/drink, wolf_sit/sleep_start */
const PK = ['dy', 'dz', 'p', 'nk', 'hd', 'jw', 'fx', 'fp', 'hx', 'hp', 'tl', 'er', 'sp', 'kn'], POS = { pe: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], senta: [-.425, .150, .74, .02, .02, 0, -.035, 0, .43, 1.02, 1.15, 0, .5, .22], uiva: [-.420, .155, .80, -.62, -1.02, .30, -.045, 0, .43, 1.02, 1.15, .75, .5, .22], bebe: [-.085, .02, -.20, 1.22, .92, .06, .11, .10, .02, 0, .35, .25, .8, 0], fareja: [-.03, .01, -.09, 1.02, .55, 0, .04, 0, 0, 0, .45, 0, .2, 0], deita: [-.425, 0, .03, .04, .10, 0, .235, 1.28, .40, 1.06, 1.25, .1, .9, 1.12] };
export class Wolf {
  constructor(scene) { this.r = new Rig(scene); this.ph = Math.random(); this.w = 0; this.tr = 0; this.rn = 0; this.t = Math.random() * 50; this.pit = 0; this.act = 'pe'; this.P = {}; this.Vv = {}; for (const k of PK) { this.P[k] = 0; this.Vv[k] = 0; } this.yb = 0; const b = this.r.b; this.L = {}; this.A = {};
    for (const [a, c] of [['uarm', 'farm'], ['farm', 'fcan'], ['fcan', 'fpaw'], ['thigh', 'shin'], ['shin', 'hcan'], ['hcan', 'hpaw']]) { const o = b[c + 'L'].off; this.L[a] = Math.hypot(o.y, o.z); this.A[a] = Math.atan2(o.z, -o.y); }
    this.base = this.r.root.off.clone(); }
  /* ground: função (x,z local) → altura do chão em relação à raiz; turn: giro por segundo */
  update(dt, speed, ground, look = 0, turn = 0, passo) {
    const SS = THREE.MathUtils.smoothstep, ap = (k, v, q) => { this[k] += (v - this[k]) * Math.min(1, dt * q); }; this.t += dt; ap('w', Math.min(1, speed / .6), 7); ap('tr', SS(speed, 1.5, 2.3), 5); ap('rn', SS(speed, 4.2, 5.6), 5); ap('yb', THREE.MathUtils.clamp(turn, -2.5, 2.5) * .11, 5);
    const w = this.w, T = this.tr, R = this.rn, st = lerp(lerp(.80, 1.42, T), 2.5, R); this.ph = (this.ph + dt * speed / st) % 1; const tg = POS[speed > .25 ? 'pe' : this.act] || POS.pe; { let h = dt; while (h > 0) { const e = Math.min(h, .02); h -= e; PK.forEach((k, i) => { this.Vv[k] += ((tg[i] - this.P[k]) * 34 - this.Vv[k] * 10.6) * e; this.P[k] += this.Vv[k] * e; }); } }
    const Q = this.P, p = this.ph, r = this.r, t = this.t, br = Math.sin(t * 2.1), L = this.L, A = this.A, run = R * w, tro = T * (1 - R) * w, f4 = ground ? [ground(.09, .28), ground(-.09, .28), ground(.09, -.40 + Q.hx), ground(-.09, -.40 + Q.hx)] : [0, 0, 0, 0], gf = (f4[0] + f4[1]) / 2, gh = (f4[2] + f4[3]) / 2; ap('pit', Math.atan2(gf - gh, .68), 8); const howl = this.act === 'uiva' ? 1 : 0, drink = this.act === 'bebe' ? Math.min(1, Math.max(0, Q.nk)) : 0;
    const bob = Math.sin(p * 4 * Math.PI) * .008 * w * (1 - T) + Math.sin(p * 4 * Math.PI + .9) * .020 * tro + (cyc(WR.up, p) - .045) * run, pit = this.pit * (1 - Q.sp * .4) + Q.p + cyc(WR.pt, p) * D * run, sp = cyc(WR.sp, p) * D * run, yaw = Math.sin(p * 2 * Math.PI) * .035 * w * (1 - R), yb = this.yb, roll = Math.sin(p * 2 * Math.PI + .5) * .035 * w * (1 - R);
    const mid = (gf + gh) / 2, hipQ = ry(yaw - yb * .8).multiply(rz(roll)).multiply(rx(-pit + sp * .8)); r.put('hips', hipQ, V(0, this.base.y + mid + bob - .012 - .36 * Math.sin(this.pit + cyc(WR.pt, p) * D * run) + Q.dy + br * .003, this.base.z + Q.dz)); r.put('spine', ry(yaw * .3 + yb * .2).multiply(rx(-pit + sp * .1))); r.put('chest', ry(-yaw + yb).multiply(rz(-roll * .6)).multiply(rx(-pit - sp * .55)));
    const nod = lerp(br * .012, Math.sin(p * 4 * Math.PI + .6) * lerp(.035, .022, T), w) + drink * Math.sin(t * 8.5) * .035 + howl * Math.sin(t * 5.) * .02, nk = lerp(lerp(lerp(0, .20, w), .16, T), .34, R) + Q.nk, lk = look * (1 - R) * (1 - Math.min(1, Math.abs(Q.nk))), idl = (1 - w) * (1 - Math.min(1, Math.abs(Q.nk))), px = pit - Q.p; r.put('neck', ry(lk * .45 - yaw + yb * 1.9).multiply(rx(-px * .5 + nk + nod))); r.put('head', ry(lk + yb * 2.4 + idl * (Math.sin(t * .37) * .32 + Math.sin(t * .83 + 1) * .10)).multiply(rz(idl * Math.sin(t * .29) * .07)).multiply(rx(lerp(nk * .15, Q.nk * .5 + Q.hd, Math.min(1, Math.abs(Q.nk) * 3)) + nod * .5 - px * .2))); r.put('jaw', q1.copy(r.b.head.q).multiply(rx(.02 + run * .16 + tro * .10 + Math.max(0, br) * .015 + Q.jw * (howl ? .8 + .2 * Math.sin(t * 3.1) : 1) + drink * Math.max(0, Math.sin(t * 17)) * .10, q2)).clone()); for (const s of ['L', 'R']) r.put('ear' + s, q1.copy(r.b.head.q).multiply(rx(-run * .55 - Q.er * .7 + Math.max(0, Math.sin(t * .9 + (s === 'L' ? 1 : 0)) - .96) * 5, q2)).clone());
    const mn = lerp(.60, .24, Math.min(1, Q.sp * 1.4)); let k = 0;
    for (const [s, i] of [['L', 1], ['R', -1]]) {   /* direita = perna de perto no sprite */
      const n = s === 'R', wo = n ? 0 : .5, m3 = (a, b, c) => lerp(lerp(a, b, T), c, R) * w;
      const fx = m3(cyc(WW.fx, p + wo) * PX - .03, cyc(WT.fx, p + wo + .5) * PX - .02, (cyc(n ? WR.fx : WR.f2, p) - 3) * PX) - .03 * (1 - w) + Q.fx, fy = Math.max(0, m3(cyc(WW.fy, p + wo), cyc(WT.fy, p + wo + .5), cyc(n ? WR.fy : WR.f2y, p) * .95) * PX);
      const hx = m3(cyc(WW.hx, p + wo) * PX, cyc(WT.hx, p + wo) * PX, (cyc(n ? WR.hx : WR.h2, p) + 2) * PX) + Q.hx, hy = Math.max(0, m3(cyc(WW.hy, p + wo), cyc(WT.hy, p + wo), cyc(n ? WR.hy : WR.h2y, p)) * PX);
      if (passo && w > .5) { const a = fy < .012, b = hy < .012; if (a && !this['a' + s]) passo(.09 * i, .285 + fx, speed); if (b && !this['b' + s]) passo(.09 * i, -.415 + hx, speed); this['a' + s] = a; this['b' + s] = b; }
      const sc = r.b.chest.q; r.put('scap' + s, q1.copy(sc).multiply(rx(-(fx - Q.fx) * .55, q2)).clone()); const S = r.put('uarm' + s, q3), fm = fx - Q.fx, hm = hx - Q.hx;
      let pz = .285 + fx, py = f4[k] + .060 + fy, pa = A.fcan - fy * 5.5 + fm * .35 + Q.fp; if (fy < .02) pa += Math.max(0, -fm - .08) * -1.2;   /* pulso dobra quando a pata sobe */
      const cz = pz - Math.sin(pa) * L.fcan, cy = py + Math.cos(pa) * L.fcan; let [a1, a2] = ik(cy - S.y, cz - S.z, L.uarm, L.farm, -1, mn); r.put('uarm' + s, ry(yb * .6).multiply(rx(-(a1 - A.uarm)))); r.put('farm' + s, rx(-(a2 - A.farm))); r.put('fcan' + s, rx(-(pa - A.fcan))); r.put('fpaw' + s, rx(fy > .015 ? Math.min(1.1, fy * 6) : -this.pit));
      const Tj = r.put('thigh' + s, q3); pz = -.415 + hx; py = f4[2 + k] + .070 + hy; pa = A.hcan - hm * .55 + (hm < -.12 ? (hm + .12) * 1.6 : 0) + Math.min(.5, hy * 1.4) * (hm > 0 ? 1 : -.3) + Q.hp;
      const kz = pz - Math.sin(pa) * L.hcan, ky = py + Math.cos(pa) * L.hcan;[a1, a2] = ik(ky - Tj.y, kz - Tj.z, L.thigh, L.shin, 1, mn); const spl = rz(-i * Q.kn).multiply(ry(i * Q.sp * .25)); r.put('thigh' + s, spl.clone().multiply(rx(-(a1 - A.thigh)))); r.put('shin' + s, spl.clone().multiply(rx(-(a2 - A.shin)))); r.put('hcan' + s, rx(-(pa - A.hcan))); r.put('hpaw' + s, rx(hy > .015 ? Math.min(1.2, hy * 5) : -this.pit)); k++;
    }
    const lift = lerp(lerp(lerp(0, -.35, w), -.50, T), -.80, R) - Q.tl, wg = lerp(Math.sin(t * 1.3) * .10, Math.sin(p * 2 * Math.PI) * .13, w) - yb * 1.6; for (let i = 1; i < 5; i++) r.put('tail' + i, ry(wg * (.5 + i * .35) + Q.sp * (i - 1) * .18).multiply(rx(-lift * (1 + (i - 2.5) * (Q.tl > .8 ? .10 : -.10)) + (i - 1) * .05 * Math.sin(t * 1.9 - i) * .4)));
  }
}
