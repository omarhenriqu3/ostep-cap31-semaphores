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
    puts("filha: preparando o resultado");
    if (sem_post(&pronto) == -1) {
        perror("sem_post");
        exit(EXIT_FAILURE);
    }
    return NULL;
}

int main(void) {
    pthread_t thread;
    if (sem_init(&pronto, 0, 0) == -1) {
        perror("sem_init");
        return EXIT_FAILURE;
    }

    puts("principal: início");
    checar_thread(pthread_create(&thread, NULL, filha, NULL));

    while (sem_wait(&pronto) == -1) {
        if (errno != EINTR) {
            perror("sem_wait");
            return EXIT_FAILURE;
        }
    }
    puts("principal: resultado liberado");

    checar_thread(pthread_join(thread, NULL));
    if (sem_destroy(&pronto) == -1) {
        perror("sem_destroy");
        return EXIT_FAILURE;
    }
    return EXIT_SUCCESS;
}
