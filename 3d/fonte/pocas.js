import * as THREE from 'three'; import { TER, NOI, RIP, NUV, FBT, PINGO, ENCHE } from './world.js';
/* Poças da chuva: cada buraco do terreno (pocas.py) enche devagar enquanto chove, transborda no nível certo e seca depois.
   A lista tem [x0, z0, x1, z1, nível cheio, fundura]; o mapa (Terra.pS, Terra.pD) diz a poça de cada ponto. */
const cl = THREE.MathUtils.clamp;
export const enche = (D, k) => { const a = .26 * (1 - Math.min(1, D / .30)); return Math.max(0, D - .024) * Math.pow(cl((k - a) / (1 - a), 0, 1), .6); };
function material(U, W, refr) {
  return new THREE.ShaderMaterial({ defines: refr ? { REFR: '' } : {}, uniforms: { ...U, ...W }, ...(refr ? { transparent: false, depthWrite: false } : { transparent: true, depthWrite: false }),
    vertexShader: `${ENCHE}\nattribute vec4 cx; attribute vec2 nv; uniform mat4 uPV; varying vec3 vW; varying float vZ; varying float vD; varying float vS; void main(){ float e=enche(nv.y,uPo); vD=e; vS=nv.x; vec3 w=vec3(mix(cx.x,cx.z,position.x),nv.x-nv.y+e,mix(cx.y,cx.w,position.z)); vW=w; vec4 mv=viewMatrix*vec4(w,1.); vZ=mv.z; gl_Position=e<.004?vec4(2.,2.,2.,1.):projectionMatrix*mv; }`,
    fragmentShader: `precision highp float; ${TER}\n${NOI}\n${RIP}\n${NUV}\n${FBT}\nuniform sampler2D tN,tF,tK,tR,tC,tS; uniform highp sampler2D tD; uniform mat4 uPV; uniform float uT,uRefl,uSky,uWind,uFogD; uniform vec2 uRes,uNF; uniform vec3 uSun,uSunC,uFogC; varying vec3 vW; varying float vZ; varying float vD; varying float vS; uniform sampler2D tPo;
${PINGO}
vec3 sky(vec3 d,float l){ vec2 uv=vec2(atan(d.z,d.x)*.1591549+.5,.5+asin(clamp(d.y,-1.,1.))*.3183099); vec3 c=clima(textureLod(tK,uv,l).rgb*uSky,d); vec4 n=nuvL(d,uT); return mix(c,n.rgb,n.a*.9); }
float lz(vec2 u){ float d=textureLod(tD,u,0.).r; return uNF.x*uNF.y/((uNF.y-uNF.x)*d-uNF.y); }
void main(){ vec2 p=vW.xz; vec4 t4=ter(p); float gd=vW.y-t4.r+(fbt(p*1.1)-.5)*.022; vec2 pq=texture2D(tPo,(p-uMap.xy)*uMap.zw+uHalf).rg; if(gd<.0||pq.g<.025||abs(pq.r-vS)>.04) discard; float cov=1.;
#ifdef REFR
 vec2 su=gl_FragCoord.xy/uRes,e1=1./uRes; float zc=gl_FragCoord.z-2e-5,zx=dFdx(gl_FragCoord.z),zy=dFdy(gl_FragCoord.z); cov=(step(zc,textureLod(tD,su,0.).r)*2.+step(zc+zx,textureLod(tD,su+vec2(e1.x,0.),0.).r)+step(zc-zx,textureLod(tD,su-vec2(e1.x,0.),0.).r)+step(zc+zy,textureLod(tD,su+vec2(0.,e1.y),0.).r)+step(zc-zy,textureLod(tD,su-vec2(0.,e1.y),0.).r))/6.; if(cov<.1) discard;
#endif
 vec3 E=cameraPosition-vW; float ds=length(E); vec3 V=E/ds; float nf=1./(1.+ds*.05);
 /* água parada: arrepio leve do vento, anéis dos passos e das gotas */
 float gu=smoothstep(.40,.62,texture2D(tF,p*.012-uT*vec2(.010,.006)).b); vec2 nd=(texture2D(tN,p*.21+uT*vec2(.030,.018)).xy*2.-1.+(texture2D(tN,p.yx*.47-uT*vec2(.026,.035)).xy*2.-1.)*.6)*.045*(.35+gu)*uWind*smoothstep(.0,.10,gd)*nf; vec3 rp=ds<16.?rip(p,uT):vec3(0.); nd-=rp.xy*.60; if(uCli.z>.02&&ds<26.) nd-=pingo(p)*.42*smoothstep(20.,7.,ds)*smoothstep(.0,.02,gd);
 vec3 N=normalize(vec3(-nd.x,1.,-nd.y)); if(dot(N,V)<.02) N=normalize(N+V*(.05-dot(N,V))); float nv2=max(dot(N,V),0.),F=.02+.98*pow(1.-nv2,5.); vec3 Rr=reflect(-V,N); Rr.y=abs(Rr.y)*.97+.02; Rr=normalize(Rr);
 float som=texture2D(tS,(p-uMap.xy)*uMap.zw+uHalf).r; vec3 rc=sky(Rr,1.5+2.*smoothstep(8.,60.,ds))*mix(vec3(.30,.36,.27),vec3(1.),mix(1.,smoothstep(.25,.95,som),.85*(1.-uRefl)));
 /* reflexo das árvores: a imagem espelhada do mar, vista na direção certa para a altura da poça */
 if(uRefl>.01){ vec4 q=uPV*vec4(vW+Rr*13.,1.); vec2 uv=q.xy/q.w*.5+.5; vec2 ed=smoothstep(vec2(0.),vec2(.05),uv)*smoothstep(vec2(1.),vec2(.95),uv); if(q.w>0.){ vec4 rf=texture2D(tR,uv)*.5+texture2D(tR,uv+vec2(.0015,.004))*.25+texture2D(tR,uv-vec2(.0015,.004))*.25; rc=mix(rc,rf.rgb/max(rf.a,.001),smoothstep(0.,1.,rf.a)*ed.x*ed.y*uRefl*.96); } }
 vec3 Hh=normalize(V+uSun); float nh=max(dot(N,Hh),0.),r2=6e-6,dd=nh*nh*(r2-1.)+1.; vec3 spec=uSunC*min(r2/(3.14159*dd*dd)*.25/max(.12,nv2),40.)*(.02+.98*pow(1.-max(dot(V,Hh),0.),5.))*som;
 float path=gd/max(.34,nv2*.7+.3); vec3 luzA=uSunC*.17*max(uSun.y,0.)*mix(.35,1.,som)+mix(vec3(.22),uCz*.42,uCli.x); vec3 sig=vec3(1.55,1.60,2.6),Tr3=exp(-path*sig),scat=vec3(.082,.082,.052)*luzA; float soft=smoothstep(.0,.026,gd);
 vec3 hz=mix(textureLod(tK,vec2(atan(-V.z,-V.x)*.1591549+.5,.507),4.).rgb*uSky,uFogC,max(uCli.x,clamp(uCli.y*2.,0.,1.))); float fg=1.-exp(-ds*ds*uFogD*uFogD*.55); float es=clamp(rp.z*.30,0.,.35);
#ifdef REFR
 vec2 of=(viewMatrix*vec4(N.x,0.,N.z,0.)).xy*min(path,.5)*.10; of.x*=uRes.y/uRes.x; vec2 s2=clamp(su+of,.001,.999); if((-lz(s2)+vZ)<.0) s2=su; vec3 bg=textureLod(tC,s2,0.).rgb,b0=textureLod(tC,su,0.).rgb; vec3 c=F*rc+spec+(1.-F)*(bg*Tr3+(1.-Tr3)*scat); c=mix(c,vec3(.8,.85,.88)*(luzA+.12),es); c=mix(c,hz,fg); gl_FragColor=vec4(mix(b0,c,soft*cov),1.);
#else
 float Tr=dot(Tr3,vec3(.3333)),al=1.-(1.-F)*Tr; vec3 c=(F*rc+spec+(1.-F)*(1.-Tr)*scat)/max(al,1e-3); c=mix(c,hz,fg); gl_FragColor=vec4(c,al*soft);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
#endif
}` });
}
export class Pocas {
  constructor(U, wats, lista, ter) {
    this.L = lista; this.ter = ter; this.U = U; const n = lista.length, g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 1, 0, 0, 0, 0, 1, 1, 0, 1], 3)); g.setIndex([0, 2, 1, 1, 2, 3]); g.setAttribute('cx', new THREE.InstancedBufferAttribute(new Float32Array(lista.flatMap(l => l.slice(0, 4))), 4)); g.setAttribute('nv', new THREE.InstancedBufferAttribute(new Float32Array(lista.flatMap(l => [l[4], l[5]])), 2)); g.instanceCount = n;
    const pega = w => { const o = {}; for (const k of ['tN', 'tF', 'tK', 'tNu', 'tR', 'uRefl', 'uPV', 'tC', 'tD', 'uRes', 'uNF']) o[k] = w.uniforms[k]; return o; }; this.mt = wats.map((w, i) => material(U, pega(w), !!i)); this.m = new THREE.Mesh(g, this.mt[0]); this.m.frustumCulled = false; this.m.visible = false; this.m.renderOrder = 2; this.beb = []; this.kb = 0; }
  troca(i) { this.m.material = this.mt[i]; this.m.layers.set(i ? 2 : 0); }
  get k() { return this.U.uPo.value; }
  /* fundura da água da poça neste ponto (0 = seco) e a altura da superfície */
  prof(x, z) { if (this.k < .004) return 0; const t = this.ter, D = t.perto(t.pD, x, z); if (D < .02) return 0; return Math.max(0, t.perto(t.pS, x, z) - D + enche(D, this.k) - t.y(x, z)); }
  passo(cam) { const k = this.k; this.m.visible = k > .004; this.perto = false; if (this.m.visible) for (const l of this.L) { const dx = Math.max(l[0] - cam.position.x, 0, cam.position.x - l[2]), dz = Math.max(l[1] - cam.position.z, 0, cam.position.z - l[3]); if (dx * dx + dz * dz < 26 * 26) { this.perto = true; break; } } }
  /* beiras onde os bichos podem beber, refeitas quando o nível muda */
  bebidas(solids) { if (this.k < .3) return []; if (Math.abs(this.k - this.kb) > .1) { this.kb = this.k; this.beb = []; for (const l of this.L) { if (enche(l[5], this.k) < .07) continue; const cx = (l[0] + l[2]) / 2, cz = (l[1] + l[3]) / 2, N = (l[6] || 3) > 20 ? 8 : 3; for (let i = 0; i < N; i++) { const a = i / N * 6.283 + cx, s = Math.sin(a), c = Math.cos(a); let d = 0, dentro = 0; for (; d < 14; d += .15) { if (this.prof(cx + s * d, cz + c * d) > .02) dentro = 1; else if (dentro) break; } if (!dentro || d >= 14) continue; const x = cx + s * (d + .55), z = cz + c * (d + .55); if (!solids.some(q => Math.hypot(q[0] - x, q[1] - z) < q[2] + .8)) this.beb.push([x, z, Math.atan2(-s, -c)]); } } } return this.beb; }
}
