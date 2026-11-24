/* Provfrågan – tio frågor i SO för åk 7–9. Statisk app, inga beroenden.
   Fakta är kontrollerade mot riksdagen.se, fn.se, smhi.se och Nationalencyklopedin.
   Kunskapskraven (lgr22) är områdes-id från Skolverkets kursplaner, Lgr22. */
(function () {
  "use strict";

  var AMNEN = {
    geo: { namn: "Geografi", farg: "#2f7d6a", kod: "GE" },
    his: { namn: "Historia", farg: "#a2593b", kod: "HI" },
    sam: { namn: "Samhällskunskap", farg: "#4a5da8", kod: "SH" }
  };

  var FRAGOR = [
    /* ---------------- Geografi ---------------- */
    { id: "geo1", amne: "geo", lgr22: "GE.7-9.1.1",
      fraga: "Vad kallas de krafter inifrån jorden som flyttar kontinenter och bygger berg?",
      ratt: "Endogena processer",
      fel: ["Exogena processer", "Erosion", "Vittring"],
      forklar: "Endogena processer kommer inifrån jorden: plattor rör sig, magma tränger upp och bergkedjor bildas." },
    { id: "geo2", amne: "geo", lgr22: "GE.7-9.1.1",
      fraga: "Vad menas med erosion?",
      ratt: "Att material nöts loss och fraktas bort av vatten, vind eller is",
      fel: ["Att berg smälter av jordens värme", "Att magma stelnar till ny bergart", "Att jordens kärna svalnar"],
      forklar: "Erosion är en exogen process: vatten, vind och is bryter ner och flyttar material. Vittring är steget innan – då sönderdelas berget på plats." },
    { id: "geo3", amne: "geo", lgr22: "GE.7-9.1.1",
      fraga: "Vad händer vid en subduktionszon?",
      ratt: "En oceanplatta pressas ner under en annan platta",
      fel: ["Två plattor glider isär och magma fyller gapet", "En platta står helt stilla i miljoner år", "Två kontinenter smälter samman till en"],
      forklar: "Vid subduktion går den tyngre oceanplattan ner under den lättare. Det ger jordbävningar och vulkaner, som ringen kring Stilla havet." },
    { id: "geo4", amne: "geo", lgr22: "GE.7-9.2.2",
      fraga: "Vilken av dessa är en förnybar naturresurs?",
      ratt: "Vind",
      fel: ["Kol", "Olja", "Naturgas"],
      forklar: "Vind fylls på hela tiden och tar inte slut. Kol, olja och naturgas är fossila och bildades under miljoner år." },
    { id: "geo5", amne: "geo", lgr22: "GE.7-9.1.4",
      fraga: "Vad betyder urbanisering?",
      ratt: "Att allt fler människor flyttar till städer",
      fel: ["Att städer byggs om till jordbruksmark", "Att befolkningen i ett land minskar", "Att människor flyttar mellan länder"],
      forklar: "Urbanisering är andelen som bor i städer som ökar. I Sverige skedde den snabbt under industrialiseringen." },
    { id: "geo6", amne: "geo", lgr22: "GE.7-9.1.4",
      fraga: "Vad visar en befolkningspyramid?",
      ratt: "Hur många som finns i varje ålder, uppdelat på kön",
      fel: ["Hur stort ett lands yta är", "Hur många som bor i varje världsdel", "Hur rikt ett land är jämfört med andra"],
      forklar: "Befolkningspyramiden visar ålders- och könsfördelningen. En bred bas betyder många unga, en smal bas betyder många äldre." },
    { id: "geo7", amne: "geo", lgr22: "GE.7-9.1.2",
      fraga: "Varför är låglänta kustområden i Bangladesh särskilt sårbara?",
      ratt: "De drabbas av cykloner, översvämningar och stigande hav",
      fel: ["De ligger på en hög platå med dålig jord", "De är alltid torra och saknar vatten", "De ligger under en aktiv vulkan"],
      forklar: "Låg höjd över havet, stora floder och täta cykloner gör att vatten snabbt täcker stora områden. Sårbarheten ökar när havet stiger." },
    { id: "geo8", amne: "geo", lgr22: "GE.7-9.3.1",
      fraga: "Vad är en kartprojektion?",
      ratt: "Ett sätt att avbilda jordens runda yta på en platt karta",
      fel: ["Ett mått på hur stor en stad är", "En lista över kartans färger", "Ett program som mäter avstånd i terrängen"],
      forklar: "Alla kartprojektioner förvränger något – yta, form, avstånd eller riktning. Därför ser Grönland olika stort på olika världskartor." },
    { id: "geo9", amne: "geo", lgr22: "GE.7-9.2.1",
      fraga: "Vad kännetecknar ett tropiskt regnskogsklimat?",
      ratt: "Hög temperatur och riklig nederbörd året runt",
      fel: ["Kalla vintrar och torra somrar", "Mycket lite nederbörd men hög värme", "Stora skillnader mellan årstiderna"],
      forklar: "Nära ekvatorn står solen högt hela året och fukten faller som regn nästan varje dag – därför regnskog." },
    { id: "geo10", amne: "geo", lgr22: "GE.7-9.2.1",
      fraga: "Hur fungerar växthuseffekten?",
      ratt: "Gaser i atmosfären håller kvar en del av jordens värme",
      fel: ["Ozonlagret släpper in mer solljus än förr", "Havet värmer luften på vintern", "Vulkaner värmer hela jordklotet"],
      forklar: "Växthuseffekten är naturlig och nödvändig. Problemet är att människan släpper ut mer växthusgaser så att mer värme stannar kvar." },
    { id: "geo11", amne: "geo", lgr22: "GE.7-9.2.2",
      fraga: "Vilket är ett exempel på en intressekonflikt om naturresurser i Sverige?",
      ratt: "Gruvdrift i norr ställs mot renskötsel och naturens värden",
      fel: ["Två kommuner bråkar om ett fotbollslag", "Företag konkurrerar om samma reklamplats", "Skolor tävlar om samma elever"],
      forklar: "En ny gruva kan ge jobb och metaller men tar mark som renarna behöver. Sådana målkonflikter prövas ofta i domstol." },
    { id: "geo12", amne: "geo", lgr22: "GE.7-9.1.1",
      fraga: "Vilket lager inuti jorden är flytande och ger upphov till jordens magnetfält?",
      ratt: "Yttre kärnan",
      fel: ["Jordskorpan", "Inre kärnan", "Manteln"],
      forklar: "Den inre kärnan är fast, men den yttre kärnan är flytande metall. Rörelserna där skapar magnetfältet." },
    { id: "geo13", amne: "geo", lgr22: "GE.7-9.2.1",
      fraga: "Vad menas med att haven försuras?",
      ratt: "Havsvattnet tar upp koldioxid och blir surare",
      fel: ["Havet värms upp och avdunstar snabbare", "Salt halten i havet ökar", "Havsbottnen höjs av sediment"],
      forklar: "Koldioxid löses i vattnet och bildar svaga syror. Det försvårar för djur med kalk skal, som koraller och musslor." },
    { id: "geo14", amne: "geo", lgr22: "GE.7-9.1.5",
      fraga: "I vilken världsdel bor flest människor?",
      ratt: "Asien",
      fel: ["Europa", "Afrika", "Nordamerika"],
      forklar: "Ungefär sex av tio människor bor i Asien. Indien och Kina är de två folkrikaste länderna." },

    /* ---------------- Historia ---------------- */
    { id: "his1", amne: "his", lgr22: "HI.7-9.1.1",
      fraga: "Var uppstod jordbruket först, för ungefär 10 000 år sedan?",
      ratt: "I Främre Orienten, i det som kallas bördiga halvmånen",
      fel: ["I Nordeuropa", "I Australien", "I norra Sibirien"],
      forklar: "I bördiga halvmånen, dagens Irak, Syrien och Turkiet, odlades vete och korn tidigt. Jordbruket gav fasta byar och senare städer." },
    { id: "his2", amne: "his", lgr22: "HI.7-9.1.1",
      fraga: "Vad var utmärkande för Aten under antiken?",
      ratt: "Direktdemokrati där medborgarna röstade i folkförsamlingen",
      fel: ["Ett kejsardöme med en allsmäktig härskare", "Ett system där bara präster fick bestämma", "Ingen hade rätt att delta i politiken"],
      forklar: "I Aten fick fria män delta direkt i besluten. Kvinnor, slavar och utlänningar var uteslutna – demokratin var alltså långt ifrån allas." },
    { id: "his3", amne: "his", lgr22: "HI.7-9.1.4",
      fraga: "Vilken händelse brukar markera början på franska revolutionen 1789?",
      ratt: "Stormningen av fängelset Bastiljen",
      fel: ["Slaget vid Waterloo", "Kröningen av Napoleon till kejsare", "Bygget av Eiffeltornet"],
      forklar: "Den 14 juli 1789 stormades Bastiljen. Symbolen blev folkets revolt mot kungens makt – och Frankrikes nationaldag." },
    { id: "his4", amne: "his", lgr22: "HI.7-9.1.2",
      fraga: "Vad var trekanthandeln?",
      ratt: "Handel där varor byttes mot förslavade människor mellan Europa, Afrika och Amerika",
      fel: ["Handel med kryddor längs Sidenvägen", "Utbyte av teknik mellan Kina och Europa", "Fiske mellan Island och Nordamerika"],
      forklar: "Skepp gick från Europa med varor till Afrika, fortsatte med förslavade människor över Atlanten och återvände med socker, bomull och tobak." },
    { id: "his5", amne: "his", lgr22: "HI.7-9.1.3",
      fraga: "Vad drev på industrialiseringen i Sverige under 1800-talet?",
      ratt: "Ångmaskiner, järnväg och tillgång till järn och kol",
      fel: ["Att jordbruket lades ner helt", "Att alla flyttade ut på landsbygden", "Att Sverige slutade handla med andra länder"],
      forklar: "Järnvägen band ihop råvaror med fabriker och hamnar. Ångmaskinen ersatte muskelkraft, och nya städer växte kring bruken." },
    { id: "his6", amne: "his", lgr22: "HI.7-9.2.2",
      fraga: "Vilket år började första världskriget?",
      ratt: "1914",
      fel: ["1905", "1939", "1945"],
      forklar: "Efter skotten i Sarajevo i juni 1914 drogs Europas stormakter in i krig. Det slutade 1918." },
    { id: "his7", amne: "his", lgr22: "HI.7-9.2.2",
      fraga: "Vad var Förintelsen?",
      ratt: "Nazisternas systematiska mord på sex miljoner judar och andra grupper",
      fel: ["En stor industriell strejk i Tyskland", "En naturkatastrof som drabbade Polen", "En militär offensiv vid fronten i Frankrike"],
      forklar: "Förintelsen var ett statligt organiserat folkmord. Även romer, funktionshindrade och andra grupper mördades." },
    { id: "his8", amne: "his", lgr22: "HI.7-9.3.2",
      fraga: "Vad innebar Berlinmurens fall 1989?",
      ratt: "Delningen av Europa under kalla kriget började rivas",
      fel: ["Att andra världskriget bröt ut", "Att Tyskland delades i två stater", "Att Sovjetunionen bildades"],
      forklar: "Muren hade delat Berlin sedan 1961. När den föll kunde människor röra sig fritt, och 1991 upplöstes Sovjetunionen." },
    { id: "his9", amne: "his", lgr22: "HI.7-9.3.1",
      fraga: "När fick kvinnor i Sverige rösträtt i valet till riksdagen?",
      ratt: "1921, då de röstade för första gången",
      fel: ["1866", "1909", "1951"],
      forklar: "Beslutet fattades 1919 och första valet där kvinnor deltog hölls 1921. Män hade fått allmän rösträtt 1909." },
    { id: "his10", amne: "his", lgr22: "HI.7-9.2.2",
      fraga: "Varför bildades FN 1945?",
      ratt: "För att bevara fred och säkerhet efter andra världskriget",
      fel: ["För att förbjuda all internationell handel", "För att dela Europa i två block", "För att skapa en gemensam europeisk valuta"],
      forklar: "FN:s stadga skrevs under 1945 av 51 länder. Målet var att hindra ett nytt världskrig genom samarbete och folkrätt." },
    { id: "his11", amne: "his", lgr22: "HI.7-9.2.1",
      fraga: "Vad betyder kolonialism?",
      ratt: "Att en stat tar kontroll över ett annat område och dess invånare",
      fel: ["Att länder handlar fritt med varandra", "Att människor flyttar till en ny stad", "Att ett folk väljer sin egen regering"],
      forklar: "Europeiska stater delade upp stora delar av Afrika och Asien under 1800-talet. Kolonialismen formade gränser och ekonomier som finns kvar i dag." },
    { id: "his12", amne: "his", lgr22: "HI.7-9.1.3",
      fraga: "Vad var digerdöden?",
      ratt: "En pestepidemi som dödade en stor del av Europas befolkning på 1300-talet",
      fel: ["En hungersnöd i Norden på 1800-talet", "Ett krig mellan England och Frankrike", "En brand som förstörde London"],
      forklar: "Pesten kom till Europa 1347 och dödade uppskattningsvis en tredjedel av befolkningen. Bristen på arbetskraft ändrade villkoren för bönderna." },
    { id: "his13", amne: "his", lgr22: "HI.7-9.1.4",
      fraga: "Vad kännetecknar en diktatur?",
      ratt: "Makten är samlad hos få och medborgarnas rättigheter är begränsade",
      fel: ["Medborgarna väljer regering i fria val", "Domstolarna bestämmer över regeringen", "Flera partier turas om att styra"],
      forklar: "I en diktatur saknas fria val och oberoende medier. Kritik mot makten kan straffas, och oppositionen är ofta förbjuden." },
    { id: "his14", amne: "his", lgr22: "HI.7-9.1.3",
      fraga: "Vad blev följden av industrialiseringen för många barn?",
      ratt: "De arbetade i fabriker innan arbetslagstiftningen kom",
      fel: ["De fick laglig rätt att arbeta från sex års ålder", "De gick i skola hela dagarna från 1850", "De flyttade till kolonierna för att arbeta"],
      forklar: "Barnarbete var vanligt i tidiga fabriker. Först i slutet av 1800-talet kom lagar som begränsade barns arbetstid och införde skolgång." },

    /* ---------------- Samhällskunskap ---------------- */
    { id: "sam1", amne: "sam", lgr22: "SH.7-9.3.3",
      fraga: "Hur många ledamöter har Sveriges riksdag?",
      ratt: "349",
      fel: ["199", "450", "630"],
      forklar: "Riksdagen har 349 ledamöter. De väljs vart fjärde år i allmänna val." },
    { id: "sam2", amne: "sam", lgr22: "SH.7-9.3.4",
      fraga: "Vad krävs för att ett parti ska få plats i riksdagen?",
      ratt: "Minst 4 procent av rösterna i hela landet",
      fel: ["Minst 4 procent i varje län", "Minst 10 000 personliga röster", "Att partiet funnits i minst tio år"],
      forklar: "Spärren är 4 procent. Ett parti kan också komma in med 12 procent i en valkrets." },
    { id: "sam3", amne: "sam", lgr22: "SH.7-9.3.3",
      fraga: "Vem fattar de övergripande besluten i en svensk kommun?",
      ratt: "Kommunfullmäktige",
      fel: ["Landshövdingen", "Riksdagen", "Länsstyrelsen"],
      forklar: "Kommunfullmäktige väljs av kommunens invånare och beslutar om skola, äldreomsorg, gator och kommunalskatt. Kommunstyrelsen förbereder och genomför." },
    { id: "sam4", amne: "sam", lgr22: "SH.7-9.3.3",
      fraga: "När blev Sverige medlem i EU?",
      ratt: "1995",
      fel: ["1973", "1986", "2004"],
      forklar: "Sverige röstade ja i folkomröstningen 1994 och blev medlem den 1 januari 1995. EU har i dag 27 medlemsländer." },
    { id: "sam5", amne: "sam", lgr22: "SH.7-9.3.3",
      fraga: "Vilken av dessa är en svensk grundlag?",
      ratt: "Tryckfrihetsförordningen",
      fel: ["Socialtjänstlagen", "Skollagen", "Brottsbalken"],
      forklar: "Sverige har fyra grundlagar: regeringsformen, tryckfrihetsförordningen, yttrandefrihetsgrundlagen och successionsordningen." },
    { id: "sam6", amne: "sam", lgr22: "SH.7-9.3.5",
      fraga: "Vad är FN:s huvuduppgift enligt stadgan?",
      ratt: "Att bevara internationell fred och säkerhet",
      fel: ["Att sätta räntan i världens länder", "Att bestämma över medlemsländernas skatter", "Att välja regeringar i medlemsländerna"],
      forklar: "FN ska förebygga och lösa konflikter, skydda mänskliga rättigheter och främja utveckling. Säkerhetsrådet har huvudansvaret för freden." },
    { id: "sam7", amne: "sam", lgr22: "SH.7-9.4.4",
      fraga: "Vad betyder rättssäkerhet?",
      ratt: "Att alla behandlas enligt lagen och är oskyldiga tills motsatsen bevisats",
      fel: ["Att den som har mest pengar vinner i domstol", "Att polisen får döma utan rättegång", "Att lagar bara gäller för svenska medborgare"],
      forklar: "Rättssäkerhet innebär förutsebara lagar, oberoende domstolar och rätt att försvara sig. Ingen ska straffas utan bevis." },
    { id: "sam8", amne: "sam", lgr22: "SH.7-9.4.4",
      fraga: "Vad gör Kriminalvården?",
      ratt: "Verkställer domar och arbetar för att dömda inte ska återfalla i brott",
      fel: ["Utreder brott och griper misstänkta", "Dömer i brottmål", "Skriver lagarna som domstolarna följer"],
      forklar: "Polisen utreder, åklagaren åtalar och domstolen dömer. Kriminalvården verkställer straffet, till exempel i fängelse eller med fotboja." },
    { id: "sam9", amne: "sam", lgr22: "SH.7-9.1.2",
      fraga: "Vem ansvarar för sjukvården i Sverige?",
      ratt: "Regionerna",
      fel: ["Kommunerna", "Riksdagen", "EU-kommissionen"],
      forklar: "Regionerna sköter hälso- och sjukvården och finansierar den genom regionskatt. Kommunerna ansvarar för äldreomsorg och skola." },
    { id: "sam10", amne: "sam", lgr22: "SH.7-9.3.3",
      fraga: "Vad är Sametinget?",
      ratt: "Ett folkvalt organ för samerna i Sverige",
      fel: ["Ett museum i Kiruna", "En myndighet som äger renarna", "En domstol för marktvister i Norrland"],
      forklar: "Sametinget är både en folkvald församling och en statlig myndighet. Det arbetar med samiska frågor och språk." },
    { id: "sam11", amne: "sam", lgr22: "SH.7-9.4.1",
      fraga: "När antogs FN:s deklaration om de mänskliga rättigheterna?",
      ratt: "1948",
      fel: ["1919", "1968", "1989"],
      forklar: "Deklarationen antogs 1948 efter krigets övergrepp. Den slår fast att alla människor har samma värde och rättigheter." },
    { id: "sam12", amne: "sam", lgr22: "SH.7-9.5.2",
      fraga: "Vad menas med nyhetsvärdering?",
      ratt: "Att medier väljer ut vilka händelser som blir nyheter",
      fel: ["Att läsarna röstar om vilka nyheter som är sanna", "Att staten godkänner alla nyheter före publicering", "Att journalister bara skriver om kändisar"],
      forklar: "Närhet, avvikelse, dramatik och förenkling avgör vad som blir nyheter. Urvalet påverkar vår bild av världen – därför behövs källkritik." },
    { id: "sam13", amne: "sam", lgr22: "SH.7-9.4.3",
      fraga: "Vad innebär yttrandefrihet?",
      ratt: "Rätt att uttrycka åsikter utan att staten stoppar det, med vissa lagliga gränser",
      fel: ["Rätt att säga vad som helst utan konsekvenser", "Rätt att bara uttrycka sig anonymt", "Rätt att trycka allt utom åsikter om politiker"],
      forklar: "Yttrandefriheten skyddas i grundlagen, men hat mot grupper, förtal och hot är ändå brott. Gränsen prövas i domstol." },
    { id: "sam14", amne: "sam", lgr22: "SH.7-9.3.3",
      fraga: "Vad är Europaparlamentet?",
      ratt: "EU:s folkvalda församling",
      fel: ["EU:s högsta domstol", "Ett råd med en minister per land", "En bank som ger lån till EU-länder"],
      forklar: "Europaparlamentet väljs direkt av EU:s medborgare var femte år. Det beslutar om EU-lagar tillsammans med ministerrådet." }
  ];

  /* ---------------- Kotten (egen SVG, fem uttryck) ---------------- */
  function kottenByt(platsId, uttryck, klass) {
    var e = document.getElementById(platsId);
    if (e) e.innerHTML = kottenSvg(uttryck, klass);
  }
  var KOTTEN_FARG = "#b07d4b", KOTTEN_MORK = "#8a5f36", KOTTEN_OGON = "#2b2118";
  function kottenSvg(uttryck, klass) {
    var mun, ogen = "", extra = "";
    if (uttryck === "hejar") { mun = '<path d="M22 36 q8 8 16 0" fill="none" stroke="' + KOTTEN_OGON + '" stroke-width="2.4" stroke-linecap="round"/>'; }
    else if (uttryck === "firar") { mun = '<path d="M21 34 q9 12 18 0" fill="#fff"/><path d="M21 34 q9 12 18 0" fill="none" stroke="' + KOTTEN_OGON + '" stroke-width="2.4" stroke-linecap="round"/>'; extra = '<path d="M10 12 l3 6M50 12 l-3 6M30 6 v5" stroke="#e8a33d" stroke-width="2.2" stroke-linecap="round" fill="none"/>'; }
    else if (uttryck === "tanker") { mun = '<path d="M24 37 h11" stroke="' + KOTTEN_OGON + '" stroke-width="2.4" stroke-linecap="round" fill="none"/>'; ogen = '<circle cx="46" cy="24" r="4" fill="none" stroke="' + KOTTEN_MORK + '" stroke-width="1.6" opacity=".5"/>'; }
    else if (uttryck === "funderar") { mun = '<path d="M22 38 q8 -6 16 0" fill="none" stroke="' + KOTTEN_OGON + '" stroke-width="2.4" stroke-linecap="round"/>'; }
    else { mun = '<path d="M22 34 q8 8 16 0" fill="none" stroke="' + KOTTEN_OGON + '" stroke-width="2.4" stroke-linecap="round"/>'; }
    var oga = '<circle cx="23" cy="24" r="5.2" fill="#fff"/><circle cx="37" cy="24" r="5.2" fill="#fff"/>' +
      '<circle cx="24" cy="24.6" r="2.5" fill="' + KOTTEN_OGON + '"/><circle cx="36" cy="24.6" r="2.5" fill="' + KOTTEN_OGON + '"/>';
    return '<svg class="' + (klass || "kotten-svg") + '" viewBox="0 0 60 60" aria-hidden="true">' + extra +
      '<path d="M30 6 q9 4 12 12 q9 12 4 24 q-4 12 -16 14 q-12 -2 -16 -14 q-5 -12 4 -24 q3 -8 12 -12z" fill="' + KOTTEN_FARG + '"/>' +
      '<path d="M19 20 q11 -5 22 0M16 30 q14 -5 28 0M16 40 q14 -4 28 0" stroke="' + KOTTEN_MORK + '" stroke-width="1.7" fill="none" opacity=".85" stroke-linecap="round"/>' +
      oga + ogen + mun + '</svg>';
  }

  /* ---------------- Ljud ---------------- */
  var ac = null, ljudPa = true;
  function ljud(frekvens, längd, typ) {
    if (!ljudPa) return;
    try {
      if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = typ || "sine"; o.frequency.value = frekvens;
      g.gain.value = 0.001;
      o.connect(g); g.connect(ac.destination);
      var t = ac.currentTime;
      g.gain.exponentialRampToValueAtTime(0.12, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, t + längd);
      o.start(t); o.stop(t + längd + 0.02);
    } catch (e) { /* ljud är ett plus, aldrig ett krav */ }
  }
  function spår(namn, värde) { try { if (window.skolappar && window.skolappar.event) window.skolappar.event(namn, värde); } catch (e) { } }

  /* ---------------- Tillstånd ---------------- */
  var PER_RUNDA = 10;
  var S = {
    amne: "geo",        // geo | his | sam | blandat
    lage: "trana",      // trana | prov
    fraga: null,
    val: [],
    idx: 0,
    ratt: 0,
    svar: [],           // per fråga: {fraga, valt, ratt}
    last: false
  };

  function blanda(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function amnesLista(amne) {
    if (amne === "blandat") {
      var alla = FRAGOR.slice();
      var per = {};
      alla.forEach(function (f) { (per[f.amne] = per[f.amne] || []).push(f); });
      var ut = [];
      Object.keys(per).forEach(function (k) { ut = ut.concat(blanda(per[k]).slice(0, 4)); });
      return blanda(ut).slice(0, PER_RUNDA);
    }
    return blanda(FRAGOR.filter(function (f) { return f.amne === amne; })).slice(0, PER_RUNDA);
  }

  /* ---------------- Startskärm ---------------- */
  var amnesKnappar = [];
  function ritaAmnesval() {
    var box = document.getElementById("sk-amnen");
    box.innerHTML = "";
    amnesKnappar = [];
    var val = [
      { kod: "geo", text: "Geografi" },
      { kod: "his", text: "Historia" },
      { kod: "sam", text: "Samhälle" },
      { kod: "blandat", text: "Blandat" }
    ];
    val.forEach(function (v) {
      var b = document.createElement("button");
      b.className = "amne-val";
      b.type = "button";
      b.setAttribute("aria-pressed", String(S.amne === v.kod));
      b.style.setProperty("--amne", v.kod === "blandat" ? "#2f5d9e" : AMNEN[v.kod].farg);
      var antal = v.kod === "blandat" ? FRAGOR.length : FRAGOR.filter(function (f) { return f.amne === v.kod; }).length;
      b.innerHTML = '<span aria-hidden="true">' + amnesIkon(v.kod) + '</span><span>' + v.text + '</span>' +
        '<span class="antal">' + antal + ' frågor</span>';
      b.addEventListener("click", function () {
        S.amne = v.kod;
        amnesKnappar.forEach(function (k) { k.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        ljud(520, 0.06, "triangle");
      });
      box.appendChild(b);
      amnesKnappar.push(b);
    });
    document.getElementById("sk-lage").textContent = S.lage === "prov"
      ? "Provläge: inget facit förrän i slutet."
      : "Träningsläge: du får svaret direkt.";
  }
  function amnesIkon(kod) {
    if (kod === "geo") return '<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#2f7d6a" stroke-width="1.7"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.4 2.6 14.6 0 17M12 3.5c-2.6 2.4-2.6 14.6 0 17"/></svg>';
    if (kod === "his") return '<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#a2593b" stroke-width="1.7"><path d="M12 7v5.5l3.5 2.2"/><circle cx="12" cy="12" r="8.5"/><path d="M9 2.6h6"/></svg>';
    if (kod === "sam") return '<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#4a5da8" stroke-width="1.7"><path d="M3.5 20h17M5.5 20V9.5l6.5-5 6.5 5V20M9.5 20v-5h5v5"/></svg>';
    return '<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#2f5d9e" stroke-width="1.7"><rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M7 9.5h6M7 13h4"/><path d="M15.5 13.5l1.6 1.6 3-3"/></svg>';
  }

  /* ---------------- Spelflöde ---------------- */
  function startaRunda() {
    S.lage = S.lage === "prov" ? "prov" : "trana";
    S.idx = 0; S.ratt = 0; S.svar = [];
    S.val = amnesLista(S.amne);
    document.getElementById("startskarm").hidden = true;
    document.getElementById("startskarm").style.display = "none";
    document.getElementById("spel").hidden = false;
    document.getElementById("overlay").hidden = true;
    document.getElementById("ov-lista").innerHTML = "";
    spår("round_start");
    spår("level", S.lage === "prov" ? 2 : 1);
    visaFraga();
  }

  function visaFraga() {
    var bil = document.getElementById("ov-bild");
    if (bil) bil.innerHTML = "";
    document.getElementById("ov-lista").innerHTML = "";
    var f = S.val[S.idx];
    S.fraga = f;
    document.getElementById("kottenrad").setAttribute("data-q", f.id);
    S.last = S.idx === S.val.length - 1;
    var amneInfo = AMNEN[f.amne];
    document.documentElement.style.setProperty("--amne", amneInfo.farg);
    document.getElementById("hud-amne").textContent = S.amne === "blandat" ? "Blandat prov" : amneInfo.namn;
    document.getElementById("amnesmarke").textContent = amneInfo.namn;
    document.getElementById("rundtext").textContent = "Fråga " + (S.idx + 1) + " av " + S.val.length;
    document.getElementById("stjarnor").textContent = S.ratt > 0 ? "★ " + S.ratt : "";
    document.getElementById("fraga").textContent = f.fraga;
    document.getElementById("nasta").hidden = true;
    document.getElementById("nasta").textContent = S.last ? "Visa resultat" : "Nästa";
    document.getElementById("kottentext").textContent = S.lage === "prov"
      ? "Provläge: välj svar och gå vidare. Facit kommer efter sista frågan."
      : "Läs frågan och tryck på det svar du tror är rätt. Fel svar kostar inget.";
    kottenByt("kotten-plats", "glad", "kotten-svg");

    var box = document.getElementById("svar");
    box.innerHTML = "";
    box.removeAttribute("data-last");
    var alt = blanda([f.ratt].concat(f.fel));
    box.className = "svar" + (alt.some(function (t) { return t.length > 44; }) ? " enkolumn" : "");
    alt.forEach(function (text, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "svar-knapp";
      b.setAttribute("data-ratt", String(text === f.ratt));
      b.innerHTML = '<span class="bokstav" aria-hidden="true">' + "ABCD"[i] + '</span><span>' + text + '</span>';
      b.addEventListener("click", function () { svara(b, text, f); });
      box.appendChild(b);
    });
  }

  function svara(knapp, text, f) {
    var box = document.getElementById("svar");
    if (box.getAttribute("data-last") === "1") return;
    var rätt = text === f.ratt;
    S.svar[S.idx] = { fraga: f, valt: text, ratt: rätt };
    if (S.lage === "prov") {
      Array.prototype.forEach.call(box.children, function (k) {
        k.classList.remove("vald");
        k.setAttribute("aria-pressed", "false");
      });
      knapp.classList.add("vald");
      knapp.setAttribute("aria-pressed", "true");
      S.ratt += rätt ? 1 : 0;
      document.getElementById("stjarnor").textContent = "★ " + S.ratt;
      document.getElementById("kottentext").textContent = "Svar sparat. Tryck Nästa för nästa fråga.";
      kottenByt("kotten-plats", "tanker", "kotten-svg");
      ljud(rätt ? 660 : 400, 0.07, "triangle");
      box.setAttribute("data-last", "1");
      document.getElementById("nasta").hidden = false;
      return;
    }

    // träningsläge: visa rätt svar och förklaring, ge en ny chans om det blev fel
    box.setAttribute("data-last", "1");
    Array.prototype.forEach.call(box.children, function (k) {
      k.disabled = true;
      if (k.getAttribute("data-ratt") === "true") k.classList.add("ratt");
      else if (k === knapp) k.classList.add("fel");
      else k.classList.add("dämpad");
    });
    if (rätt) {
      S.ratt += 1;
      document.getElementById("stjarnor").textContent = "★ " + S.ratt;
      document.getElementById("kottentext").textContent = f.forklar;
      kottenByt("kotten-plats", "hejar", "kotten-svg");
      ljud(660, 0.08, "sine"); setTimeout(function () { ljud(880, 0.1, "sine"); }, 90);
    } else {
      knapp.classList.add("puls");
      document.getElementById("kottentext").textContent = "Inte riktigt. " + f.forklar;
      kottenByt("kotten-plats", "funderar", "kotten-svg");
      ljud(300, 0.12, "triangle");
    }
    document.getElementById("nasta").hidden = false;
  }

  function nasta() {
    document.getElementById("svar").removeAttribute("data-last");
    if (S.idx < S.val.length - 1) {
      S.idx += 1;
      visaFraga();
      return;
    }
    avsluta();
  }

  function avsluta() {
    var n = S.val.length;
    var procent = Math.round(100 * S.ratt / n);
    spår("round_done", procent);
    var rubrik = S.ratt === n ? "Alla rätt!" : (S.ratt >= Math.ceil(n * 0.7) ? "Bra jobbat" : "Fortsätt öva");
    var text = S.ratt + " av " + n + " rätt (" + procent + " %).";
    var lista = document.getElementById("ov-lista");
    lista.innerHTML = "";
    S.svar.forEach(function (s, i) {
      if (!s) return;
      var rad = document.createElement("div");
      rad.className = "ov-rad " + (s.ratt ? "r" : "f");
      rad.innerHTML = "<b>" + (i + 1) + "</b><span>" + s.fraga.fraga +
        (s.ratt ? "" : '<span class="forkl">Ditt svar: ' + s.valt + ". Rätt: " + s.fraga.ratt + "</span>") +
        '<span class="forkl">' + s.fraga.forklar + "</span></span>";
      lista.appendChild(rad);
    });
    var ov = document.getElementById("overlay");
    document.getElementById("ov-bild").innerHTML = kottenSvg(S.ratt >= Math.ceil(n * 0.7) ? "firar" : "hejar", "ov-kotten");
    document.getElementById("ov-titel").textContent = rubrik;
    document.getElementById("ov-text").textContent = text + (S.lage === "prov" ? "\nProvläge: rätta dig själv mot listan." : "");
    document.getElementById("ov-nasta").textContent = "En runda till";
    document.getElementById("ov-om").hidden = false;
    document.getElementById("ov-om").textContent = "Byt ämne";
    ov.hidden = false;
  }

  function tillStart() {
    document.getElementById("overlay").hidden = true;
    document.getElementById("spel").hidden = true;
    var st = document.getElementById("startskarm");
    st.hidden = false;
    st.style.display = "";
  }

  function hjalp() {
    var ov = document.getElementById("overlay");
    document.getElementById("ov-bild").innerHTML = kottenSvg("tanker", "ov-kotten");
    document.getElementById("ov-titel").textContent = "Så fungerar det";
    document.getElementById("ov-text").textContent =
      "Tio frågor per runda. Tryck på ett svar – i träningsläget får du veta varför direkt.\n\n" +
      "I provläget sparar appen dina svar och visar facit först efter sista frågan. Det är samma sak som på ett riktigt prov.";
    document.getElementById("ov-lista").innerHTML = "";
    document.getElementById("ov-nasta").textContent = "Fortsätt";
    document.getElementById("ov-om").hidden = true;
    ov.hidden = false;
    spår("hint");
  }

  function ljudKnapp() {
    ljudPa = !ljudPa;
    document.getElementById("ljudikon").innerHTML = ljudPa
      ? '<path d="M4 9.5h3.5L12 5.5v13L7.5 14.5H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.6 7.6 0 0 1 0 11"/>'
      : '<path d="M4 9.5h3.5L12 5.5v13L7.5 14.5H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>';
    document.getElementById("ljud").setAttribute("aria-label", ljudPa ? "Stäng av ljud" : "Sätt på ljud");
    if (!ljudPa) { spår("sound_off"); try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) { } }
  }

  /* ---------------- Start ---------------- */
  function init() {
    ritaAmnesval();
    document.getElementById("spela").addEventListener("click", function () {
      // läget väljs med en enkel växling: träningsläge första gången, provläge erbjuds efter en runda
      startaRunda();
    });
    document.getElementById("nasta").addEventListener("click", nasta);
    document.getElementById("hjalp").addEventListener("click", hjalp);
    document.getElementById("ljud").addEventListener("click", ljudKnapp);
    document.getElementById("ljudikon").innerHTML =
      '<path d="M4 9.5h3.5L12 5.5v13L7.5 14.5H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.6 7.6 0 0 1 0 11"/>';
    document.getElementById("ov-nasta").addEventListener("click", function () {
      if (document.getElementById("overlay").hidden) return;
      if (document.getElementById("ov-titel").textContent === "Så fungerar det") {
        document.getElementById("overlay").hidden = true;
        return;
      }
      startaRunda();
    });
    document.getElementById("ov-om").addEventListener("click", tillStart);
    // provläge via dubbeltryck på "Börja"? Nej – en tydlig växling i startrutan.
    var lageKnapp = document.createElement("button");
    lageKnapp.type = "button";
    lageKnapp.className = "knapp lage-knapp";
    lageKnapp.textContent = "Prova provläget";
    lageKnapp.setAttribute("aria-pressed", "false");
    lageKnapp.addEventListener("click", function () {
      S.lage = S.lage === "prov" ? "trana" : "prov";
      lageKnapp.setAttribute("aria-pressed", String(S.lage === "prov"));
      lageKnapp.textContent = S.lage === "prov" ? "Tillbaka till träningsläge" : "Prova provläget";
      ritaAmnesval();
    });
    document.querySelector(".sk-lage").insertAdjacentElement("afterend", lageKnapp);

    kottenByt("kotten-hud-plats", "glad", "kotten-svg");

    // Exponera tillståndet för testning
    window.__game = {
      S: S, FRAGOR: FRAGOR, AMNEN: AMNEN,
      startaRunda: startaRunda, visaFraga: visaFraga, svara: svara, nasta: nasta,
      valjAmne: function (a) { S.amne = a; ritaAmnesval(); },
      valjLage: function (l) { S.lage = l; ritaAmnesval(); }
    };
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();