# Provfrågan

Tio frågor i SO för åk 7–9 – geografi, historia och samhällskunskap – med förklaring
efter varje svar och ett provläge där facit kommer först i slutet.

Statisk app: `public/` serveras av nginx (`Dockerfile`). Inga beroenden, inget byggsteg,
inga tredjepartsanrop förutom kodsnutten `kotten.js` från skolappar.org.

- Frågebanken ligger i `public/app.js` (`FRAGOR`) och kontrolleras av `node verify.mjs`:
  fyra unika alternativ per fråga, exakt ett rätt, förklaring, Lgr22-område som hör till ämnet,
  minst 14 frågor per ämne.
- Ikoner, favicon, og-bild, manifest, robots och sitemap ritas av `python3 kit.py` (PIL).
- `public/kort.png` är en riktig skärmbild från spelvyn, 1200×900.

Källor för fakta: riksdagen.se, fn.se, smhi.se, Nationalencyklopedin. Kunskapskrav:
Skolverket, Lgr22 (centralt innehåll i geografi, historia och samhällskunskap åk 7–9).