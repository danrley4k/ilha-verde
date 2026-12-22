# Última Caçada 3D (teste 3D-16)

Página: `/3d/`. O jogo 2D (`/novo/`) não usa nada daqui.

- Mapa, árvores e plantas: mesmas posições do jogo 2D (`server/lv.bin`, `treeList`, `shrubPos`). 1 bloco de 64 px = 3 m.
- Movimento da pessoa: `fonte/anim.js` + `fonte/moc.js`, ciclos gravados de uma pessoa real (captura de movimento CMU: 16_47, 16_22, 16_36, 16_46; parado 139_02; nado 126_12 e 126_04; cortar lenha 79_01), convertidos por `fonte/modelos/moc.py`. O pé apoiado fica preso no chão..
- Movimento do lobo: tabelas medidas nos quadros `wolf/walk`, `wolf/run`, `wolf_sit`, `wolf_howl` e `wolf_c/drink` (leste). O trote é criado.
- Ferramentas: `fonte/ferr.js` (machado, picareta, lança e tocha feitos em código, cada um com cabo, cabeça e corda separados; golpes, corte de árvore com tombo e toco, pedra, caça). Só dá para usar o que já foi criado.
- Criar: `fonte/oficina.js` (receitas em `RECEITAS`, passos em `PASSOS`): a pessoa se ajoelha e monta cada coisa peça por peça. Galhos e pedras soltas ficam no chão; fibra vem das urtigas, juncos e capim alto (`item` e `tiraItem` em `main.js`).
- Mãos: 15 ossos por mão; `fonte/modelos/maos.py` fecha os dedos em volta de um cabo até a pele encostar e grava as poses em `fonte/mao.js`. `segura` e `palma` em `anim.js` levam a mão até um ponto.
- Pés: `pes` em `anim.js`. Parado, cada pé dá o último passo até ficar embaixo do quadril. Agachado: CMU 136_10; ajoelhado é calculado.
- Sobrevivência: `fonte/vida.js` (vida, fome, sede e calor; beber no rio e nas poças, comer, cair, morrer, renascer e a trouxa que fica onde a pessoa caiu). Tudo é salvo no aparelho (`ilha3d_vida`, `ilha3d_moc`, `ilha3d_fog`).
- Fogueira: `fonte/fogueira.js` (5 madeiras e 2 pedras; cada lenha dura 38 s, chuva gasta mais; a carne fica pronta em cerca de 22 s e queima em 75 s; fogo aceso afasta lobos e urso).
- Furtivo: `fonte/visao.js` (o que cada animal enxerga e escuta, em `SENT`). Pedra, tronco, moita e barranco tapam a visão; barulho só deixa desconfiado; quem viu lembra (`viu`) e sabe onde você se escondeu. `solids` guarda a altura no 4º número (sem altura = árvore) e `moitas` são as plantas que escondem.
- Perigo: `fonte/perigo.js` (cerco e mordida dos lobos; tocha, lança e fogo espantam) e fase `patada` do urso em `fonte/fauna.js`. Cair, levantar, agachar e comer: CMU 90_18, 140_08, 69_70 e 79_15.
- Clima: `fonte/clima.js` (sol, nublado, chuva, tempestade, neblina, neve): muda sozinho ou pelo botão; `?cl=chuva` abre direto. Níveis das árvores (muda, jovem, adulta, antiga): `nivelInicial`, `tamanho` e `cresce` em `main.js`.
- Árvores: uma malha só; `trees.py` ordena folhas e galhos para a árvore perder detalhe aos poucos com a distância (sem troca de modelo visível).
- `fonte/pos.js`: imagem final (HDR, brilho, cor); `luz.js`: sombra da ilha inteira e das nuvens; `world.js`: chão, água e céu; `flora.js`: juncos, flores, gaivotas, respingos, pegadas.
- Cervo, coelho e urso: modelos esculpidos por `fonte/modelos/{sculpt,cervo,coelho,urso}.py`; passos e poses em `fonte/bichos.js`; comportamento e caçada da alcateia em `fonte/fauna.js`.
- Textura e relevo dos bichos (músculos, costelas, focinho, fios): `fonte/modelos/detalhe.py` grava `pel_<bicho>.webp` e `_n.webp`.
- Ondas: `fonte/modelos/ondas.py` calcula o tempo que a onda leva do mar aberto até cada ponto (`onda.bin`); só existe onda onde o mar alcança.
- Pele, cabelo em mechas e dedos que fecham no cabo: `fonte/pessoa.js`, `fonte/mao.js` e `fonte/modelos/human*.py`.
- Poças da chuva: `fonte/modelos/pocas.py` cava os buracos no terreno (o relevo original fica em `out/terra0.bin`) e grava até onde cada um enche; `fonte/pocas.js` desenha a água, que sobe com a chuva e seca depois. Os bichos bebem nelas.
- Gestos, arrancada e freada: trechos de captura CMU 143_02, 143_03, 79_68, 80_41, 42_01 e 40_10 (`trecho` em `moc.py`).
- Desempenho: `fonte/diag.js` (botão Log: registro, Medir o que pesa, Copiar). Qualidades: Mínimo, Leve, Médio e Alto. Malhas leves dos bichos: `lodmalha.mjs`. O personagem é o mesmo em todas as qualidades; o Mínimo desliga sombras, capim e enfeites (`minimo` em `main.js`).
- Árvores distantes no Mínimo e no Leve: `fonte/placas.js` fotografa cada espécie de 6 lados ao abrir e desenha um retângulo no lugar da árvore longe (`imp` = distância da troca). No Leve a sombra das árvores é a assada, parada.
- `fonte/`: código do jogo (three.js + esbuild). `fonte/modelos/`: scripts que geram modelos, relevo e texturas.
- Ao mudar algo em `assets/`, subir o `AV` em `main.js` e o `?v=` do `index.html` (o cache do celular guarda os arquivos).

## Créditos
- three.js (MIT); árvores geradas com EZ-Tree, de Daniel Greenheck (MIT)
- Texturas, pedras, samambaia, urtiga, troncos e céu: Poly Haven (CC0)
- Andar e correr: The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217. (uso livre; versão BVH de Bruce Hahne)
- Corpo humano de base: MakeHuman (CC0); lobo, roupas, cabelo e água: feitos para este jogo
