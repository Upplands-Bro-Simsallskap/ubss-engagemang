# UBSS föräldraengagemang

Interaktiv uppdragsportal för föräldrar i Upplands-Bro Simsällskap. Visas på ubss.net (Svenskalag) via ett stycke med mallen **Text & egen HTML**.

## Inbäddning på ubss.net

Lägg till ett stycke → Mall: *Text & egen HTML* → klistra in i fältet *HTML-kod*:

```html
<div id="ubss-engagemang"></div>
<script src="https://cdn.jsdelivr.net/gh/Upplands-Bro-Simsallskap/ubss-engagemang@main/portal.js"></script>
```

## Uppdatera innehåll

Uppdrag, tidsåtgång, frekvens och texter finns överst i `portal.js` (`CATS`, `R` och `F`).
Efter en ändring på `main`: rensa jsDelivr-cachen via
`https://purge.jsdelivr.net/gh/Upplands-Bro-Simsallskap/ubss-engagemang@main/portal.js` (annars upp till 12 h fördröjning).

## Integritet

Portalen samlar inga personuppgifter. Stjärnmarkeringar sparas bara i besökarens webbläsare (localStorage). Anmälan görs i Svenskalag-formuläret *Engagemangsregistrering*.

## Funktionärsskolan

Interaktiv introduktion för nya funktionärer (tidtagare, vändningskontrollant, måldomare, sekretariat) med startordning, simsättsregler, tidtagningsövning och quiz. Bygger på Svensk Simidrotts tävlingsbestämmelser, kapitel 4 Simning (2026-03-22).

```html
<div id="ubss-funktionarsskola"></div>
<script src="https://cdn.jsdelivr.net/gh/Upplands-Bro-Simsallskap/ubss-engagemang@main/funktionarsskola.js"></script>
```

Innehållet (roller, simsätt, quizfrågor) finns överst i `funktionarsskola.js`.

## Ny i UBSS

Guide för nya familjer: köplats, första terminen, regler i simhallen med packlista, simlinjen, tävlingar, föräldraengagemang, avgifter, vanliga frågor och kontakt. Allt innehåll är hämtat från ubss.net och varje avsnitt länkar till källan.

```html
<div id="ubss-ny"></div>
<script src="https://cdn.jsdelivr.net/gh/Upplands-Bro-Simsallskap/ubss-engagemang@main/ny-i-ubss.js"></script>
```
