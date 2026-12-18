
## Regras do usuário (sempre seguir)
- Animações do Pixellab: gerar SÓ as 5 direções principais (south, south-east, east, north-east, north). As outras 3 (west, south-west, north-west) são o espelho de east, south-east e north-east — espelhar depois, nunca gerar.
- Respostas curtas, em português do Brasil.
- Árvores, mudas e plantas são OBJETOS no Pixellab: importar com import_object e animar com animate_object (mode=pixminimax). NUNCA usar animate_image / animate_image_pixminimax para elas.
- Pixellab: NUNCA usar o modo v3; sempre pixminimax. Animações sem a pose parada (idle) como quadro (keep_first_frame=false).
