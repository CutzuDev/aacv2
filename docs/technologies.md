# Tehnologii Utilizate

Acest proiect utilizează un stack modern și performant, centrat în jurul ecosistemului Bun.

## Core

- **[Bun](https://bun.sh/)**: Un runtime JavaScript all-in-one, care servește ca:

  - **Runtime**: Execută codul server-side (înlocuitor pentru Node.js).
  - **Package Manager**: Instalează dependențele mult mai rapid decât npm.
  - **Bundler**: Compilează și împachetează codul TypeScript pentru browser.
  - **Test Runner**: (Opțional, suportat nativ).

- **[TypeScript](https://www.typescriptlang.org/)**: Limbajul principal de programare, oferind siguranță a tipurilor și o experiență de dezvoltare superioară.

## Frontend

- **HTML5 & CSS3**: Interfața este construită folosind HTML semantic și CSS modern (Vanilla), fără framework-uri grele de UI.
- **Vanilla JavaScript (TypeScript)**: Logica de pe client este scrisă în TypeScript și compilată în JavaScript standard, asigurând performanță maximă și dependențe minime.

## Backend & API

- **Bun.serve()**: Serverul HTTP nativ din Bun, folosit pentru a servi fișierele statice și a gestiona request-urile API.
- **[Google GenAI SDK](https://www.npmjs.com/package/@google/genai)**: Folosit pentru integrarea cu modelul **Gemini 2.5 Flash** pentru generarea sintezei vocale (Text-to-Speech) în limba română.

## Utilitare

- **Esbuild**: Folosit intern de Bun pentru transpiler și bundler, dar și configurat explicit în scripturile din `package.json` pentru build-ul de frontend.
