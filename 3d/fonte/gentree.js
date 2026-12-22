import * as THREE from 'three'; import { Tree, TreePreset } from '@dgreenheck/ez-tree';
const pk = a => { const u = new Uint8Array(a.buffer, a.byteOffset, a.byteLength); let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s); };
window.presets = () => Object.keys(TreePreset);
window.gen = (name, seed, ov) => {
  const t = new Tree(); t.options.copy(JSON.parse(JSON.stringify(TreePreset[name]))); t.options.seed = seed; const o = t.options;
  const mer = (a, b) => { for (const k in b) if (b[k] && typeof b[k] === 'object') mer(a[k], b[k]); else a[k] = b[k]; }; mer(o, ov); const tab = [], gb = t.generateBranch; t.generateBranch = function (b) { tab.push([b.level, this.branches.verts.length / 3, b.sectionCount, b.segmentCount, this.branches.indices.length]); gb.call(this, b); }; t.generate();
  const out = { tab, max: o.branch.levels, tipo: o.type, dup: o.leaves.billboard }; for (const [k, m] of [['tronco', t.branchesMesh], ['folhas', t.leavesMesh]]) { const g = m.geometry; out[k] = { p: pk(new Float32Array(g.attributes.position.array)), n: pk(new Float32Array(g.attributes.normal.array)), u: pk(new Float32Array(g.attributes.uv.array)), i: pk(new Uint32Array(g.index.array)) }; }
  return out;
};
