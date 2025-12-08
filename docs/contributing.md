# Ghid de Contribuție

Ne bucurăm că vrei să contribui la proiectul **AAC Română**! Orice ajutor este binevenit, fie că este vorba de raportarea bug-urilor, îmbunătățirea documentației sau adăugarea de noi funcționalități.

## Cum poți contribui

1.  **Fork la Repository**: Creează o copie a proiectului în contul tău GitHub.
2.  **Clonează local**: Descarcă proiectul pe mașina ta.
3.  **Creează un Branch**: Lucrează întotdeauna pe un branch separat pentru fiecare funcționalitate sau fix.
    ```bash
    git checkout -b nume-feature-nou
    ```
4.  **Fă modificările**: Scrie codul, asigurându-te că respecți stilul existent.
5.  **Testează**: Verifică dacă totul funcționează corect rulând `bun run dev`.
6.  **Commit și Push**:
    ```bash
    git add .
    git commit -m "Descriere clară a modificărilor"
    git push origin nume-feature-nou
    ```
7.  **Pull Request (PR)**: Deschide un PR pe repository-ul principal și descrie ce ai modificat.

## Reguli de Coding

- **TypeScript**: Folosim TypeScript pentru siguranță. Evită `any` pe cât posibil.
- **Formatare**: Încearcă să păstrezi stilul de indentare și formatare existent.
- **Comentarii**: Adaugă comentarii acolo unde logica este complexă.

## Raportarea Problemelor

Dacă găsești un bug, te rugăm să deschizi un "Issue" în GitHub, oferind cât mai multe detalii:

- Pașii pentru a reproduce problema.
- Comportamentul așteptat vs. cel real.
- Screenshot-uri (dacă e cazul).
