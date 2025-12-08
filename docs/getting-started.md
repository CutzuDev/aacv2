# Getting Started

Acest ghid te va ajuta să configurezi și să rulezi proiectul **AAC Română** pe mașina ta locală.

## Cerințe preliminare

- **Bun**: Acest proiect folosește [Bun](https://bun.sh/) ca runtime, package manager și bundler.

  **macOS, Linux, WSL:**

  ```bash
  curl -fsSL https://bun.sh/install | bash
  ```

  **Windows:**

  ```powershell
  powershell -c "irm bun.sh/install.ps1 | iex"
  ```

## Instalare

1.  **Clonează repository-ul:**

    ```bash
    git clone <repository-url>
    cd aac-romanian-bun
    ```

2.  **Instalează dependențele:**

    ```bash
    bun install
    ```

3.  **Configurare variabile de mediu:**
    Creează un fișier `.env` în rădăcina proiectului și adaugă cheia API pentru Google Gemini (necesară pentru funcționalitatea Text-to-Speech):
    ```env
    GEMINI_API_KEY=cheia_ta_aici
    ```

## Rulare în modul de dezvoltare

Pentru a porni serverul de dezvoltare (care include watch mode pentru frontend și backend):

```bash
bun run dev
```

Aplicația va fi accesibilă la `http://localhost:3000`.

## Construire pentru producție

Pentru a construi fișierele frontend optimizate pentru producție:

```bash
bun run build
```

## Rulare server producție

După construire, poți rula serverul:

```bash
bun start
```
