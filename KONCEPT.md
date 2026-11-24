# Provfrågan – koncept

**Ett mål:** eleven ska kunna svara på de begrepp och fakta som faktiskt förhörs i SO åk 7–9 –
geografi, historia och samhällskunskap – och få veta *varför* svaret är rätt.

**Målgrupp:** åk 7–9 (13–15 år). Läses av eleven själv; ingen vuxen behövs.

**Kärnmekanik (touch först):** en fråga i taget, fyra svarsalternativ, ett tryck. I
träningsläget markeras rätt svar direkt och Kotten förklarar saken i en rad; fel svar kostar
ingenting och rätt svar pulsar. I provläget sparas svaren utan facit och hela listan rättas först
efter sista frågan – samma sak som på ett riktigt prov.

**Session:** tio frågor, ungefär 3–5 minuter. "En runda till" och "Byt ämne" direkt i resultatrutan.

**Belöning barnet kan berätta om:** "8 av 10 rätt i samhällskunskap" – och listan över vilka
frågor som blev fel, med förklaringen kvar.

**Vad eleven lär:** återkalla begrepp (endogena processer, urbanisering, trekanthandeln,
riksdagens 349 ledamöter), skilja på närliggande begrepp (erosion/vittring, demokrati/diktatur)
och koppla varje fråga till ett kunskapsområde i kursplanen.

**Lgr22 (1–3 punkter):**
- GE.7-9.1.1 "Jordens endogena och exogena processer, samt hur dessa formar och förändrar landskapet."
- HI.7-9.2.2 "De båda världskrigen, deras orsaker och konsekvenser. … Förintelsen och Gulag."
- SH.7-9.3.3 "Sveriges politiska system med Europeiska unionen, riksdag, regering, Sametinget, regioner och kommuner. Sveriges grundlagar."

**Varför iPad:** fyra stora tryckytor (≥56 px), ingen scroll, ingen text att läsa utanför frågan,
inget ljud som krävs, inget som går att förlora.

## Testplan (mätbara krav)

1. Spelbart med bara fingrar: en hel runda ska gå att spela med `Input.dispatchTouchEvent`, utan
   mus eller tangentbord.
2. Allt ryms: `scrollHeight - innerHeight == 0` och `scrollWidth - innerWidth == 0` i 1024×768,
   768×1024, 390×844 och 1440×900, både på startskärmen och i spelvyn.
3. Svensk text i elevens nivå, å/ä/ö, "du" och inte "ni"; siffervärden skrivs som siffror.
4. Återkoppling + nytt försök: träningsläget visar rätt svar och en förklaring; fel svar låser
   inget och kostar ingen poäng att försöka igen nästa gång.
5. Ingen inloggning, ingen reklam, inga länkar ut, ingen analys utöver kodsnutten, inga
   barnuppgifter.
6. Korrekt fakta: varje fråga har ett rätt svar, tre felaktiga, en förklaring och ett
   Lgr22-område som hör till ämnet – kontrolleras av `node verify.mjs`.
7. Provläget får inte avslöja något: efter ett tryck ska ingen grön/rod markering synas förrän
   resultatlistan visas.

## Granskning före bygge (go/no-go)

Ingen separat agent kunde anropas i den här körningen, så granskningen gjordes mot de tre
kriterierna direkt, med källstöd:

- **Spelar ett barn frivilligt i fem minuter?** Ja, med två villkor som är byggda: rundan är tio
  frågor (inte trettio) och provläget ger en andra, svårare omgång efter att träningsläget gått
  bra. Risken är att frågebanken tar slut efter fyra rundor per ämne – därför 14 frågor per ämne
  och blandat läge med 42.
- **Träffar det ett verkligt kunskapskrav?** Ja. Områdena är hämtade ur Skolverkets kursplaner
  via katalogens `get_curriculum` (GE/HI/SH 7–9), inte påhittade.
- **Teknisk risk?** Låg: statisk HTML/CSS/JS utan beroenden, ingen canvas, ingen timer, inget tal.
  Den enda risken var provlägets tillstånd, som nu är testat med touch i webbläsare.