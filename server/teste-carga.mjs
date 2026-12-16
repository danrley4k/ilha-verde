// Teste de carga: node teste-carga.mjs <bots> <segundos> <ws://endereço:porta>  (rode dentro de server/)
import WebSocket from 'ws';
const N = +process.argv[2] || 20, DUR = (+process.argv[3] || 30) * 1000, URL = process.argv[4] || 'ws://localhost:8787';
let rx = 0, msgs = 0, conn = 0, lagSum = 0, lagN = 0, lagMax = 0;
const bots = [];
for (let i = 0; i < N; i++) {
  const w = new WebSocket(URL); const b = { w, x: 4000 + Math.random() * 2500, y: 4000 + Math.random() * 2500, dn: 0, id: 0, last: 0, an: [] };
  w.on('open', () => w.send(JSON.stringify({ t: 'join', name: 'Bot' + i, x: Math.round(b.x), y: Math.round(b.y), tok: 'bot' + String(i).padStart(18, '0') })));
  w.on('message', d => { rx += d.length; msgs++; const m = JSON.parse(d); if (m.t === 'welcome') { b.id = m.id; conn++; } if (m.t === 'a') { b.an = m.a; const now = performance.now(); if (b.last) { const dt = now - b.last; lagSum += dt; lagN++; if (dt > lagMax) lagMax = dt; } b.last = now; } if (m.t === 'pos') { b.x = m.x; b.y = m.y; } if (m.t === 'rs') { b.x = m.x; b.y = m.y; } });
  w.on('error', () => {}); bots.push(b);
}
const iv = setInterval(() => {   // cada bot manda o estado 10x por segundo, anda, às vezes bate num bicho ou conversa
  for (const b of bots) { if (!b.id || b.w.readyState !== 1) continue;
    if (Math.random() < .05) b.dn = (Math.random() * 8) | 0; const a = b.dn * .7854; b.x = Math.max(200, Math.min(10000, b.x + Math.cos(a) * 9)); b.y = Math.max(200, Math.min(10000, b.y + Math.sin(a) * 9));
    b.w.send(JSON.stringify({ t: 's', x: Math.round(b.x), y: Math.round(b.y), dn: b.dn, mv: 1, run: 0, inW: 0, wp: 'hm', a: null }));
    const r = Math.random(); if (r < .02 && b.an.length) b.w.send(JSON.stringify({ t: 'h', id: b.an[0][0], dmg: 10 })); else if (r < .03) b.w.send(JSON.stringify({ t: 'c', m: 'oi' })); else if (r < .04) b.w.send(JSON.stringify({ t: 'x', k: (Math.floor(b.x / 64)) * 100000 + Math.floor(b.y / 64) })); }
}, 100);
setTimeout(async () => {
  const h = await fetch('http://' + URL.replace('ws://', '') + '/').then(r => r.json()).catch(() => ({}));
  console.log(`bots ${N} conectados ${conn} | recebido por bot: ${(rx / N / (DUR / 1000) / 1024).toFixed(1)} KB/s | intervalo médio entre atualizações: ${(lagSum / Math.max(1, lagN)).toFixed(0)} ms (pior ${lagMax.toFixed(0)} ms)`);
  console.log('servidor:', JSON.stringify(h)); clearInterval(iv); process.exit();
}, DUR);
