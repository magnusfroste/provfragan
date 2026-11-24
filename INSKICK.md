# Inskick – Provfrågan

- **Titel:** Provfrågan
- **Kort beskrivning (≤34 tecken):** Tio SO-frågor för åk 7–9
- **URL:** https://provfragan.shipholm.dev
- **Ämne:** Samhälle
- **Årskurs:** 7–9
- **Typ:** Öva
- **Enhet:** Alla enheter
- **Lgr22 (curriculum_ids):** GE.7-9.1.1, HI.7-9.2.2, SH.7-9.3.3
- **Kortbild:** `public/kort.png` (1200×900, 4:3, spelmoment utan pålägg) →
  https://provfragan.shipholm.dev/kort.png

## long_description
Provfrågan är ett övningsspel i SO för åk 7–9. Varje runda är tio frågor ur geografi,
historia eller samhällskunskap, med fyra svarsalternativ och ett tryck per fråga. I
träningsläget markeras rätt svar direkt och Kotten förklarar saken i en rad: varför
erosion inte är samma sak som vittring, vad trekanthandeln var, hur många ledamöter
riksdagen har och varför. Fel svar kostar ingenting.

Provläget är samma frågor men utan facit: eleven svarar på alla tio, och först efter
sista frågan visas hela listan med rätt svar och förklaringar – samma sak som på ett
riktigt prov. Resultatet ("8 av 10 rätt") går att visa hemma.

42 frågor i banken, 14 per ämne, i tre nivåer av svårighet: begrepp, orsak och sammanhang.
Frågorna är byggda kring det centrala innehållet i Lgr22 för geografi, historia och
samhällskunskap åk 7–9 och kontrolleras av ett eget skript: varje fråga har exakt ett
rätt svar, en förklaring och ett kunskapsområde som hör till ämnet. Faktauppgifterna är
kontrollerade mot riksdagen.se, fn.se, smhi.se och Nationalencyklopedin.

Appen tränar att minnas och förklara begrepp som återkommer på prov i SO, bland annat
”Jordens endogena och exogena processer, samt hur dessa formar och förändrar landskapet.”
(GE.7-9.1.1), ”De båda världskrigen, deras orsaker och konsekvenser.” (HI.7-9.2.2) och
”Sveriges politiska system med Europeiska unionen, riksdag, regering, Sametinget,
regioner och kommuner. Sveriges grundlagar.” (SH.7-9.3.3). Citaten är ordagranna ur
Skolverkets kursplaner (Lgr22).

Gratis, ingen inloggning, inga annonser, inga länkar ut, inga barnuppgifter. Fungerar
utan ljud och har ett synligt ljudreglage.

## Kontroll
- `node verify.mjs` – 42 frågor (geo 14, his 14, sam 14), 0 fel.
- Spelat igenom träningsläge (10/10, touch) och provläge (5/10 med blandade svar, touch):
  resultatruta, rättningslista med "Ditt svar / Rätt", "En runda till" och "Byt ämne".
- Ryms utan scroll i 1024×768, 768×1024, 390×844 och 1440×900 (0 px båda axlarna,
  inga klippta kontroller).