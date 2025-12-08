# Troubleshooting (Depanare)

Dacă întâmpini probleme în rularea sau utilizarea aplicației, verifică soluțiile de mai jos.

## Probleme la Instalare/Rulare

### 1. `bun command not found`

- **Cauză**: Bun nu este instalat sau nu este în PATH.
- **Soluție**: Urmează instrucțiunile de instalare de pe [bun.sh](https://bun.sh/). După instalare, poate fi necesar să repornești terminalul.

### 2. `Port 3000 is already in use`

- **Cauză**: O altă aplicație folosește deja portul 3000.
- **Soluție**:
  - Oprește cealaltă aplicație.
  - Sau rulează serverul pe un alt port: `PORT=3001 bun run dev`.

## Probleme cu Funcționalitatea

### 1. Nu se aude nimic când apăs "Vorbește"

- **Cauză 1**: Cheia API Gemini lipsește sau este invalidă.
  - **Verificare**: Verifică logurile serverului pentru eroarea `[TTS API] GEMINI_API_KEY missing`. Asigură-te că fișierul `.env` conține `GEMINI_API_KEY` corect.
- **Cauză 2**: Browserul a blocat redarea audio automată.
  - **Soluție**: Verifică consola browserului (F12) pentru erori de tip `Audio context blocked`. Interacționează cu pagina (click oriunde) și încearcă din nou.
- **Cauză 3**: Eroare de procesare pe server.
  - **Soluție**: Verifică terminalul serverului pentru mesaje de eroare detaliate, de exemplu `[TTS API] Invalid text length` sau erori de la Gemini (`[TTS API] Error: ...`).

### 2. Eroare "Nu s-a putut încărca vocabularul"

- **Cauză**: Fișierul `vocab.ro.json` lipsește sau este corupt, sau serverul nu îl poate servi.
- **Soluție**: Verifică dacă fișierul există în folderul `public` și dacă este un JSON valid.

### 3. Modificările în cod nu se reflectă în browser

- **Cauză**: Scriptul de build nu rulează în mod "watch" sau browserul a cache-uit versiunea veche.
- **Soluție**:
  - Asigură-te că rulezi `bun run dev`.
  - Dă refresh forțat în browser (Ctrl+F5 sau Cmd+Shift+R).

## Depanare Avansată (Debugging)

Aplicația include un sistem detaliat de logare pentru a identifica rapid problemele.

### Loguri Server (Terminal)

Urmărește terminalul unde rulează `bun run dev` pentru a vedea:

- **`[Server]`**: Cereri HTTP primite și erori 404.
- **`[Vocab API]`**: Statusul cererilor către vocabular.
- **`[TTS API]`**: Detalii despre generarea vocii, inclusiv:
  - Textul primit pentru procesare.
  - Statusul comunicării cu Gemini.
  - Confirmarea conversiei audio.

### Loguri Client (Browser Console)

Deschide Developer Tools (F12) -> Console pentru a vedea:

- **`[Client]`**:
  - Inițializarea aplicației.
  - Acțiuni utilizator (click pe cuvinte, schimbare categorii).
  - Drag & drop events.
  - Statusul redării audio.
