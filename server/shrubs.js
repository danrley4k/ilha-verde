/* Mato rasteiro e cogumelos: mesmo sorteio do jogo (posições iguais no servidor e no cliente). Chave: moita 9000000+n, cogumelo 9500000+n */
import { gm, hi, treeList } from './animals.js';
export const SH_KEY = 9000000, MU_KEY = 9500000;
const T = 64, W = 80, H = 50, NSH = 320, NMU = 90;
let SH = null, MU = null;
export const SPS = ['aveleira', 'amoreira', 'azevinho', 'samambaia'];
function build() {
  const tr = treeList().map(t => [t[2], t[3]]); SH = []; MU = [];
  const near = (x, y, r, L) => { for (const q of L) if (Math.abs(q[0] - x) < r && Math.abs(q[1] - y) < r && Math.hypot(q[0] - x, q[1] - y) < r) return true; return false; };
  for (let i = 0; i < 30000 && SH.length < NSH; i++) {
    const tx = hi(i * 11 + 5, 131) % W, ty = hi(i * 13 + 7, 151) % H;
    if (gm[ty * W + tx] !== 1 || (Math.abs(tx - 16) < 4 && Math.abs(ty - 25) < 4)) continue;
    const x = tx * T + 8 + hi(tx + 3, ty + i) % 48, y = ty * T + 20 + hi(ty + 9, tx + i) % 40;
    if (near(x, y, 52, tr) || near(x, y, 72, SH)) continue;
    const r = hi(i, 977) % 100; SH.push([x, y, r < 38 ? 3 : r < 58 ? 0 : r < 78 ? 1 : 2]);
  }
  for (let i = 0; i < 6000 && MU.length < NMU; i++) {
    const t = tr[hi(i * 3, 5) % tr.length], a = hi(i, 41) / 1024 * 6.2832, d = 40 + hi(i, 43) % 60, x = Math.round(t[0] + Math.cos(a) * d), y = Math.round(t[1] + Math.sin(a) * d * .7 + 10);
    const tx = Math.floor(x / T), ty = Math.floor(y / T); if (tx < 1 || ty < 1 || tx >= W - 1 || ty >= H - 1 || gm[ty * W + tx] !== 1 || near(x, y, 30, MU) || near(x, y, 40, SH)) continue;
    MU.push([x, y, hi(i, 47) % 100 < 55 ? 0 : 1]);
  }
}
export const shrubs = () => { if (!SH) build(); return SH; };
export const mushrooms = () => { if (!MU) build(); return MU; };
export const shrubPos = key => { if (key >= MU_KEY) return mushrooms()[key - MU_KEY] || null; if (key >= SH_KEY) return shrubs()[key - SH_KEY] || null; return null; };
