import * as THREE from 'three';
/* ===== relevo (mesmo mapa do jogo 2D) ===== */
export class Terra {
  async load(A, V = '') {
    const m = this.m = await (await fetch(A + 'terra.json' + V)).json(), st = (await fetch(A + 'terra.bin' + V)).body.pipeThrough(new DecompressionStream('gzip')), I = new Int16Array(await new Response(st).arrayBuffer()), n = m.nx * m.ny, { nx, ny } = m;
    const ch = []; for (let c = 0; c < 7; c++) { const F = new Float32Array(n), k = [1e-3, 1 / 500, 1 / 30000, 1 / 30000, 1 / 20000, 1 / 20000, 1 / 20000][c]; for (let y = 0; y < ny; y++) { let a = 0; for (let x = 0; x < nx; x++) { a = (a + I[(c * n) + y * nx + x]) << 16 >> 16; F[y * nx + x] = a * k; } } ch.push(F); }
    [this.h, this.d, this.g, this.o, this.fx, this.fy, this.rio] = ch; { /* poças: nível cheio e fundura */ const s3 = (await fetch(A + 'pocas.bin' + V)).body.pipeThrough(new DecompressionStream('gzip')), J = new Int16Array(await new Response(s3).arrayBuffer()), f = THREE.DataUtils.toHalfFloat, B = new Uint16Array(n * 2); this.pS = new Float32Array(n); this.pD = new Float32Array(n); for (let c = 0; c < 2; c++) for (let y = 0; y < ny; y++) { let a = 0; for (let x = 0; x < nx; x++) { a += J[c * n + y * nx + x]; const i = y * nx + x; (c ? this.pD : this.pS)[i] = a / 1000; B[i * 2 + c] = f(a / 1000); } } const t = this.poc = new THREE.DataTexture(B, nx, ny, THREE.RGFormat, THREE.HalfFloatType); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; this.pocas = await (await fetch(A + 'pocas.json' + V)).json(); } { /* tempo de viagem da onda, do mar aberto até aqui */ const s2 = (await fetch(A + 'onda.bin' + V)).body.pipeThrough(new DecompressionStream('gzip')), J = new Int16Array(await new Response(s2).arrayBuffer()), F = this.tau = new Float32Array(n); for (let y = 0; y < ny; y++) { let a = 0; for (let x = 0; x < nx; x++) { a += J[y * nx + x]; F[y * nx + x] = a / 2000; } } } { const B = new Uint8Array(n * 4); for (let i = 0; i < n; i++) { B[i * 4] = 127.5 + ch[4][i] * 127; B[i * 4 + 1] = 127.5 + ch[5][i] * 127; B[i * 4 + 2] = ch[6][i] * 255; B[i * 4 + 3] = ch[2][i] * 255; } const t = this.mask = new THREE.DataTexture(B, nx, ny); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; } const H = new Uint16Array(n * 4), f = THREE.DataUtils.toHalfFloat; for (let i = 0; i < n; i++) { H[i * 4] = f(this.h[i]); H[i * 4 + 1] = f(this.d[i]); H[i * 4 + 2] = f(this.tau[i]); H[i * 4 + 3] = f(this.o[i]); }
    const t = this.tex = new THREE.DataTexture(H, nx, ny, THREE.RGBAFormat, THREE.HalfFloatType); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; this.shade = new Uint8Array(n).fill(255); this.map = new THREE.Vector4(m.x0, m.z0, 1 / (nx * m.px), 1 / (ny * m.px)); this.half = new THREE.Vector2(.5 / nx, .5 / ny);
  }
  s(F, x, z) { const m = this.m; let u = (x - m.x0) / m.px, v = (z - m.z0) / m.px; u = Math.max(0, Math.min(m.nx - 1.001, u)); v = Math.max(0, Math.min(m.ny - 1.001, v)); const i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, k = j * m.nx + i; return (F[k] * (1 - a) + F[k + 1] * a) * (1 - b) + (F[k + m.nx] * (1 - a) + F[k + m.nx + 1] * a) * b; }
  y(x, z) { return this.s(this.h, x, z); }
  perto(F, x, z) { const m = this.m, i = Math.max(0, Math.min(m.nx - 1, Math.round((x - m.x0) / m.px))), j = Math.max(0, Math.min(m.ny - 1, Math.round((z - m.z0) / m.px))); return F[j * m.nx + i]; }
  blob(x, z, r, k) { const m = this.m, R = Math.ceil(r / m.px), ci = Math.round((x - m.x0) / m.px), cj = Math.round((z - m.z0) / m.px); for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) { const q = Math.hypot(i, j) * m.px / r; if (q >= 1 || ci + i < 0 || cj + j < 0 || ci + i >= m.nx || cj + j >= m.ny) continue; const p = (cj + j) * m.nx + ci + i, f = 1 - k * (1 - q * q) * (1 - q * q); this.shade[p] = Math.round(this.shade[p] * f); } }
  shadeTex() { const t = new THREE.DataTexture(this.shade, this.m.nx, this.m.ny, THREE.RedFormat, THREE.UnsignedByteType); t.minFilter = t.magFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; return t; }
}
export const TER = `uniform sampler2D tMk; uniform sampler2D tH; uniform vec4 uMap; uniform vec2 uHalf; vec4 ter(vec2 p){ return texture2D(tH,clamp((p-uMap.xy)*uMap.zw+uHalf,0.,1.)); } vec4 msk(vec2 p){ vec4 m=texture2D(tMk,clamp((p-uMap.xy)*uMap.zw+uHalf,0.,1.)); m.xy=m.xy*2.-1.; return m; }`;
/* ondas de Gerstner: usadas na malha da água e no jogador/objetos */
export const WAVES = [[.86, .51, 23, .115], [.98, -.2, 13.5, .07], [.55, .83, 7.6, .040], [-.25, .97, 4.7, .022]];
const WG = `void waves(vec2 p,float t,float a,out vec3 o,out vec2 g){ o=vec3(0.); g=vec2(0.); vec4 W; ${WAVES.map(w => `W=vec4(${w.map(v => v.toFixed(4)).join(',')}); { float k=6.28318/W.z,c=sqrt(9.8*k),f=k*dot(W.xy,p)-c*t; o.y+=W.w*sin(f); o.xz+=W.xy*W.w*.75*cos(f); g+=W.xy*k*W.w*cos(f); }`).join('\n')} o*=a; g*=a; }`;
export const waveY = (x, z, t, a) => { let y = 0; for (const [dx, dz, L, A] of WAVES) { const k = 6.28318 / L, c = Math.sqrt(9.8 * k); y += A * Math.sin(k * (dx * x + dz * z) - c * t); } return y * a; };
export const NOI = `float h1(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z);} float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);} float fb(vec2 p){ return n2(p)*.5+n2(p*2.1+7.)*.28+n2(p*4.3+3.)*.15+.035; }`;
/* o mesmo ruído do NOI, já pronto numa textura (1 leitura no lugar de 12 contas) */
export const FBT = 'uniform sampler2D tNo; float fbt(vec2 p){ return texture2D(tNo,p*.03125).r; }\n';
const jh = (x, y) => { let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const jn = (x, y, w) => { const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b), W = k => w ? ((k % w) + w) % w : k, i0 = W(i), i1 = W(i + 1), j0 = W(j), j1 = W(j + 1); return (jh(i0, j0) * (1 - u) + jh(i1, j0) * u) * (1 - v) + (jh(i0, j1) * (1 - u) + jh(i1, j1) * u) * v; };
export function ruido() { const N = 512, B = new Uint8Array(N * N); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const a = x / 16, b = y / 16; B[y * N + x] = 255 * (jn(a, b, 32) * .5 + jn(a * 2 + 200, b * 2 + 200, 64) * .28 + jn(a * 4 + 900, b * 4 + 900, 128) * .15 + .035); } const t = new THREE.DataTexture(B, N, N, THREE.RedFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.unpackAlignment = 1; t.needsUpdate = true; return t; }
/* praia: ondas que se levantam, quebram e sobem na areia (a mesma conta no chão, na água e na espuma) */
const SHORE = `/* fase da onda no ponto: 0 = crista passando. Cada onda nasce no mar aberto e viaja até a praia, mais devagar no raso */
float sPh(vec4 t4,float t){ return t/6.4-t4.b; } float lam(float dep){ return 6.4*clamp(1.05+1.75*sqrt(max(dep,0.)),1.05,4.6); }
float lvlp(float ph,vec2 p,float t,float sea){ float u=fract(ph); float g=smoothstep(0.,.20,u)*(1.-smoothstep(.20,.94,u)); g*=.80+.55*(n2(p*.34+floor(ph)*7.3)-.5)+.30*(n2(p*1.15-floor(ph)*3.1)-.5)+.20; return mix(.008*sin(t*1.3+p.x*.8+p.y*.5),g*.27-.035,sea); }
float forca(float n,vec2 p){ return .52+.95*n2(p*.021+n*vec2(3.7,9.1)); }
float wav(vec2 p,float t,vec4 t4,float sea){ float s=-t4.g; if(s<-.5||s>62.||sea<.01) return 0.; float ph=sPh(t4,t),n=floor(ph),u=ph-n,L=lam(-t4.r),k=smoothstep(60.,5.,s),k2=k*k,b=u*L,f=(1.-u)*L,wb=mix(5.2,1.9,k),wf=mix(5.,1.45,k2); float A=mix(.07,.46,k2)*smoothstep(62.,48.,s)*smoothstep(-.4,3.8,s)*sea*mix(.55,1.,t4.a); return A*(exp(-b*b/(2.*wb*wb))*forca(n,p)+exp(-f*f/(2.*wf*wf))*forca(n+1.,p)); }
float nivel(vec2 p,float t,vec4 t4,float sea){ float s=-t4.g; return wav(p,t,t4,sea)+(s<9.?lvlp(sPh(t4,t),p,t,sea)*(1.-smoothstep(1.,9.,s)):0.); }`;
export const PINGO = `vec2 pingo(vec2 p){ vec2 o=vec2(0.); for(int i=0;i<2;i++){ vec2 q=p*(i==0?2.6:4.3)+float(i)*3.7,c=floor(q),f=fract(q)-.5; float r=h1(c),k=uT*1.5+r*9.,n=floor(k),tt=k-n; vec2 h=vec2(h1(c+n*1.7),h1(c.yx-n*2.3)); if(h.x*.9<uCli.z){ vec2 d=f-(h-.5)*.5; float l=length(d),w=l-tt*.40; o+=d/max(l,.02)*cos(w*46.)*exp(-w*w*260.)*(1.-tt)*smoothstep(.5,.35,l); } } return o; }`;
/* quanto a poça já encheu: as rasas começam depois e secam antes */
export const ENCHE = 'uniform float uPo; float enche(float D,float k){ float a=.26*(1.-min(1.,D/.30)); return max(0.,D-.024)*pow(clamp((k-a)/(1.-a),0.,1.),.6); }';
export const RIP = `#define NR 12
uniform vec4 uRip[NR]; uniform int uNR; vec3 rip(vec2 p,float t){ vec3 o=vec3(0.); for(int i=0;i<NR;i++){ if(i>=uNR) break; vec4 r=uRip[i]; vec2 d=p-r.xy; float l=length(d),a=t-r.z; if(a<0.||a>3.2||l>4.5) continue; float x=l-a*1.05-.06; float e=exp(-x*x*9.)*exp(-a*1.25)*r.w*smoothstep(0.,.12,l); o.xy+=d/max(l,.01)*cos(x*15.)*e; o.z+=max(0.,sin(x*15.+1.))*e; } return o; }`;

/* a mesma onda da praia, calculada no jogo: quem nada sobe e desce com ela */
const fx = v => v - Math.floor(v), h1j = (x, y) => { let a = fx(x * .1031), b = fx(y * .1031), c = a; const d = a * (b + 33.33) + b * (c + 33.33) + c * (a + 33.33); a += d; b += d; c += d; return fx((a + b) * c); }, n2j = (x, y) => { const i = Math.floor(x), j = Math.floor(y); let f = x - i, g = y - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g); return (h1j(i, j) * (1 - f) + h1j(i + 1, j) * f) * (1 - g) + (h1j(i, j + 1) * (1 - f) + h1j(i + 1, j + 1) * f) * g; }, ssj = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
export function nivelY(ter, x, z, t) { const s = -ter.s(ter.d, x, z), sea = 1 - ter.s(ter.rio, x, z), ph = t / 6.4 - ter.s(ter.tau, x, z), n = Math.floor(ph), u = ph - n, fo = q => .52 + .95 * n2j(x * .021 + q * 3.7, z * .021 + q * 9.1); let y = 0; if (s < 62 && s > -.5 && sea > .01) { const L = 6.4 * Math.min(4.6, Math.max(1.05, 1.05 + 1.75 * Math.sqrt(Math.max(-ter.y(x, z), 0)))), k = ssj(60, 5, s), k2 = k * k, b = u * L, f = (1 - u) * L, wb = 5.2 + (1.9 - 5.2) * k, wf = 5 + (1.45 - 5) * k2, A = (.07 + .39 * k2) * ssj(62, 48, s) * ssj(-.4, 3.8, s) * sea * (.55 + .45 * ter.s(ter.o, x, z)); y = A * (Math.exp(-b * b / (2 * wb * wb)) * fo(n) + Math.exp(-f * f / (2 * wf * wf)) * fo(n + 1)); } if (s < 9) { const g = ssj(0, .20, u) * (1 - ssj(.20, .94, u)) * (1 + .55 * (n2j(x * .34 + n * 7.3, z * .34 + n * 7.3) - .5) + .30 * (n2j(x * 1.15 - n * 3.1, z * 1.15 - n * 3.1) - .5)); y += (g * .27 - .035) * sea * (1 - ssj(1, 9, s)); } return y; }
/* ===== pedaços do chão com nível de detalhe ===== */
export const CH = 16;
export function chunkGeo(n, skirt) { const P = [], I = [], s = CH / n; for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) P.push(i * s, 0, j * s); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + 1, c = a + n + 1, d = c + 1; I.push(a, c, b, b, c, d); }
  if (skirt) { const E = []; for (let i = 0; i <= n; i++) E.push(i); for (let j = 1; j <= n; j++) E.push(j * (n + 1) + n); for (let i = n - 1; i >= 0; i--) E.push(n * (n + 1) + i); for (let j = n - 1; j >= 0; j--) E.push(j * (n + 1)); const b0 = P.length / 3; for (const e of E) P.push(P[e * 3], -1, P[e * 3 + 2]); for (let k = 0; k < E.length - 1; k++) I.push(E[k], E[k + 1], b0 + k, E[k + 1], b0 + k + 1, b0 + k); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(P.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(P.length / 3 * 2), 2)); g.setIndex(I); return g; }

export function groundMaterial(U, T) {
  const m = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0, envMapIntensity: .55 }); m.defines = { USE_UV: '' };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U, { tG: { value: T.grama }, tGn: { value: T.grama_n }, tM: { value: T.mata }, tMn: { value: T.mata_n }, tA: { value: T.areia }, tAn: { value: T.areia_n }, tF: { value: T.agua_f } });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${TER}\n${NOI}\n${SHORE}\nuniform float uT; varying vec2 vP; varying float vH; varying float vPh;`)
      .replace('#include <beginnormal_vertex>', `vec2 wp=position.xz+instanceMatrix[3].xz; float e=.5; float hh=ter(wp).r; vec3 objectNormal=normalize(vec3(ter(wp-vec2(e,0.)).r-ter(wp+vec2(e,0.)).r,2.*e,ter(wp-vec2(0.,e)).r-ter(wp+vec2(0.,e)).r)); vP=wp; vH=hh; vPh=sPh(ter(wp),uT);`)
      .replace('#include <begin_vertex>', `vec3 transformed=vec3(position.x,hh+min(position.y,0.)*.6,position.z);`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n${TER}\n${NOI}\n${SHORE}\n${FBT}uniform float uRefr; varying vec2 vP; varying float vH; varying float vPh; uniform sampler2D tG,tGn,tM,tMn,tA,tAn,tF,tS; uniform vec4 uCli,uSol2; uniform float uT; uniform sampler2D tPo; vec3 gN; float gR;\n${ENCHE}`)
      .replace('#include <map_fragment>', `
vec4 MK=msk(vP); float sea=1.-MK.z,tg=MK.a; float und=max(0.,-vH); vec2 P=vP;
if(und>.001){ vec2 w1=texture2D(tF,vP*.11+uT*vec2(.021,.013)).bb,w2=texture2D(tF,vP*.17-uT*vec2(.017,.02)).bb; P+=(w1.x-w2.x)*min(und,1.6)*.38; }   /* refração: o fundo treme */
float sS=texture2D(tS,(vP-uMap.xy)*uMap.zw+uHalf).r,big=fbt(vP*.055),med=fbt(vP*.31+4.); float gb=max(tg,MK.z*smoothstep(.10,.52,vH+(med-.5)*.45)); float gm=smoothstep(.34,.66,gb+(med-.5)*.55); float fo=smoothstep(.45,.62,big+(med-.5)*.35+(1.-sS)*.35);
/* cada ponto lê só as texturas que aparecem nele */
vec2 u1=P*.36,u2=mat2(.8,.6,-.6,.8)*P*.083; vec3 cl=vec3(0.),nl=vec3(0.);
#ifdef MIN
{ vec3 cs=texture2D(tA,P*.27).rgb*vec3(1.72,1.62,1.52)*(.90+.24*med); cs=mix(cs,cs*vec3(.45,.45,.41),MK.z); vec3 cg=mix(texture2D(tG,u1).rgb*vec3(.42,.70,.33)*(.78+.5*big),texture2D(tM,P*.30).rgb*vec3(.74,.86,.58),fo); cl=mix(cs,cg,gm); nl=vec3(.5,.5,1.); gR=mix(.92,.97,gm); }
#else
if(gm<.996){ vec3 cs=mix(texture2D(tA,P*.27).rgb,texture2D(tA,u2).rgb,.4); cs*=vec3(1.72,1.62,1.52)*(.90+.24*med); cs*=.93+.16*h1(floor(vP*210.)); cs=mix(cs,cs*vec3(.45,.45,.41),MK.z); vec3 ns=mix(texture2D(tAn,P*.105).xyz,texture2D(tAn,mat2(.9,.44,-.44,.9)*P*.31).xyz,.45); ns.xy=(ns.xy-.5)*1.05+.5; cl=cs*(1.-gm); nl=ns*(1.-gm); }
if(gm>.004){ vec3 cv=vec3(0.),nv=vec3(0.); if(fo<.996){ vec3 cg=mix(texture2D(tG,u1).rgb,texture2D(tG,u2).rgb,.38)*vec3(.42,.70,.33)*(.78+.5*big); cv=cg*(1.-fo); nv=texture2D(tGn,u1).xyz*(1.-fo); } if(fo>.004){ vec3 cm=mix(texture2D(tM,P*.30).rgb,texture2D(tM,u2*1.1).rgb,.35)*vec3(.74,.86,.58); cv+=cm*fo; nv+=texture2D(tMn,P*.30).xyz*fo; } cl+=cv*gm; nl+=nv*gm; } gR=mix(.92,.97,gm);
#endif

float LV=vH<.6?lvlp(vPh,vP,uT,sea):-9.; float mw=mix(.10,.27,sea)+(med-.5)*.07; float wet=smoothstep(mw+.05,mw-.09,vH); float film=smoothstep(.055,.0,vH-LV)*sea; cl*=mix(1.,.47,wet); gR=mix(gR,mix(.62,.10,film),wet*(1.-gm*.7)); nl=mix(nl,vec3(.5,.5,1.),wet*mix(.45,.92,film));
if(abs(vH-mw-.03)<.056&&sea>.05&&gm<.95){ float ln=smoothstep(.030,.0,abs(vH-mw-.03+(fbt(vP*1.7)-.5)*.05))*sea*(1.-gm); cl=mix(cl,cl*vec3(.42,.36,.28),ln*smoothstep(.45,.7,fbt(vP*4.))*.75); }
if(vH<LV){ float dp=LV-vH; vec2 q=vP*.16; float ca=min(texture2D(tF,q+uT*vec2(.018,.011)).g,texture2D(tF,q*1.23-uT*vec2(.013,.019)).g); cl*=1.+ca*3.6*exp(-dp*.45)*smoothstep(.02,.4,dp); if(uRefr<.5) cl*=exp(-vec3(.46,.105,.085)*dp*1.7); cl=mix(cl,cl*vec3(.60,.80,.52),MK.z*smoothstep(0.,.8,dp)); }
{ float up=(vec4(normalize(vNormal),0.)*viewMatrix).y,pe=fbt(vP*.17+3.); if(uSol2.x>.01){ float m=uSol2.x; cl*=mix(1.,.66,m*(1.-gm*.30)); gR=mix(gR,.58,m*.8); }
 if(uPo>.004){ vec2 pq=texture2D(tPo,(vP-uMap.xy)*uMap.zw+uHalf).rg; if(pq.g>.02){ float ec=enche(pq.g,uPo),dd=pq.r-pq.g+ec-vH+(fbt(vP*1.1)-.5)*.022,rim=smoothstep(-.095,-.008,dd)*smoothstep(.0,.03,ec)*smoothstep(.02,.05,pq.g),un=smoothstep(.0,.06,dd)*smoothstep(.02,.05,pq.g); cl*=mix(vec3(1.),vec3(.50,.47,.42),rim); cl=mix(cl,vec3(dot(cl,vec3(.33)))*vec3(1.12,.95,.70),un*.45); gR=mix(gR,.30,rim*.8*(1.-un)); nl=mix(nl,vec3(.5,.5,1.),rim*.5); if(uRefr<.5) cl*=exp(-max(dd,0.)*vec3(2.,2.4,3.6)); } }   /* beira encharcada e fundo de lama */
 if(uSol2.y>.01){ float a=uSol2.y,sn=smoothstep(.0,.30,a*1.45-(1.-fbt(vP*.42))*.62-(1.-fbt(vP*2.6))*.22-(1.-up)*2.4)*smoothstep(.22,.55,vH+(med-.5)*.3); cl=mix(cl,vec3(.70,.745,.81)*(.93+.12*fbt(vP*1.9)),sn); gR=mix(gR,.74,sn); nl=mix(nl,mix(nl,vec3(.5+(fbt(vP*1.3)-.5)*.10,.5+(fbt(vP*1.3+9.)-.5)*.10,1.),.82),sn); } }
cl*=mix(.42,1.,mix(sS,1.,uSol2.y*.35)); diffuseColor.rgb=cl; gN=nl*2.-1.;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=gR;')
      .replace('#include <normal_fragment_maps>', `{ vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz); vec3 tn=normalize(vec3(1.,0.,0.)-wn*wn.x),bt=normalize(cross(wn,tn)); normal=normalize((viewMatrix*vec4(normalize(tn*gN.x*.9-bt*gN.y*.9+wn*gN.z),0.)).xyz); }`);
  }; return m;
}

/* ===== céu: foto do céu + nuvens que andam ===== */
export const NUV = `uniform sampler2D tNu; uniform vec4 uCli,uSol2; uniform vec3 uCz; vec3 clima(vec3 c,vec3 d){ c=mix(c,uCz*(.80+.32*clamp(d.y,0.,1.)),uCli.x*.95); return c+vec3(.55,.62,.85)*uSol2.z*.45*uCli.x; } float lim(float x){ return smoothstep(mix(.565,.34,uCli.x),mix(.775,.70,uCli.x),x); }
float cob(vec2 p,float t){ float a=texture2D(tNu,p*.135+t*vec2(.0016,.0009)).r,b=texture2D(tNu,p*.52+t*vec2(.0021,.0015)).g,c=texture2D(tNu,p*1.7+t*vec2(.003,.002)).g; return lim(a*.80+b*.145+c*.075); }
float cob2(vec2 p,float t){ float a=texture2D(tNu,p*.135+t*vec2(.0016,.0009)).r,b=texture2D(tNu,p*.52+t*vec2(.0021,.0015)).g; return lim(a*.81+b*.19); }
vec4 nuvL(vec3 d,float t){ vec2 p=d.xz/(max(d.y,0.)+.22); float a=textureLod(tNu,p*.135+t*vec2(.0016,.0009),3.).r,b=textureLod(tNu,p*.40+t*vec2(.0021,.0015),3.).g,c=smoothstep(.50,.78,a*.80+b*.20); return vec4(mix(mix(vec3(1.35,1.30,1.22),vec3(.66,.74,.86),c*.9),uCz*mix(1.2,.75,c),uCli.x),c*smoothstep(.0,.30,d.y)*.80); }   /* nuvem borrada, para o reflexo */
vec4 nuv(vec3 d,float t,vec3 sn){ if(d.y<.015) return vec4(0.); vec2 p=d.xz/(d.y+.13); float c=cob(p,t); if(c<.004) return vec4(0.); vec2 sd=normalize(sn.xz)*.11; float l=cob2(p+sd,t)*.6+cob2(p+sd*2.4,t)*.4; float g=max(dot(d,sn),0.); vec3 k=mix(vec3(1.45,1.36,1.24),vec3(.46,.55,.70),clamp(l*.92+c*.18-.08,0.,1.)); k+=vec3(1.,.82,.55)*pow(g,14.)*(1.-c)*1.2; k=mix(k,uCz*mix(1.30,.62,clamp(l*.8+c*.25,0.,1.)),uCli.x); return vec4(k,c*smoothstep(.015,.12,d.y)*.96); }`;
export function ceuMaterial(U, T) { return new THREE.ShaderMaterial({ uniforms: { ...U, tK: { value: T.ceu }, tNu: { value: T.nuvem } }, side: THREE.BackSide, depthWrite: false, depthTest: true, vertexShader: 'varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.); gl_Position=p.xyww; }', fragmentShader: `uniform sampler2D tK; uniform float uSky,uT,uRefr; uniform vec3 uSun,uFogC; varying vec3 vD; ${NUV}
void main(){ vec3 d=normalize(vD); vec3 c=textureLod(tK,vec2(atan(d.z,d.x)*.1591549+.5,.5+asin(clamp(d.y,-1.,1.))*.3183099),0.).rgb*uSky; c=clima(c,d); 
#ifdef MIN
 vec2 pn=d.xz/(max(d.y,0.)+.13); float nc=lim(texture2D(tNu,pn*.135+uT*vec2(.0016,.0009)).r*.81+texture2D(tNu,pn*.52+uT*vec2(.0021,.0015)).g*.19); vec4 n=vec4(mix(mix(vec3(1.40,1.32,1.22),vec3(.64,.72,.84),nc*.8),uCz*mix(1.2,.75,nc),uCli.x),nc*smoothstep(.015,.12,d.y)*.92);
#else
 vec4 n=nuv(d,uT,uSun);
#endif
 c=mix(c,n.rgb,n.a); c=mix(c,uFogC,clamp(uCli.y*1.5,0.,1.)*(1.-smoothstep(.0,.30+.6*uCli.y,d.y))+uCli.x*.85*(1.-smoothstep(.0,.10,d.y))*(1.-uCli.y)); float s=max(dot(d,uSun),0.); c+=vec3(1.,.80,.52)*(pow(s,900.)*22.+pow(s,60.)*.35)*(1.-n.a*.85)*(1.-uCli.x*.97)*(1.-uCli.y); if(uRefr>.5) c*=1.+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*.032; gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}` }); }

/* ===== água ===== */
export function waterMaterial(U, T, refr) {
  const o = refr ? { transparent: false, depthWrite: false } : { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor };
  return new THREE.ShaderMaterial({ defines: refr ? { REFR: '' } : {}, uniforms: { ...U, tN: { value: T.agua_n }, tF: { value: T.agua_f }, tK: { value: T.ceu }, tNu: { value: T.nuvem }, tR: { value: null }, uRefl: { value: 0 }, uPV: { value: new THREE.Matrix4() }, tC: { value: null }, tD: { value: null }, uRes: { value: new THREE.Vector2(1, 1) }, uNF: { value: new THREE.Vector2(.12, 2500) } }, side: THREE.DoubleSide, ...o,
    vertexShader: `${TER}\n${NOI}\n${SHORE}\n${WG}\nuniform float uT; uniform mat4 uPV; varying vec3 vW; varying vec2 vG; varying vec4 vC; varying float vA; varying float vZ; varying float vPh;
void main(){ vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vec2 p=w.xz; vec4 t4=ter(p); float sea=1.-msk(p).z,dep=max(0.,-t4.r),ds=distance(cameraPosition.xz,p),nr=1.-smoothstep(60.,100.,ds); float a=smoothstep(.25,3.2,dep)*mix(.06,1.,t4.a)*mix(.45,1.,smoothstep(12.,58.,-t4.g))*nr; vec3 o; vec2 g; waves(p,uT,a,o,g);
 float n0=0.; if(nr>.0){ n0=nivel(p,uT,t4,sea); float e=.45; vec2 px=p+vec2(e,0.),pz=p+vec2(0.,e); g+=vec2(nivel(px,uT,ter(px),sea)-n0,nivel(pz,uT,ter(pz),sea)-n0)/e*nr; }
 vPh=sPh(t4,uT); w.xyz+=o; w.y+=n0*nr; vW=w.xyz; vG=g; vA=a; vec4 mv=viewMatrix*w; vZ=mv.z; gl_Position=projectionMatrix*mv; vC=uPV*vec4(w.x,0.,w.z,1.); }`,
    fragmentShader: `precision highp float; ${TER}\n${NOI}\n${SHORE}\n${RIP}\n${NUV}\nuniform sampler2D tN,tF,tK,tR,tC; uniform highp sampler2D tD; uniform float uT,uRefl,uSky; uniform vec2 uRes,uNF; uniform vec3 uSun,uSunC,uFogC; uniform float uFogD; varying vec3 vW; varying vec2 vG; varying vec4 vC; varying float vA; varying float vZ; varying float vPh;
float uLod=1.5; vec3 sky(vec3 d){ vec2 uv=vec2(atan(d.z,d.x)*.1591549+.5,.5+asin(clamp(d.y,-1.,1.))*.3183099); vec3 c=clima(textureLod(tK,uv,uLod).rgb*uSky,d);
#ifdef MIN
 return c;
#else
 vec4 n=nuvL(d,uT); return mix(c,n.rgb,n.a*.9);
#endif
}
/* gotas de chuva na água */
${PINGO}
float lz(vec2 u){ float d=textureLod(tD,u,0.).r; return uNF.x*uNF.y/((uNF.y-uNF.x)*d-uNF.y); }
void main(){
 float cov=1.;
#ifdef REFR
 /* borda contra o que está na frente (perna, pedra, junco): média de 5 pontos, sem serrilhado */
 vec2 su=gl_FragCoord.xy/uRes,e1=1./uRes; float zc=gl_FragCoord.z,zx=dFdx(zc),zy=dFdy(zc); cov=(step(zc,textureLod(tD,su,0.).r)*2.+step(zc+zx,textureLod(tD,su+vec2(e1.x,0.),0.).r)+step(zc-zx,textureLod(tD,su-vec2(e1.x,0.),0.).r)+step(zc+zy,textureLod(tD,su+vec2(0.,e1.y),0.).r)+step(zc-zy,textureLod(tD,su-vec2(0.,e1.y),0.).r))/6.; if(cov<.1) discard;
#endif
 vec2 p=vW.xz; vec4 t4=ter(p),mk=msk(p); float sea=1.-mk.z,op=t4.a,sh=-t4.g; vec3 E=cameraPosition-vW; float ds=length(E); vec3 V=E/ds;
 float gd=vW.y-t4.r;
#ifndef REFR
 if(gd<-.02) discard;
#endif
 /* ondinhas: no rio, seguem a correnteza (duas fases, sem emenda) */
 float nf=1./(1.+ds*.030); vec2 fl=mk.xy; float sp=length(fl); vec2 a0=texture2D(tN,p*.043+uT*vec2(.0105,.0065)).xy*2.-1.,a1=texture2D(tN,mat2(.8,-.6,.6,.8)*p*.115+uT*vec2(-.021,.017)).xy*2.-1.,a2=texture2D(tN,mat2(.5,.87,-.87,.5)*p*.37+uT*vec2(.05,.031)).xy*2.-1.; vec2 nd=a0*.50+a1*.42*mix(.55,1.,nf)+a2*.34*nf;
 float rf0=0.; if(mk.z>.02){ float c0=fract(uT*.33),c1=fract(uT*.33+.5),bw=abs(c0*2.-1.); vec2 f=fl*3.1; vec3 q0=texture2D(tN,(p-f*c0)*.17).xyz,q1=texture2D(tN,(p-f*c1)*.17+.37).xyz,r0=texture2D(tN,(p-f*c0)*.45+.2).xyz,r1=texture2D(tN,(p-f*c1)*.45+.7).xyz; vec2 rn=mix(q0.xy,q1.xy,bw)*2.-1.; rn+=(mix(r0.xy,r1.xy,bw)*2.-1.)*.55*nf; nd=mix(nd*.8,rn*(.34+sp*.9),mk.z); rf0=mix(texture2D(tF,(p-f*c0)*.16).r,texture2D(tF,(p-f*c1)*.16+.4).r,bw); }
 float str=mix(.30,.44,op)*mix(.22,1.,smoothstep(.0,1.2,gd)); nd*=str*mix(.35,1.,nf); vec3 rp=ds<16.?rip(p,uT):vec3(0.); nd-=rp.xy*.85; if(uCli.z>.02&&ds<26.) nd-=pingo(p)*.55*smoothstep(26.,12.,ds); vec3 N=normalize(vec3(-vG.x-nd.x,1.,-vG.y-nd.y)); if(dot(N,V)<.02) N=normalize(N+V*(.05-dot(N,V)));
 float nv=max(dot(N,V),0.); float F=.02+.98*pow(1.-nv,5.); F*=mix(1.,.62,smoothstep(20.,220.,ds)); vec3 R=reflect(-V,N); R.y=sqrt(R.y*R.y+.004)*.97+.02; R=normalize(R); uLod=1.5+2.5*smoothstep(8.,90.,ds); vec3 rc=sky(R);
 if(uRefl>.01){ vec2 uv=vC.xy/vC.w*.5+.5; uv+=vec2(N.x*.045,N.z*.06); float sv=.006+.010*smoothstep(2.,30.,ds); vec4 rf=texture2D(tR,uv)*.4+texture2D(tR,uv+vec2(.0015,sv))*.3+texture2D(tR,uv-vec2(.0015,sv))*.3; rc=mix(rc,rf.rgb/max(rf.a,.001),smoothstep(.0,1.,rf.a)*.96*uRefl); }
 vec3 Hh=normalize(V+uSun); float nh=max(dot(N,Hh),0.); float ro=mix(.045,.15,smoothstep(0.,160.,ds)),r2=ro*ro*ro*ro,dd=nh*nh*(r2-1.)+1.; vec3 spec=uSunC*min(r2/(3.14159*dd*dd)*.25/max(.12,nv),60.)*(.02+.98*pow(1.-max(dot(V,Hh),0.),5.));
 float dv=gd,path; vec3 bg=vec3(0.); float col=max(gd,0.);
#ifdef REFR
 float zf=-vZ,rs=ds/zf; float th=max(0.,(-lz(su)-zf)*rs); vec2 vn=(viewMatrix*vec4(N.x,0.,N.z,0.)).xy; vec2 of=vn*min(th,1.6)*.11/max(1.,ds*.16); of.x*=uRes.y/uRes.x; float t2=(-lz(clamp(su+of,.001,.999))-zf)*rs; vec2 s2=clamp(su+of*smoothstep(.0,.30,t2),.001,.999); t2=(-lz(s2)-zf)*rs; if(t2<.0){ s2=su; t2=th; } bg=textureLod(tC,s2,0.).rgb; dv=th*max(V.y,.06); path=min(t2,60.); path=min(path,col*3.2+.35+pow(max(0.,sh-6.),2.)*.09);   /* no raso a luz volta do fundo: a cor acompanha a profundidade, sem degrau */
#else
 path=gd/max(.32,nv*.75+.25);
#endif
 path+=max(0.,sh-26.)*.6;
 float cr=clamp(vW.y*2.0+.12,0.,1.); vec3 sig=mix(vec3(.40,.17,.24),vec3(.30,.060,.048),sea); vec3 Tr3=exp(-path*sig*.9); float Tr=exp(-path*mix(.40,.135,sea));
 vec3 scat=mix(vec3(.030,.058,.036),vec3(.0070,.080,.108),sea); scat=mix(scat*vec3(1.25,1.45,1.3),scat,smoothstep(.2,7.,gd)); float back=pow(max(dot(-V,normalize(vec3(uSun.x,.08,uSun.z)))*.5+.5,0.),3.); scat+=vec3(.012,.115,.100)*cr*(vA+smoothstep(.0,.55,vW.y)*sea)*(.35+back*1.4); scat*=(uSunC*.17*max(uSun.y,0.)+mix(vec3(.22),uCz*.42,uCli.x));
 /* espuma */
 float foam=0.,fa=1.; vec3 fc=vec3(0.); if(ds<210.&&(sh<13.||mk.z>.02||rp.z>.001||clamp(vW.y*2.2+.2,0.,1.)*vA>.5||dv<.2)){   /* espuma só onde pode existir */
 float LW=lam(-t4.r),ph=fract(vPh),b=ph*LW,f=(1.-ph)*LW,fo1=forca(floor(vPh),p),fo2=forca(floor(vPh)+1.,p); float br=smoothstep(8.5,3.2,sh)*smoothstep(-1.6,.6,sh)*sea; vec2 dr=vec2(n2(p*.13+uT*.04),n2(p*.17-uT*.05))-.5; float f1=texture2D(tF,p*.17+uT*vec2(.010,.007)+dr*.10+nd*.04).r,f2=texture2D(tF,p*.49-uT*vec2(.018,.011)+dr*.06).r,f3=texture2D(tF,p*1.45+uT*vec2(.02,-.03)).r; float pat=f1*.62+f2*.42+f3*.22;
 float hole=n2(p*.55+dr*1.5)*.5+n2(p*1.6-uT*.08)*.3; float am=(exp(-f*f/.55)*.95*smoothstep(.55,.95,fo2)+exp(-b*b/.55)*.90*smoothstep(.55,.95,fo1)+exp(-b/2.6)*(.72-hole*.85)*mix(.5,1.,smoothstep(.6,1.,fo1)))*br; am+=(.20-hole*.16)*br+smoothstep(12.,5.,sh)*sea*.04;
 /* beirinha: na subida a espuma vem cheia e rendada; na volta fica só um fio falhado */
 float u=fract(vPh),vol=smoothstep(.20,.62,u),fal=n2(p*.75+floor(vPh)*3.7)*.65+n2(p*2.6)*.35,dg=max(dv,smoothstep(.12,.45,gd)*.2); float eg=smoothstep(.0,.014,dg)*smoothstep(mix(.115,.045,vol),mix(.030,.012,vol),dg); am+=eg*sea*mix(.98,.70,vol)*smoothstep(mix(.12,.36,vol),mix(.42,.66,vol),fal); am+=smoothstep(.16,.03,dg)*sea*(.34-vol*.18)*fal+smoothstep(.09,.01,dv)*smoothstep(.12,.45,gd)*.42*fal; am+=eg*mk.z*smoothstep(.35,.9,sp)*.45*fal;
 am+=smoothstep(.55,.95,clamp(vW.y*2.2+.2,0.,1.)*vA)*.42; am+=rp.z*1.1; am+=mk.z*smoothstep(.5,1.,sp)*.13*(1.-smoothstep(.6,2.2,sh)); pat=mix(pat,rf0*.95+f3*.22,mk.z*.75);
 foam=smoothstep(1.00-am,1.42-am*.86,pat+.10); foam=clamp(foam,0.,1.)*(1.-smoothstep(90.,210.,ds)); fa=smoothstep((1.-pat)*.016,.016+(1.-pat)*.030,dv); float fd=smoothstep(.0,.6,foam); fc=vec3(.90,.95,1.)*(dot(uSunC,vec3(.33))*.30*max(dot(normalize(mix(vec3(0.,1.,0.),N,.7)),uSun),0.)+mix(.24,uCz.g*.80,uCli.x))*(.70+.48*f3)*mix(.80,1.,fd); foam*=mix(.80,.95,fd); }
 float soft=smoothstep(.0,mix(.060,.085,sea),dv);
 vec3 hz=textureLod(tK,vec2(atan(-V.z,-V.x)*.1591549+.5,.507),4.).rgb*uSky; hz=mix(hz,uFogC,max(uCli.x,clamp(uCli.y*2.,0.,1.))); float fg=1.-exp(-ds*ds*uFogD*uFogD*.55);
#ifdef REFR
 vec3 c=F*rc+spec+(1.-F)*(bg*Tr3+(1.-Tr)*scat); c=mix(c,fc,foam); vec3 b0=textureLod(tC,su,0.).rgb; c=mix(b0,c,max(soft,foam*fa)); c=mix(c,hz,fg); c=mix(b0,c,cov); gl_FragColor=vec4(c,1.);
#else
 soft=smoothstep(-.012,.045,gd); float al=1.-(1.-F)*Tr; vec3 c=F*rc+spec+(1.-F)*(1.-Tr)*scat; c=mix(c,fc,foam); al=mix(al,1.,foam*.94); c*=soft; al*=soft; c=mix(c,hz,fg); al=mix(al,1.,fg); vec3 un=c/max(al,1e-4); gl_FragColor=vec4(un,al);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 gl_FragColor.rgb*=al;
#endif
}` });
}

/* ===== vento nas folhas e tronco ===== */
export function foliage(mat, U, o = {}) {
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, U, { tFv: { value: U.tFv.value } });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nuniform float uTW,uWind; uniform sampler2D tFv;${o.arv ? ' uniform vec4 uLD; uniform vec2 uIm; uniform vec3 uPl; varying float vFi; varying float vFd; varying float vFa;' + (o.leaf ? ' attribute vec3 cc;' : '') : ''}`).replace('#include <color_vertex>', o.arv ? '#include <color_vertex>\nvColor.rgb=color.rrr;\n#ifdef USE_INSTANCING_COLOR\nvColor.rgb*=instanceColor.rgb;\n#endif' : '#include <color_vertex>').replace('#include <begin_vertex>', `#include <begin_vertex>
#ifdef USE_INSTANCING
{ vec3 ip=instanceMatrix[3].xyz; float sc=length(instanceMatrix[1].xyz); float fd=0.;
 ${o.arv ? `/* de longe a mesma árvore vai perdendo folhas e gravetos aos poucos; as folhas que ficam crescem */ vec4 LD=uLD*${o.arv.toFixed(2)}; float dK=distance(cameraPosition.xz,ip.xz)${o.arv === 1 ? '/clamp(sc,.3,1.)' : ''}; fd=clamp((dK-LD.x)/(LD.y-LD.x),0.,1.); float K=dK<LD.y?mix(1.1,.36,fd):mix(.36,.17,clamp((dK-LD.z)/(LD.w-LD.z),0.,1.)),ks=clamp((K-color.b)*10.,0.,1.); vFd=fd; vFi=1.-smoothstep(uIm.x-uIm.y,uIm.x,distance(cameraPosition.xz,ip.xz)/${o.arv === 1 ? '1.' : '.7'}); { vec2 q0=cameraPosition.xz,ab=uPl.xz-q0; float tt=dot(ip.xz-q0,ab)/max(dot(ab,ab),.01); vFa=uPl.y>.5&&tt>0.&&tt<1.02?mix(.12,1.,smoothstep(.45,.85,distance(ip.xz,q0+ab*tt)/sc)):1.; }   /* tronco na frente do jogador: some por inteiro, não em pedaços */ ${o.leaf ? 'transformed+=cc*2.*(ks*pow(min(K,1.),-.48)-1.);' : 'if(color.b>.001) transformed-=normal*color.g*.25*(1.-ks);'}` : ''} vec2 gq=ip.xz*.012-uTW*vec2(.040,.024); float gu=.35+1.25*smoothstep(.36,.66,textureLod(tFv,gq,2.).b); float hy=position.y*sc,rd=length(position.xz)*sc; float bend=${(o.bend ?? .0012).toFixed(5)}*hy*hy*uWind; vec3 dw=vec3(.86,0.,.51); vec3 ofs=dw*bend*((sin(uTW*.95+ip.x*.7+ip.z)*.55+.6)*gu);
 float bp=dot(floor(position*sc*.55+.5),vec3(1.7,2.3,3.1))+ip.x; float bs=min(rd,5.)*${(o.sway ?? .019).toFixed(4)}*gu*uWind; /* a árvore inteira balança e volta, cada galho com seu tempo */ ofs+=vec3(.86,.12,.51)*sin(uTW*.62+ip.x*.21+ip.z*.17+hy*.10)*hy*hy*${((o.bend ?? .0012) * .55).toFixed(5)}*gu*uWind; ofs+=vec3(sin(uTW*1.35+position.x*.5+ip.z)*bs,sin(uTW*1.7+position.z*.6+position.x*.4+ip.x)*bs*.9,cos(uTW*1.2+position.z*.5+ip.x)*bs);
 ${o.leaf ? `
#ifndef LONGE
vec3 lp=ip+position*sc; float fl=sin(uTW*5.6+dot(lp,vec3(3.1,2.3,2.7)))*.5+sin(uTW*9.1+dot(lp,vec3(5.1,1.7,4.3)))*.35; ofs+=vec3(.6,.55,-.5)*fl*${(o.leaf).toFixed(3)}*(.25+gu)*uWind*(1.-fd);
#endif
` : ''} transformed+=(transpose(mat3(instanceMatrix))*ofs)/(sc*sc); }
#endif`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uCamD;' + (o.arv ? ' varying float vFa; varying float vFi;' : '')).replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
{ float vd=length(vViewPosition),fa=smoothstep(.45,1.3,vd); ${o.arv === 1 && !o.leaf ? 'fa=min(fa,vFa);' : `if(vViewPosition.z<uCamD-.15) fa=min(fa,.10+.90*smoothstep(.40,1.05,length(vViewPosition.xy+vec2(0.,-.1))));`} ${o.arv ? 'fa=min(fa,vFi);' : ''} if(fa<.99){ vec2 k=floor(gl_FragCoord.xy); if(fract(52.9829189*fract(dot(k,vec2(.06711056,.00583715))))>fa) discard; } }`);
    { s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec4 uSol2;').replace('#include <color_fragment>', `#include <color_fragment>\n{ vec3 wn=normalize((vec4(vNormal,0.)*viewMatrix).xyz); diffuseColor.rgb*=mix(1.,.80,uSol2.x); float nv=smoothstep(-.20,.60,wn.y)*smoothstep(.15,.85,uSol2.y); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.68,.73,.80)*${o.leaf ? '(.55+.45*vColor.r)' : '1.'},nv*${o.leaf ? '.88' : '.70'}); }`); }
    if (o.leaf) s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nuniform vec3 uSunV,uSunC; uniform float uLeafGain;`).replace('#include <map_fragment>', `#include <map_fragment>
{ vec2 ts=vec2(textureSize(map,0)); vec2 dx=dFdx(vMapUv*ts),dy=dFdy(vMapUv*ts); float lod=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy)))); diffuseColor.a*=1.+lod*.28; }`).replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
{ vec3 vv=normalize(vViewPosition); float bk=pow(max(dot(-vv,uSunV),0.),3.);  totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.10,1.18,.30)*uSunC*(.030+bk*.30)*vColor.r*(.35+.65*vColor.r); totalEmissiveRadiance+=vec3(.022,.026,.031)*vColor.r; }`);
  }; if (o.leaf) { const f = mat.onBeforeCompile; mat.onBeforeCompile = s => { f(s); s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n normal=normalize(vNormal);'); }; } if (o.arv && !o.leaf) { const f = mat.onBeforeCompile; mat.onBeforeCompile = s => { f(s); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vFd;').replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n#ifdef USE_NORMALMAP\nnormal=normalize(mix(normal,nonPerturbedNormal,vFd));\n#endif'); }; } mat.customProgramCacheKey = () => ['f', o.leaf, o.bend, o.sway, o.arv].join('_'); return mat;
}
/* ===== capim: canteiros de 3 m feitos uma vez; só os que a câmera vê vão para a tela, com menos folhas ao longe ===== */
const CS = 3, B5 = 10;
function tufo(nb, seg) { let r = 12345; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647, P = [], N = [], K = [], I = [];
  for (let b = 0; b < B5; b++) { const a = rnd() * 6.283, q = Math.sqrt(rnd()) * .17, x = Math.cos(a) * q, z = Math.sin(a) * q, f = rnd() * 6.283, h = .55 + rnd() * .5, w = .0050 + rnd() * .0045, le = .12 + rnd() * .30, dx = Math.cos(f), dz = Math.sin(f), i0 = P.length / 3; if (b >= nb) continue; const cp = [x, z]; for (let k = 0; k < seg; k++) { const t = k / 2, y = h * t, l = le * t * t, ww = w * (1 - t * .55); for (const s of [-1, 1]) { P.push(x + dx * l, y, z + dz * l); N.push(-dz * ww * s, dx * ww * s); K.push(t, b / B5); } } P.push(x + dx * le, h * .97, z + dz * le); N.push(0, 0); K.push(1, b / B5); if (seg === 2) I.push(i0, i0 + 1, i0 + 2, i0 + 1, i0 + 3, i0 + 2, i0 + 2, i0 + 3, i0 + 4); else I.push(i0, i0 + 1, i0 + 2); }
  const g = new THREE.InstancedBufferGeometry(), Q = []; for (let i = 0; i < P.length; i += 3) Q.push(P[i] * .8, 1, P[i + 2] * .8); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(Q, 3)); g.setAttribute('kt', new THREE.Float32BufferAttribute(K, 2)); g.setAttribute('lado', new THREE.Float32BufferAttribute(N, 2)); g.setIndex(I); return g; }
export class Capim {
  constructor(U, ter, T, q, luz) { Object.assign(this, { ter, q }); this.cel = new Map(); this.m = new THREE.Group(); const u = this.u = { uC: { value: new THREE.Vector2() }, uR: { value: new THREE.Vector4(q.gR, q.gN, q.gM, 0) }, tF: { value: T.agua_f } }, m = this.mat = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide });
    m.onBeforeCompile = s => { Object.assign(s.uniforms, U, u);
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec3 ip; attribute vec4 ia,ib; attribute vec2 kt,lado; uniform vec2 uC; uniform vec4 uR,uFg; uniform float uTW,uWind; uniform vec4 uSol2; uniform sampler2D tF; varying vec3 vGc;`)
        .replace('#include <beginnormal_vertex>', `float ca=cos(ib.x*6.2832),sa=sin(ib.x*6.2832); vec2 gn=ia.zw*2.-1.; vec3 objectNormal=normalize(vec3(gn.x,.75,gn.y)*1.5+vec3(normal.x*ca-normal.z*sa,0.,normal.x*sa+normal.z*ca)*.8);`)
        .replace('#include <begin_vertex>', `vec2 gp=ip.xz; float dst=distance(gp,uC),dc=distance(ip,cameraPosition),sw=ia.y,f1=smoothstep(uR.y-4.,uR.y-.4,dc),f2=smoothstep(uR.z-5.,uR.z-.5,dc); float sc=ia.x*.7*(1.-smoothstep(uR.x*.66,uR.x*.98,dst))*(1.-.50*uSol2.y); sc*=smoothstep(.42,.70,min(distance(gp,uFg.xy),distance(gp,uFg.zw)));   /* nada de capim dentro da fogueira */
 sc*=(kt.y>.55?1.-f1:1.)*(kt.y>.25?1.-f2:1.)*(ib.z>.58?1.-f2:1.); float lw=(1.+f1*.7+f2*1.3)*mix(.75,1.35,sw)*step(.03,sc); vec3 transformed=vec3((position.xz*mix(.75,1.35,sw)*step(.03,sc)+lado*lw),position.y*sc*1.15).xzy; transformed.xz=mat2(ca,sa,-sa,ca)*transformed.xz;
 float wv=smoothstep(.36,.66,textureLod(tF,gp*.012-uTW*vec2(.040,.024),2.).b),wv1=textureLod(tF,gp*.05-uTW*vec2(.10,.06),1.).b-.5,wv2=sin(uTW*4.3+gp.x*1.7+gp.y*1.1+sw*6.)*(.05+.10*wv); transformed.xz+=vec2(.86,.51)*kt.x*kt.x*sc*(wv*.75+wv1*.8+wv2+.08)*uWind; transformed.y*=1.-kt.x*wv*.16*uWind; vec2 aw=gp-uC; float pu=smoothstep(.75,.1,length(aw)); transformed.xz+=normalize(aw+.001)*pu*kt.x*.28; transformed.y*=1.-pu*.45; transformed+=ip;
 vGc=mix(vec3(.026,.038,.010),mix(vec3(.105,.165,.028),vec3(.235,.215,.070),smoothstep(.42,.95,ib.y*.55+kt.y*.55)),kt.x*.92+.08)*(.72+.55*sw); if(kt.y>.88) vGc=mix(vGc,vec3(.36,.29,.13),smoothstep(.55,.9,kt.x)*step(.62,sw)); vGc*=mix(1.,.78,uSol2.x); vGc=mix(vGc,vec3(.60,.65,.72),smoothstep(.2,.9,uSol2.y)*smoothstep(.15,.95,kt.x)*.80);`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vGc; uniform vec3 uSunV,uSunC;`).replace('#include <color_fragment>', 'diffuseColor.rgb=vGc;').replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n normal=normalize(vNormal);').replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n{ float bk=pow(max(dot(-normalize(vViewPosition),uSunV),0.),4.); totalEmissiveRadiance+=vGc*vec3(1.,1.1,.4)*uSunC*bk*.25; totalEmissiveRadiance+=vec3(.024,.028,.032); }`); };
    m.customProgramCacheKey = () => 'capim'; luz(m, { v: 1 });
    this.L = [[tufo(10, 2), 7000], [tufo(6, 1), 9000], [tufo(3, 1), 16000]].map(([g, n]) => { const A = [new Float32Array(n * 3), new Uint8Array(n * 4), new Uint8Array(n * 4)], at = A.map((a, i) => { const b = new THREE.InstancedBufferAttribute(a, i ? 4 : 3, i > 0); b.setUsage(THREE.DynamicDrawUsage); g.setAttribute(['ip', 'ia', 'ib'][i], b); return b; }); g.instanceCount = 0; const M = new THREE.Mesh(g, m); M.frustumCulled = false; M.receiveShadow = true; M.userData.capim = 1; M.renderOrder = -1; this.m.add(M); return { n, A, at, M, g, c: 0 }; }); this.sp = new THREE.Sphere(new THREE.Vector3(), 2.7); }
  faz(i, j) { /* um canteiro: posição, altura, inclinação do chão e cor de cada tufo */
    const t = this.ter, n = Math.round(this.q.gd * CS * CS), P = [], A = [], B = [], ss = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); }; let r = (Math.imul(i + 991, 73856093) ^ Math.imul(j + 577, 19349663)) & 0x7ffffffe; r = r % 2147483646 + 1; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647; rnd(); rnd(); let ym = 0;
    for (let k = 0; k < n; k++) { const x = (i + rnd()) * CS, z = (j + rnd()) * CS, ro = rnd(), sw = rnd(); const h = t.y(x, z), g = Math.max(t.s(t.g, x, z), t.s(t.rio, x, z) * ss(.16, .55, h)); if (g < .3 || h < .02) continue; const cl2 = jn(x * .55, z * .55), fx = x * .09 + 3, fz = z * .09 + 3, cl = jn(fx, fz) * .5 + jn(fx * 2.1 + 7, fz * 2.1 + 7) * .28 + jn(fx * 4.3 + 3, fz * 4.3 + 3) * .15 + .035; const sc = ss(.55, .85, g + (cl2 - .5) * .4) * ss(.22, .46, cl + sw * .28) * (.16 + .36 * (cl2 * .6 + sw * .4)) * (1 - .38 * (1 - t.s(t.shade, x, z) / 255)); if (sc < .035) continue;
      const a = t.y(x - .5, z) - t.y(x + .5, z), b = t.y(x, z - .5) - t.y(x, z + .5), l = .75 / Math.hypot(a, 1, b); P.push(x, h - .02, z); ym += h; A.push(Math.min(255, sc / .7 * 255), sw * 255, (a * l * .5 + .5) * 255, (b * l * .5 + .5) * 255); B.push(ro * 255, cl2 * 255, 0, 0); }
    const c = P.length / 3; for (let k = 0; k < c; k++) B[k * 4 + 2] = k / c * 255; return c ? { c, l: Math.ceil(c * .6), P: new Float32Array(P), A: new Uint8Array(A), B: new Uint8Array(B), y: ym / c } : 0; }
  monta(fr, cam, cx, cz) { this.u.uC.value.set(cx, cz); const { gR, gN, gM } = this.q, R = gR + CS, a0 = Math.floor((cx - R) / CS), a1 = Math.floor((cx + R) / CS), b0 = Math.floor((cz - R) / CS), b1 = Math.floor((cz + R) / CS), L = this.L, px = cam.position.x, py = cam.position.y, pz = cam.position.z; for (const l of L) l.c = 0; const V = [];
    for (let j = b0; j <= b1; j++) for (let i = a0; i <= a1; i++) { const x = (i + .5) * CS, z = (j + .5) * CS; if (Math.hypot(x - cx, z - cz) > gR + 1.5) continue; const k = i * 1000 + j; let c = this.cel.get(k); if (c === undefined) this.cel.set(k, c = this.faz(i, j)); if (!c) continue; this.sp.center.set(x, c.y + .2, z); if (!fr.intersectsSphere(this.sp)) continue; V.push([Math.max(0, Math.hypot(x - px, c.y - py, z - pz) - 2.2), c]); }
    V.sort((a, b) => a[0] - b[0]); for (const [d, c] of V) { const l = L[d < gN ? 0 : d < gM ? 1 : 2], n = Math.min(d < gM ? c.c : c.l, l.n - l.c); if (n <= 0) continue; const o = l.c; l.A[0].set(n === c.c ? c.P : c.P.subarray(0, n * 3), o * 3); l.A[1].set(n === c.c ? c.A : c.A.subarray(0, n * 4), o * 4); l.A[2].set(n === c.c ? c.B : c.B.subarray(0, n * 4), o * 4); l.c += n; }
    for (const l of L) { l.g.instanceCount = l.c; l.M.visible = l.c > 0; if (l.c) l.at.forEach((a, i) => { a.clearUpdateRanges(); a.addUpdateRange(0, l.c * (i ? 4 : 3)); a.needsUpdate = true; }); } }
  fim() { for (const l of this.L) l.g.dispose(); this.mat.dispose(); }
}
