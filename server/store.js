/* Salvamento do mundo: um arquivo JSON com as árvores cortadas e o perfil de cada jogador (ligado ao código secreto do aparelho).
   Fica fora do repositório (DATA_DIR, padrão /var/lib/uc), então atualizar o servidor não apaga nada. */
import fs from 'node:fs';
let DIR = process.env.DATA_DIR || '/var/lib/uc';
try { fs.mkdirSync(DIR, { recursive: true }); fs.accessSync(DIR, fs.constants.W_OK); } catch { DIR = new URL('./data', import.meta.url).pathname; fs.mkdirSync(DIR, { recursive: true }); }
const FILE = DIR + '/world.json';
export const where = FILE;
export function load() { try { const d = JSON.parse(fs.readFileSync(FILE, 'utf8')); return { cut: d.cut || [], logs: d.logs || [], players: d.players || {}, animals: d.animals, map: d.map, structs: d.structs || [], saps: d.saps || [], agua: d.agua || null }; } catch { return { cut: [], logs: [], players: {}, animals: null, map: null, structs: [], saps: [] }; } }
export function save(data) { const tmp = FILE + '.tmp'; fs.writeFileSync(tmp, JSON.stringify(data)); fs.renameSync(tmp, FILE); }   // grava num arquivo temporário e troca, para nunca ficar pela metade
