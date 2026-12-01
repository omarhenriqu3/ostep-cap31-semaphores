// Gerado por codigo/medir.py (medicoes reais). Nao editar a mao.
window.MEDICOES = {
  "meta": {
    "os": "Ubuntu 24.04.5 LTS",
    "cpu": "Intel(R) Xeon(R) Processor @ 2.10GHz",
    "cpus": 2,
    "compiler": "13.3.0",
    "flags": "-O2 -pthread",
    "repeticoes": 5,
    "loops_por_thread": 20000,
    "segundos_rw": 2
  },
  "starvation": {
    "reader-writer": {
      "1": {
        "escritas": 4,
        "espera_max_ms": 923.7,
        "leituras": 1796
      },
      "2": {
        "escritas": 1,
        "espera_max_ms": 1900.6,
        "leituras": 3610
      },
      "4": {
        "escritas": 1,
        "espera_max_ms": 1900.7,
        "leituras": 7238
      },
      "8": {
        "escritas": 1,
        "espera_max_ms": 1900.5,
        "leituras": 14556
      },
      "16": {
        "escritas": 1,
        "espera_max_ms": 1900.4,
        "leituras": 28910
      }
    },
    "reader-writer-nostarve": {
      "1": {
        "escritas": 172,
        "espera_max_ms": 1.3,
        "leituras": 1789
      },
      "2": {
        "escritas": 171,
        "espera_max_ms": 1.9,
        "leituras": 3545
      },
      "4": {
        "escritas": 171,
        "espera_max_ms": 1.6,
        "leituras": 6958
      },
      "8": {
        "escritas": 171,
        "espera_max_ms": 1.9,
        "leituras": 13709
      },
      "16": {
        "escritas": 170,
        "espera_max_ms": 3.1,
        "leituras": 27494
      }
    }
  },
  "locks": {
    "mutex": {
      "1": {
        "mediana_ms": 0.7,
        "min_ms": 0.5,
        "max_ms": 0.7
      },
      "2": {
        "mediana_ms": 3.3,
        "min_ms": 3.2,
        "max_ms": 4.1
      },
      "4": {
        "mediana_ms": 6.5,
        "min_ms": 4.2,
        "max_ms": 6.9
      },
      "8": {
        "mediana_ms": 14.6,
        "min_ms": 10.8,
        "max_ms": 15.4
      }
    },
    "sem": {
      "1": {
        "mediana_ms": 0.8,
        "min_ms": 0.7,
        "max_ms": 0.8
      },
      "2": {
        "mediana_ms": 7.0,
        "min_ms": 6.7,
        "max_ms": 7.8
      },
      "4": {
        "mediana_ms": 13.1,
        "min_ms": 12.0,
        "max_ms": 18.3
      },
      "8": {
        "mediana_ms": 26.2,
        "min_ms": 21.8,
        "max_ms": 34.4
      }
    },
    "zem": {
      "1": {
        "mediana_ms": 1.1,
        "min_ms": 1.0,
        "max_ms": 1.8
      },
      "2": {
        "mediana_ms": 7.1,
        "min_ms": 7.0,
        "max_ms": 7.5
      },
      "4": {
        "mediana_ms": 15.4,
        "min_ms": 10.7,
        "max_ms": 19.2
      },
      "8": {
        "mediana_ms": 32.3,
        "min_ms": 24.5,
        "max_ms": 37.9
      }
    },
    "nostarve": {
      "1": {
        "mediana_ms": 1.8,
        "min_ms": 1.7,
        "max_ms": 1.9
      },
      "2": {
        "mediana_ms": 292.9,
        "min_ms": 130.5,
        "max_ms": 327.3
      },
      "4": {
        "mediana_ms": 993.1,
        "min_ms": 240.1,
        "max_ms": 1019.4
      },
      "8": {
        "mediana_ms": 1671.0,
        "min_ms": 1555.8,
        "max_ms": 1746.3
      }
    }
  }
};
