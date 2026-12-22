import * as THREE from 'three';
/* Luz do sol: sombra perto (dinâmica) + sombra fixa da ilha inteira (assada uma vez) + sombra de nuvens passando */
const C = THREE.ShaderChunk, L0 = 'directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ]';
const ln = C.lights_fragment_begin.split('\n'), k = ln.findIndex(l => l.includes(L0)); if (k > 0) { ln.splice(k + 1, 0, '#ifdef LUZ', 'directLight.color *= luzExtra();', '#endif'); C.lights_fragment_begin = ln.join('\n'); }
export const LU = { tFS: { value: null }, mFS: { value: new THREE.Matrix4() }, uShC: { value: new THREE.Vector4(0, 0, 30, 0) }, tFN: { value: null }, uLT: { value: 0 }, uFS: { value: 0 }, uCloud: { value: 1 } };
const G = `
#ifdef LUZ
uniform highp sampler2DShadow tFS; uniform mat4 mFS; uniform vec4 uShC; uniform sampler2D tFN; uniform float uLT,uFS,uCloud;
float nuvem(vec2 p){ vec2 q=p*.0030+uLT*vec2(.0022,.0013); float a=texture2D(tFN,q).r*.84+texture2D(tFN,q*3.7+.31).g*.16; return mix(1.,mix(1.,.42,smoothstep(.585,.70,a)),uCloud); }
float luzExtra(){ vec3 wp=cameraPosition-vViewPosition*mat3(viewMatrix); float s=1.; if(uFS>.5){ vec4 c=mFS*vec4(wp+vec3(.18,.14,.13),1.); vec3 q=c.xyz/c.w; if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){ vec2 e=vec2(.00022,0.); float f=texture(tFS,vec3(q.xy+e.xy,q.z))*.25+texture(tFS,vec3(q.xy-e.xy,q.z))*.25+texture(tFS,vec3(q.xy+e.yx,q.z))*.25+texture(tFS,vec3(q.xy-e.yx,q.z))*.25; float d=distance(wp.xz,uShC.xy)/uShC.z; s=mix(1.,f,smoothstep(.72,.96,d)); } } return s*nuvem(wp.xz); }
#endif
`;
export function luz(m) { const f = m.onBeforeCompile, key = m.customProgramCacheKey ? m.customProgramCacheKey() : ''; m.defines = { ...(m.defines || {}), LUZ: '' }; m.onBeforeCompile = (s, r) => { if (f) f(s, r); Object.assign(s.uniforms, LU); s.fragmentShader = s.fragmentShader.replace('void main() {', G + '\nvoid main() {'); }; m.customProgramCacheKey = () => key + 'L' + m.uuid; return m; }
/* assa a sombra da ilha toda: chamada uma vez, dentro do passo de sombra do three */
export function assar(R, scene, sol, tam, prep) {
  const l = new THREE.DirectionalLight(0xffffff, 1); l.castShadow = true; l.shadow.mapSize.set(tam, tam); const c = l.shadow.camera; Object.assign(c, { left: -150, right: 150, top: 112, bottom: -112, near: 1, far: 420 }); c.updateProjectionMatrix(); l.shadow.normalBias = 0; l.position.set(120, 0, 75).addScaledVector(sol, 210); l.target.position.set(120, 0, 75); l.updateMatrixWorld(); l.target.updateMatrixWorld();
  const o = R.shadowMap.render; R.shadowMap.render = function (li, sc, cam) { R.shadowMap.render = o; const d = prep(), a = R.shadowMap.autoUpdate, n = R.shadowMap.needsUpdate; R.shadowMap.autoUpdate = true; o.call(R.shadowMap, [l], sc, cam); d(); R.shadowMap.autoUpdate = a; R.shadowMap.needsUpdate = n; LU.tFS.value = l.shadow.map.depthTexture || l.shadow.map.texture; LU.mFS.value.copy(l.shadow.matrix); LU.uFS.value = 1; o.call(R.shadowMap, li, sc, cam); };
}
