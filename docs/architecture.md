# Arhitectura Proiectului

Proiectul **AAC Română** urmează o arhitectură simplă, monolitică, optimizată pentru performanță și ușurință în dezvoltare.

## Privire de ansamblu

Aplicația este compusă dintr-un server backend (scris în Bun) care servește atât fișierele statice ale frontend-ului, cât și endpoint-urile API necesare pentru funcționalități dinamice (cum ar fi TTS).

```text
User
 │
 ├─ HTTP Request ────────────────────────┐
 │                                       ▼
 │                                  Bun Server
 │                                       │
 │◄─ Static Files (HTML, CSS, JS) ───────┤
 │                                       │
 │                                       ├── API Request (/api/tts) ──► TTS Handler
 │                                       │                                   │
 │                                       │                                   └──► Google Gemini API
 │                                       │
 │                                       └── API Request (/api/vocab) ─► Vocab Handler
 │                                                                           │
 │                                                                           └──► vocab.ro.json
```

## Componente

### 1. Frontend (Client-Side)

- **Locație**: `src/app.ts`, `public/index.html`, `public/style.css`
- **Responsabilitate**:
  - Afișarea interfeței utilizator (UI).
  - Gestionarea stării locale (cuvinte selectate, categorie curentă).
  - Interacțiunea cu utilizatorul (click, drag & drop).
  - Comunicarea cu backend-ul pentru TTS.

### 2. Backend (Server-Side)

- **Locație**: `server.ts`, `api/`
- **Responsabilitate**:
  - Servirea fișierelor statice din directorul `public`.
  - Rutarea cererilor API.
  - **`/api/tts`**: Procesează textul primit și îl trimite către Google Gemini pentru a genera audio. Returnează fișierul audio (WAV/MP3) către client.
  - **`/api/index` (sau vocab)**: Servește vocabularul structurat.

### 3. Servicii Externe

- **Google Gemini API**: Furnizează motorul de sinteză vocală (Text-to-Speech) de înaltă calitate pentru limba română.

## Deployment

Proiectul este configurat pentru a fi ușor de deployat pe platforme precum **Vercel** (`vercel.json`), folosind funcții serverless pentru API-uri.
