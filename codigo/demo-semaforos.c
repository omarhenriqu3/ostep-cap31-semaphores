#define _POSIX_C_SOURCE 200809L
#include <errno.h>
#include <pthread.h>
#include <semaphore.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static sem_t pronto;

static void checar_thread(int erro) {
    if (erro != 0) {
        fprintf(stderr, "pthread: %s\n", strerror(erro));
        exit(EXIT_FAILURE);
    }
}

static void *filha(void *arg) {
    (void)arg;

    puts("[filha] Passo 1: começou a execução.");
    puts("[filha] Passo 2: preparando o resultado.");

    if (sem_post(&pronto) == -1) {
        perror("sem_post");
        exit(EXIT_FAILURE);
    }

    puts("[filha] Passo 3: liberou o semáforo e terminou.");
    return NULL;
}

int main(void) {
    pthread_t thread;

    puts("[principal] Passo 1: inicializando o semáforo.");
    if (sem_init(&pronto, 0, 0) == -1) {
        perror("sem_init");
        return EXIT_FAILURE;
    }

    puts("[principal] Passo 2: criando a thread filha.");
    checar_thread(pthread_create(&thread, NULL, filha, NULL));

    puts("[principal] Passo 3: esperando a filha liberar o semáforo.");
    while (sem_wait(&pronto) == -1) {
        if (errno != EINTR) {
            perror("sem_wait");
            return EXIT_FAILURE;
        }
        puts("[principal] A espera foi interrompida; tentando novamente.");
    }

    puts("[principal] Passo 4: semáforo liberado; resultado disponível.");

    checar_thread(pthread_join(thread, NULL));
    puts("[principal] Passo 5: filha terminou; destruindo o semáforo.");

    if (sem_destroy(&pronto) == -1) {
        perror("sem_destroy");
        return EXIT_FAILURE;
    }

    puts("[principal] Passo 6: programa encerrado.");
    return EXIT_SUCCESS;
}