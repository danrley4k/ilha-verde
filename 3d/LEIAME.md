# Última Caçada 3D (teste 3D-2)

Página: `/3d/`. O jogo 2D (`/novo/`) não usa nada daqui.

- Mapa, árvores e plantas: mesmas posições do jogo 2D (`server/lv.bin`, `treeList`, `shrubPos`). 1 bloco de 64 px = 3 m.
- Movimentos: `fonte/anim.js`, tabelas medidas nos quadros `hm/walk`, `hm/run`, `wolf/walk`, `wolf/run`, `wolf_sit`, `wolf_howl` e `wolf_c/drink` (leste). O trote e o nado são criados.
- `fonte/pos.js`: imagem final (HDR, brilho, cor); `luz.js`: sombra da ilha inteira e das nuvens; `world.js`: chão, água e céu; `flora.js`: juncos, flores, gaivotas, respingos, pegadas.
- Cervo, coelho e urso: scripts prontos em `fonte/modelos/`, ainda fora do jogo.
- `fonte/`: código do jogo (three.js + esbuild). `fonte/modelos/`: scripts que geram modelos, relevo e texturas.
- Ao mudar algo em `assets/`, subir o `AV` em `main.js` e o `?v=` do `index.html` (o cache do celular guarda os arquivos).

## Créditos
- three.js (MIT); árvores geradas com EZ-Tree, de Daniel Greenheck (MIT)
- Texturas, pedras, samambaia, urtiga, troncos e céu: Poly Haven (CC0)
- Corpo humano de base: MakeHuman (CC0); lobo, roupas, cabelo e água: feitos para este jogo
