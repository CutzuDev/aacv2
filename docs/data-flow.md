# Fluxul de Date (Data Flow)

Acest document descrie modul în care datele circulă prin aplicația AAC Română, de la interacțiunea utilizatorului până la procesarea pe server.

## 1. Încărcarea Inițială

1.  **Request**: Utilizatorul accesează pagina principală (`/`).
2.  **Server**: `server.ts` servește `index.html`, `style.css` și `app.js` (bundle-ul compilat).
3.  **Client**: `app.js` se inițializează și face un request `GET` către `/vocab.ro.json` (sau prin API) pentru a obține lista de cuvinte.
4.  **Render**: Interfața (grila de cuvinte) este randată pe baza datelor primite.

## 2. Construirea Propoziției

1.  **Interacțiune**: Utilizatorul dă click pe un cuvânt din grilă.
2.  **State Update**: Cuvântul este adăugat în DOM în zona de propoziție (`#sentenceArea`).
3.  **Update UI**: Textul propoziției este actualizat într-un input ascuns sau vizibil (`#sentenceText`).

## 3. Procesul Text-to-Speech (TTS)

1.  **Trigger**: Utilizatorul apasă butonul "Vorbește".
2.  **Client -> Server**:
    - Aplicația colectează textul din propoziție.
    - Trimite un request `POST` către `/api/tts` cu body: `{ "text": "..." }`.
3.  **Server Processing**:
    - `server.ts` rutează cererea către `api/tts.ts`.
    - Handler-ul verifică cheia API (`GEMINI_API_KEY`).
    - Trimite cererea către **Google Gemini API**.
4.  **External Service**: Google Gemini generează audio și returnează datele (PCM/WAV).
5.  **Server -> Client**:
    - Serverul procesează răspunsul (adaugă header WAV dacă e necesar).
    - Returnează fișierul audio (base64 sau binary) către client.
6.  **Playback**:
    - Clientul primește răspunsul.
    - Creează un `Audio` object sau `Blob` URL.
    - Redă sunetul utilizatorului.
