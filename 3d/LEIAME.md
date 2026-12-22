# Última Caçada 3D (teste 3D-1)

Página: `/3d/`. O jogo 2D (`/novo/`) não usa nada daqui.

- Mapa, árvores e plantas: mesmas posições do jogo 2D (`server/lv.bin`, `treeList`, `shrubPos`). 1 bloco de 64 px = 3 m.
- Movimentos: `fonte/anim.js`, tabelas medidas nos quadros `hm/walk`, `hm/run`, `wolf/walk` e `wolf/run` (leste).
- `fonte/`: código do jogo (three.js + esbuild). `fonte/modelos/`: scripts que geram modelos, relevo e texturas.
- Ao mudar algo em `assets/`, subir o `AV` em `main.js` e o `?v=` do `index.html` (o cache do celular guarda os arquivos).

## Créditos
- three.js (MIT); árvores geradas com EZ-Tree, de Daniel Greenheck (MIT)
- Texturas, pedras, samambaia, urtiga, troncos e céu: Poly Haven (CC0)
- Corpo humano de base: MakeHuman (CC0); lobo, roupas, cabelo e água: feitos para este jogo
