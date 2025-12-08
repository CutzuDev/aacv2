# Explicarea Fișierelor

Structura proiectului este organizată pentru a separa clar responsabilitățile între frontend, backend și configurare.

## Structura de Fișiere

Iată o reprezentare vizuală a structurii proiectului:

```text
aac-romanian-bun/
├── api/
│   ├── index.ts          # API Handler pentru vocabular
│   └── tts.ts            # API Handler pentru Text-to-Speech (Gemini)
├── docs/                 # Documentația proiectului
├── public/
│   ├── app.js            # Codul compilat (client-side)
│   ├── index.html        # Pagina principală
│   ├── style.css         # Stilurile CSS
│   └── vocab.ro.json     # Datele vocabularului
├── src/
│   └── app.ts            # Codul sursă TypeScript (client-side)
├── dev.ts                # Script de dezvoltare
├── package.json          # Dependențe și scripturi
├── server.ts             # Serverul principal (Bun)
├── tsconfig.json         # Configurare TypeScript
└── vercel.json           # Configurare Deployment
```

## Detalii Fișiere

### Rădăcină (Root)

- **`server.ts`**: Punctul de intrare pentru serverul backend. Configurează serverul Bun, rutele API și servirea fișierelor statice.
- **`dev.ts`**: Script utilitar pentru pornirea mediului de dezvoltare (poate rula build-uri watch mode).
- **`package.json`**: Definește dependențele proiectului (Bun, TypeScript, Google GenAI) și scripturile de rulare (`dev`, `build`, `start`).
- **`tsconfig.json`**: Configurația compilatorului TypeScript.
- **`vercel.json`**: Configurația pentru deployment-ul pe Vercel (definește rutele și funcțiile serverless).
- **`.env`**: (Nu este în repo) Stochează variabilele de mediu sensibile, precum `GEMINI_API_KEY`.

### Directorul `src/` (Sursă Frontend)

- **`src/app.ts`**: Codul sursă principal pentru frontend. Conține toată logica aplicației:
  - Gestionarea stării (cuvinte, drag & drop).
  - Manipularea DOM-ului.
  - Logica pentru cererile TTS.
  - Acest fișier este compilat în `public/app.js`.

### Directorul `api/` (Backend Handlers)

- **`api/tts.ts`**: Handler-ul pentru endpoint-ul de Text-to-Speech. Intermediază comunicarea cu Google Gemini API.
- **`api/index.ts`**: Handler pentru a servi vocabularul sau alte date de configurare.

### Directorul `public/` (Active Statice)

- **`public/index.html`**: Fișierul HTML principal. Conține structura de bază a paginii.
- **`public/style.css`**: Fișierul CSS pentru stilizarea aplicației.
- **`public/app.js`**: Fișierul JavaScript compilat (generat din `src/app.ts`). Acesta este fișierul care rulează efectiv în browser.
- **`public/vocab.ro.json`**: Fișier JSON care conține baza de date de cuvinte și emoji-uri.
