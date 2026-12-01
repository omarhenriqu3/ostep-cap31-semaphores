# OSTEP Cap. 31 — Semáforos

Apresentação em HTML para a disciplina de **Sistemas Operacionais**, cobrindo o Capítulo 31 do OSTEP e as 6 questões de código do *Homework*.

## Equipe
| Parte | Quem | Slides |
|---|---|---|
| 1 · Conceito e problemas clássicos | Omar Henrique | 3 a 11 |
| 2 · Implementação e prática | Davi Patricio | 12 a 20 |

## Como abrir
Abra `index.html` no navegador. Funciona sem internet: as fontes estão em `assets/fontes`.

- `→` / `Espaço` ou clique: avança
- `←` ou clique no lado esquerdo: volta
- `F`: tela cheia · `G`: índice · `N`: notas do apresentador

## Compilar e testar os códigos (Linux / WSL)
```bash
cd codigo
make
./fork-join
./rendezvous
./barrier -n 16 -r 5000 -q
./reader-writer -r 8 -s 2
./reader-writer-nostarve -r 8 -s 2
./mutex-nostarve -n 8 -l 5000
./producer-consumer -m 10 -p 8 -c 8 -l 20000
timeout 2 ./producer-consumer -d -v -l 3      # deadlock (exit 124)
timeout 2 ./dining-philosophers -d -v         # deadlock (exit 124)
./dining-philosophers -l 200
./throttle -n 200 -k 4
```

## Demonstrações (pontos extras)
Cada slide com a faixa **DEMO** indica o comando que deve ser rodado naquele momento da explicação. Para rodar tudo em ordem, com pausa entre elas:

```bash
cd codigo
make
./demo.sh              # menu completo, Enter para continuar
./demo.sh fork-join    # ou uma demonstração só
```
Nomes: `fork-join`, `rendezvous`, `barreira`, `buffer`, `deadlock-buffer`, `filosofos`, `deadlock-filosofos`, `leitores`, `sem-starvation`, `mutex-justo`, `throttle`, `locks`.

## Refazer as medições
```bash
cd codigo
make
python3 medir.py 5    # mediana de 5 execuções
```
O script atualiza `resultados.json` e `assets/dados.js`, usados nos slides 17 e 18. As notas do apresentador descrevem os resultados originais.

## Fontes
- Arpaci-Dusseau, *Operating Systems: Three Easy Pieces*, Cap. 31.
- A. Downey, *The Little Book of Semaphores*.
