# Provfrågan

Tio frågor i geografi, historia eller samhällskunskap för åk 7–9 – med förklaring efter varje svar och ett provläge där facit kommer först i slutet.

![Provfrågan](public/kort.png)

**Spela:** https://provfragan.skolappar.org · **På Skolappar:** [skolappar.org/app/provfragan](https://www.skolappar.org/app/provfragan) · öppen källkod (MIT)

## Om appen

Provfrågan är ett övningsspel i SO för åk 7–9. Varje runda är tio frågor ur geografi, historia eller samhällskunskap, med fyra svarsalternativ och ett tryck per fråga. I träningsläget markeras rätt svar direkt och Kotten förklarar saken i en rad: varför erosion inte är samma sak som vittring, vad trekanthandeln var, hur många ledamöter riksdagen har och varför. Fel svar kostar ingenting.

Provläget är samma frågor men utan facit: eleven svarar på alla tio, och först efter sista frågan visas hela listan med rätt svar och förklaringar – samma sak som på ett riktigt prov. Resultatet (”8 av 10 rätt”) går att visa hemma.

42 frågor i banken, 14 per ämne. Frågorna är byggda kring det centrala innehållet i Lgr22 för geografi, historia och samhällskunskap åk 7–9 och kontrolleras av ett eget skript: varje fråga har exakt ett rätt svar, en förklaring och ett kunskapsområde som hör till ämnet. Faktauppgifterna är kontrollerade mot riksdagen.se, fn.se, smhi.se och Nationalencyklopedin.

Appen tränar att minnas och förklara begrepp som återkommer på prov i SO, bland annat ”Jordens endogena och exogena processer, samt hur dessa formar och förändrar landskapet.” (GE.7-9.1.1), ”De båda världskrigen, deras orsaker och konsekvenser.” (HI.7-9.2.2) och ”Sveriges politiska system med Europeiska unionen, riksdag, regering, Sametinget, regioner och kommuner. Sveriges grundlagar.” (SH.7-9.3.3).

Gratis, ingen inloggning, inga annonser, inga länkar ut, inga barnuppgifter. Fungerar utan ljud och har ett synligt ljudreglage.

## Läroplanen

Provfrågan följer Lgr22 och tränar det här centrala innehållet:

- **Geografi, åk 7–9 – Geografiska förhållanden, mönster och processer:** Jordens endogena och exogena processer, samt hur dessa formar och förändrar landskapet. (GE.7-9.1.1)
- **Historia, åk 7–9 – Imperialism och världskrig, cirka 1850–1950:** De båda världskrigen, deras orsaker och konsekvenser. Förtryck, folkfördrivningar och folkmord. Förintelsen och Gulag. Människors motstånd mot förtryck. (HI.7-9.2.2)
- **Samhällskunskap, åk 7–9 – Beslutsfattande och politiska idéer:** Sveriges politiska system med Europeiska unionen, riksdag, regering, Sametinget, regioner och kommuner. Sveriges grundlagar. (SH.7-9.3.3)

## Om Skolappar

Provfrågan är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Provfrågan körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

Det finns också en `Dockerfile` för att köra appen i en container.

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).
