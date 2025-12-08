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
  - **Verificare**: Asigură-te că ai fișierul `.env` cu `GEMINI_API_KEY` corect.
- **Cauză 2**: Browserul a blocat redarea audio automată.
  - **Soluție**: Verifică consola browserului (F12) pentru erori. Unele browsere necesită o interacțiune explicită înainte de a permite redarea audio (deși butonul "Vorbește" este o interacțiune explicită, uneori pot apărea probleme).
- **Cauză 3**: Volumul dispozitivului este oprit.

### 2. Eroare "Nu s-a putut încărca vocabularul"

- **Cauză**: Fișierul `vocab.ro.json` lipsește sau este corupt, sau serverul nu îl poate servi.
- **Soluție**: Verifică dacă fișierul există în folderul `public` și dacă este un JSON valid.

### 3. Modificările în cod nu se reflectă în browser

- **Cauză**: Scriptul de build nu rulează în mod "watch" sau browserul a cache-uit versiunea veche.
- **Soluție**:
  - Asigură-te că rulezi `bun run dev`.
  - Dă refresh forțat în browser (Ctrl+F5 sau Cmd+Shift+R).
