# Noțiuni de Bază în Dezvoltarea Web

Dacă ești la început de drum, acest ghid îți va explica conceptele fundamentale folosite în acest proiect.

## 1. HTML (HyperText Markup Language)

HTML este scheletul oricărei pagini web. Definește structura și conținutul.

- **Tag-uri**: Elementele sunt definite între paranteze unghiulare (ex: `<button>`, `<div>`).
- **Atribute**: Oferă informații suplimentare (ex: `class="btn"`, `id="app"`).
- **DOM (Document Object Model)**: Reprezentarea arborescentă a HTML-ului pe care browserul o construiește și pe care JavaScript o poate manipula.

## 2. CSS (Cascading Style Sheets)

CSS se ocupă de aspectul vizual.

- **Selectori**: Aleg elementele pe care să le stilizeze (ex: `.btn` selectează toate elementele cu clasa "btn").
- **Proprietăți**: Definesc stilul (ex: `color: red;`, `font-size: 16px;`).
- **Responsive Design**: Tehnici (precum Media Queries) pentru a face site-ul să arate bine pe orice ecran (mobil, tabletă, desktop).

## 3. JavaScript / TypeScript

JavaScript este "creierul" paginii, permițând interactivitate. TypeScript este o versiune îmbunătățită a JavaScript care adaugă tipuri statice.

- **Variabile**: Stochează date (ex: `const nume = "Ana";`).
- **Funcții**: Blocuri de cod reutilizabile.
- **Evenimente**: Acțiuni la care codul reacționează (ex: `click`, `dragstart`).
- **Async/Await**: Modul modern de a gestiona operații care durează (cum ar fi cererile către server), fără a bloca interfața.

## 4. Modelul Client-Server

- **Clientul (Browserul)**: Cere informații (pagini, date).
- **Serverul**: Primește cererea, procesează datele și trimite răspunsul înapoi.
- În acest proiect, când apeși "Vorbește", clientul trimite textul la server, serverul îl trimite la Google, primește audio-ul și îl trimite înapoi la client.
