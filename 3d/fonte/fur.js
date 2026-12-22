import * as THREE from 'three';
/* Pelo em camadas (shells): uma malha só, com N cópias da pele; cada fio é uma célula 3D presa à pose de descanso, então acompanha o osso. */
export function furGeometry(g, layers) {
  const n = g.attributes.position.count, idx = g.index.array, ni = idx.length, o = new THREE.BufferGeometry();
  for (const k in g.attributes) { let a = g.attributes[k]; if (a.isInterleavedBufferAttribute) { const q = new a.array.constructor(a.count * a.itemSize); for (let i = 0; i < a.count; i++) for (let c = 0; c < a.itemSize; c++) q[i * a.itemSize + c] = a.array[i * a.data.stride + a.offset + c]; if (a.itemSize === 3 && q.BYTES_PER_ELEMENT === 1) { const z = new q.constructor(a.count * 4); for (let i = 0; i < a.count; i++) for (let c = 0; c < 3; c++) z[i * 4 + c] = q[i * 3 + c]; a = { array: z, itemSize: 4, normalized: a.normalized }; } else a = { array: q, itemSize: a.itemSize, normalized: a.normalized }; } A = new a.array.constructor(a.array.length * layers); for (let l = 0; l < layers; l++) A.set(a.array, l * a.array.length); o.setAttribute(k, new THREE.BufferAttribute(A, a.itemSize, a.normalized)); }
  const L = new Float32Array(n * layers); for (let l = 0; l < layers; l++) L.fill(layers > 1 ? l / (layers - 1) : 0, l * n, (l + 1) * n); o.setAttribute('shell', new THREE.BufferAttribute(L, 1));
  const I = new Uint32Array(ni * layers); for (let l = 0; l < layers; l++) for (let i = 0; i < ni; i++) I[l * ni + i] = idx[i] + l * n; o.setIndex(new THREE.BufferAttribute(I, 1));
  o.userData.perLayer = ni; o.userData.layers = layers; return o;
}
export function furMaterial(opt = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: !opt.map, map: opt.map || null, normalMap: opt.nm || null, roughness: opt.rough ?? .82, metalness: 0, envMapIntensity: opt.env ?? .7 }); if (opt.nm) m.normalScale.setScalar(opt.ns ?? 1);
  const u = m.userData.u = { uFreq: { value: opt.freq ?? 420 }, uLen: { value: opt.len ?? 1 }, uDroop: { value: opt.droop ?? .95 }, uWet: { value: 0 }, uSw: { value: new THREE.Vector3() }, uFT: { value: 0 }, uTip: { value: opt.tip ?? 1.25 }, uRim: { value: opt.rim ?? .35 }, uThin: { value: opt.thin ?? 1 } };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
attribute float shell; attribute vec4 _fur; uniform float uLen,uDroop,uFT; uniform vec3 uSw; varying float vShell; varying vec3 vRest; varying float vL;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
vShell=shell; vRest=position; vL=_fur.w; float fl=_fur.w*uLen;
transformed += fl*(normal*shell*(1.-.35*shell) + _fur.xyz*shell*shell*uDroop + shell*shell*(uSw+normal*.10*sin(uFT*3.1+position.z*9.+position.y*7.)+vec3(.12,0.,.10)*sin(uFT*2.3+position.x*11.+position.y*5.)));`);
    s.vertexShader = s.vertexShader.replace('#include <shadowmap_vertex>', `#ifdef USE_SHADOWMAP\nworldPosition.xyz+=vec3(.7213,.4734,.5055)*.07;\n#endif\n#include <shadowmap_vertex>`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying float vShell; varying vec3 vRest; varying float vL; uniform float uFreq,uTip,uRim,uThin;
uint hu(uvec3 v){ v=v*1664525u+1013904223u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; v^=v>>16u; v.x+=v.y*v.z; return v.x; }
float strand(vec3 p,out float r2){ vec3 c=floor(p),f=p-c-.5; uint h=hu(uvec3(ivec3(c)+4096)); float r=float(h&1023u)/1023.; r2=float((h>>10u)&1023u)/1023.; return r-dot(f,f)*.55; }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
float fpx=length(fwidth(vRest))*uFreq; float oct=exp2(ceil(max(0.,log2(max(fpx*.55,1e-3))))); float r2; float st=strand(vRest*uFreq/oct,r2); r2=mix(r2,.5,smoothstep(2.,9.,fpx)*.7); st=mix(st,.55,smoothstep(3.,14.,fpx)*.6);
if(vShell>.001){ if(vL<.0018) discard; float need=(vShell*vShell*.80+vShell*.12)*uThin; if(st<need) discard; }
float occ=mix(mix(1.,.42,smoothstep(.006,.022,vL)),1.,smoothstep(0.,.75,vShell)); occ=mix(occ,.84,smoothstep(.7,2.6,fpx)*.75); r2=mix(r2,.5,smoothstep(.7,2.6,fpx)*.6); diffuseColor.rgb*=occ*(.80+.42*r2)*mix(1.,uTip,vShell*vShell);`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
roughnessFactor=mix(.36,roughnessFactor,smoothstep(.0010,.0019,vL)); /* pele lisa: nariz, casco */`)
      .replace('#include <aomap_fragment>', `#include <aomap_fragment>
reflectedLight.indirectDiffuse*=vec3(1.14,1.02,.74); reflectedLight.indirectSpecular*=vec3(1.05,1.,.82); /* sombra menos azul: o chão e as folhas devolvem luz quente */`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
{ float fr=pow(1.-saturate(dot(normalize(vViewPosition),normal)),3.); totalEmissiveRadiance+=diffuseColor.rgb*fr*uRim; }`);
  };
  return m;
}

/* finura do fio de cada bicho (fios por metro) */
export const PELE = { lobo: { freq: 440 }, cervo: { freq: 620 }, coelho: { freq: 980 }, urso: { freq: 330 } };
