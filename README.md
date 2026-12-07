# OSTEP Capítulo 31 — Semáforos

Seminário de Sistemas Operacionais de Omar Henrique e Davi Patricio.

## Apresentar no navegador

Extraia o ZIP inteiro e abra `index.html`. A apresentação funciona offline.
A seta direita ou a barra de espaço avança por etapas e slides. Use
`F` para tela cheia e `G` para o índice.

O slide 5 permite acompanhar o semáforo passo a passo. No slide 9, o trecho
de produtor–consumidor mostra o protocolo da Figura 31.12. O slide 17 usa
o exercício de ordenação como exemplo final.

## Executar o exemplo final (opcional)

No Linux ou WSL, abra o terminal na pasta que contém `index.html` e rode:

```sh
cc -std=c11 -Wall -Wextra -pthread codigo/demo-semaforos.c -o demo
./demo
```

A saída esperada aparece no slide 17. Os gráficos dos slides 19 e 20 usam
as medições registradas no material original.

## Referência

Remzi H. Arpaci-Dusseau e Andrea C. Arpaci-Dusseau, *Operating Systems:
Three Easy Pieces*, capítulo 31, §§ 31.1–31.9 e exercícios.
