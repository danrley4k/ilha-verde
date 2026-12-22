import * as THREE from 'three';
/* Luz do sol: sombra perto (dinâmica) + sombra fixa da ilha inteira (assada uma vez) + sombra de nuvens passando.
   Nuvem é calculada por vértice (é bem larga); em folhas, capim e plantas (v:1) a sombra da ilha também é por vértice. */
const C = THREE.ShaderChunk, L0 = 'directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ]';
const ln = C.lights_fragment_begin.split('\n'), k = ln.findIndex(l => l.includes(L0)); if (k > 0) { ln.splice(k + 1, 0, '#ifdef LUZ', 'directLight.color *= luzExtra();', '#endif'); C.lights_fragment_begin = ln.join('\n'); } else console.error('luz: three mudou');
{ /* filtro da sombra: 1 leitura nas plantas, 4 no resto (antes eram 5 com 10 senos por ponto) */
  const s = C.shadowmap_pars_fragment, a = s.indexOf('float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;'), b = s.indexOf(') * 0.2;', a); if (a > 0 && b > 0) C.shadowmap_pars_fragment = s.slice(0, a) + `
#ifdef LUZV
shadow=texture(shadowMap,shadowCoord.xyz);
#else
float phi=interleavedGradientNoise(gl_FragCoord.xy)*PI2; vec2 q=vec2(cos(phi),sin(phi))*radius,w=vec2(-q.y,q.x); shadow=(texture(shadowMap,vec3(shadowCoord.xy+q*.9,shadowCoord.z))+texture(shadowMap,vec3(shadowCoord.xy-q*.45,shadowCoord.z))+texture(shadowMap,vec3(shadowCoord.xy+w*.7,shadowCoord.z))+texture(shadowMap,vec3(shadowCoord.xy-w*.8,shadowCoord.z)))*.25;
#endif
` + s.slice(b + 8); else console.error('sombra: three mudou'); }
{ /* luz do céu nas superfícies foscas: 9 contas no lugar de várias leituras do mapa do céu por ponto (mesma cor, bem mais leve) */
  const s = C.lights_fragment_maps, t = 'irradiance += getIBLIrradiance( geometryNormal );'; if (s.includes(t)) C.lights_fragment_maps = s.replace(t, `
#ifdef LUZ
{ vec3 n=normalize(geometryNormal*mat3(viewMatrix)); irradiance+=max(vec3(0.),vec3(0.6312,0.8960,1.4430)+vec3(0.4594,0.5510,0.6665)*n.x+vec3(0.0954,0.1509,0.3049)*n.y+vec3(0.3036,0.3740,0.4754)*n.z+vec3(0.0786,0.0986,0.1372)*(n.x*n.y)+vec3(0.0504,0.0645,0.0920)*(n.y*n.z)+vec3(0.3273,0.3939,0.4913)*(n.x*n.z)+vec3(-0.2926,-0.3911,-0.5353)*(n.y*n.y)+vec3(0.0648,0.0778,0.0938)*(n.x*n.x-n.z*n.z))*PI*envMapIntensity; }
#else
irradiance += getIBLIrradiance( geometryNormal );
#endif
`).replace('#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )', '#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular ) && !defined( MIN )'); else console.error('luz do céu: three mudou'); }
export const LU = { tFS: { value: null }, mFS: { value: new THREE.Matrix4() }, uShC: { value: new THREE.Vector4(0, 0, 30, 0) }, tFN: { value: null }, uLT: { value: 0 }, uFS: { value: 0 }, uCloud: { value: 1 }, uTo: { value: new THREE.Vector4(0, 0, 0, 0) }, uFo: { value: new THREE.Vector4(0, 0, 0, 0) } };
const FS = `uniform highp sampler2DShadow tFS; uniform mat4 mFS; uniform float uFS;
float longe(vec3 wp){ vec4 c=mFS*vec4(wp+vec3(.18,.14,.13),1.); vec3 q=c.xyz/c.w; if(uFS<.5||q.x<0.||q.x>1.||q.y<0.||q.y>1.) return 1.; `;
const VX = `
#ifdef LUZ
uniform sampler2D tFN; uniform float uLT,uCloud; varying float vNu;
#ifdef LUZV
uniform vec4 uShC; varying float vFx; ${FS} return texture(tFS,q); }
#endif
#endif
`, VM = `
#ifdef LUZ
{ vec3 wq=cameraPosition+mvPosition.xyz*mat3(viewMatrix); vec2 q=wq.xz*.0030+uLT*vec2(.0022,.0013); 
#ifdef USE_SHADOWMAP
float a=textureLod(tFN,q,1.).r*.84+textureLod(tFN,q*3.7+.31,1.).g*.16; vNu=mix(1.,mix(1.,.42,smoothstep(.585,.70,a)),uCloud);
#else
vNu=1.;
#endif
#ifdef LUZV
float d=distance(wq.xz,uShC.xy)/uShC.z; vFx=d<.72?1.:mix(1.,longe(wq),smoothstep(.72,.96,d));
#endif
}
#endif
#include <fog_vertex>`, FX = `
#ifdef LUZ
varying float vNu;
#ifdef LUZV
varying float vFx; float luzExtra(){ return vNu*vFx; }
#else
uniform vec4 uShC; ${FS} vec2 e=vec2(.00022,0.); return texture(tFS,vec3(q.xy+e.xy,q.z))*.25+texture(tFS,vec3(q.xy-e.xy,q.z))*.25+texture(tFS,vec3(q.xy+e.yx,q.z))*.25+texture(tFS,vec3(q.xy-e.yx,q.z))*.25; }
float luzExtra(){ vec3 wp=cameraPosition-vViewPosition*mat3(viewMatrix); float d=distance(wp.xz,uShC.xy)/uShC.z; return d<.72?vNu:vNu*mix(1.,longe(wp),smoothstep(.72,.96,d)); }
#endif
#endif
`;
export function luz(m, o = {}) { const f = m.onBeforeCompile, key = m.customProgramCacheKey ? m.customProgramCacheKey() : ''; m.defines = { ...(m.defines || {}), LUZ: '' }; if (o.v) m.defines.LUZV = ''; if (o.longe) m.defines.LONGE = ''; m.onBeforeCompile = (s, r) => { if (f) f(s, r); Object.assign(s.uniforms, LU); s.fragmentShader = s.fragmentShader.replace('void main() {', 'uniform vec4 uTo,uFo;\nvec3 brilho(vec4 L,vec3 P,vec3 n){ vec3 tl=L.xyz-P; float t2=dot(tl,tl); return t2<90.?vec3(1.,.50,.17)*L.w*(.35+.65*max(dot(n,normalize(tl)),0.))/(1.+t2*.55)*smoothstep(90.,30.,t2):vec3(0.); }\n' + FX + '\nvoid main() {').replace('#include <lights_fragment_end>', `#include <lights_fragment_end>\nif(uTo.w+uFo.w>0.){ vec3 pw=cameraPosition-vViewPosition*mat3(viewMatrix),nw=(vec4(normal,0.)*viewMatrix).xyz; if(uTo.w>0.) reflectedLight.directDiffuse+=diffuseColor.rgb*brilho(uTo,pw,nw); if(uFo.w>0.) reflectedLight.directDiffuse+=diffuseColor.rgb*brilho(uFo,pw,nw); }`); s.vertexShader = s.vertexShader.replace('void main() {', VX + '\nvoid main() {').replace('#include <fog_vertex>', VM); }; m.customProgramCacheKey = () => key + 'L' + (o.v || 0) + (o.longe || 0); return m; }
/* assa a sombra da ilha toda: chamada uma vez, dentro do passo de sombra do three */
let velha = null;
export function assar(R, scene, sol, tam, prep) {
  const l = new THREE.DirectionalLight(0xffffff, 1); l.castShadow = true; l.shadow.mapSize.set(tam, tam); const c = l.shadow.camera; Object.assign(c, { left: -150, right: 150, top: 112, bottom: -112, near: 1, far: 420 }); c.updateProjectionMatrix(); l.shadow.normalBias = 0; l.position.set(120, 0, 75).addScaledVector(sol, 210); l.target.position.set(120, 0, 75); l.updateMatrixWorld(); l.target.updateMatrixWorld();
  const o = R.shadowMap.render; R.shadowMap.render = function (li, sc, cam) { R.shadowMap.render = o; const d = prep(), a = R.shadowMap.autoUpdate, n = R.shadowMap.needsUpdate; R.shadowMap.autoUpdate = true; o.call(R.shadowMap, [l], sc, cam); d(); R.shadowMap.autoUpdate = a; R.shadowMap.needsUpdate = n; LU.tFS.value = l.shadow.map.depthTexture || l.shadow.map.texture; LU.mFS.value.copy(l.shadow.matrix); LU.uFS.value = 1; if (velha) velha.dispose(); velha = l.shadow; o.call(R.shadowMap, li, sc, cam); };
}

/* o céu azul pinta demais o que é cinza ou marrom na sombra: esquenta a luz indireta */
export function morna(m, k = 1) { const f = m.onBeforeCompile, key = m.customProgramCacheKey; m.onBeforeCompile = (s, r) => { f.call(m, s, r); s.fragmentShader = s.fragmentShader.replace('#include <aomap_fragment>', `#include <aomap_fragment>\nreflectedLight.indirectDiffuse*=vec3(${(1 + .26 * k).toFixed(3)},${(1 - .02 * k).toFixed(3)},${(1 - .27 * k).toFixed(3)}); reflectedLight.indirectSpecular*=vec3(.55,.52,.44);`); }; m.customProgramCacheKey = () => (key ? key.call(m) : '') + 'M' + k; return m; }
