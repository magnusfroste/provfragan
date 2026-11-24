/* Kontrollerar frågebanken i public/app.js:
   1) varje fråga har fyra unika svarsalternativ, varav exakt ett rätt
   2) rätt svar finns inte bland de felaktiga
   3) varje fråga har en förklaring och ett Lgr22-område som hör till ämnet
   4) minst 14 frågor per ämne, så en runda på tio aldrig tar slut
   Kör: node verify.mjs */
import fs from "node:fs";

const src = fs.readFileSync(new URL("./public/app.js", import.meta.url), "utf8");
const start = src.indexOf("var FRAGOR = [");
const slut = src.indexOf("\n  ];", start);
if (start < 0 || slut < 0) { console.error("hittar inte FRAGOR"); process.exit(1); }
const data = eval(src.slice(start + "var FRAGOR = ".length, slut + 4));

const PREFIX = { geo: "GE.7-9.", his: "HI.7-9.", sam: "SH.7-9." };
let fel = 0;
const idar = new Set();
const per = {};

for (const f of data) {
  const plats = f.id || "(utan id)";
  if (!f.id) { console.log("FEL fråga utan id"); fel++; }
  if (idar.has(f.id)) { console.log(`FEL dubbelt id ${f.id}`); fel++; }
  idar.add(f.id);
  per[f.amne] = (per[f.amne] || 0) + 1;

  if (!PREFIX[f.amne]) { console.log(`FEL ${plats}: okänt ämne ${f.amne}`); fel++; }
  else if (!String(f.lgr22 || "").startsWith(PREFIX[f.amne])) {
    console.log(`FEL ${plats}: lgr22 ${f.lgr22} hör inte till ${f.amne}`); fel++;
  }
  if (!f.fraga || f.fraga.length < 12) { console.log(`FEL ${plats}: frågetexten är för kort`); fel++; }
  if (!f.forklar || f.forklar.length < 25) { console.log(`FEL ${plats}: förklaringen saknas eller är för kort`); fel++; }
  if (!Array.isArray(f.fel) || f.fel.length !== 3) { console.log(`FEL ${plats}: ska ha exakt tre felaktiga alternativ`); fel++; }
  if (!f.ratt) { console.log(`FEL ${plats}: rätt svar saknas`); fel++; }

  const alla = [f.ratt, ...(f.fel || [])];
  if (new Set(alla).size !== alla.length) { console.log(`FEL ${plats}: dubbelt svarsalternativ`); fel++; }
  if ((f.fel || []).includes(f.ratt)) { console.log(`FEL ${plats}: rätt svar finns också bland de felaktiga`); fel++; }
  alla.forEach(a => { if (typeof a !== "string" || a.length < 2) { console.log(`FEL ${plats}: tomt alternativ`); fel++; } });
  if (alla.some(a => a.length > 90)) { console.log(`VARNING ${plats}: ett alternativ är över 90 tecken`); }
}

for (const amne of Object.keys(PREFIX)) {
  if ((per[amne] || 0) < 14) { console.log(`FEL ${amne}: bara ${per[amne] || 0} frågor, minst 14 krävs`); fel++; }
}

console.log(`${data.length} frågor: ` + Object.keys(per).map(k => `${k} ${per[k]}`).join(", "));
console.log(fel === 0 ? "0 fel" : `${fel} fel`);
process.exit(fel === 0 ? 0 : 1);