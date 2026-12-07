/* UBSS föräldraengagemang – inbäddad version för ubss.net (Svenskalag, "Text & egen HTML").
   Klistra in i ett stycke:
     <div id="ubss-engagemang"></div>
     <script src="https://cdn.jsdelivr.net/gh/<org>/ubss-engagemang@main/portal.js"></script>
   Samlar inga personuppgifter. Stjärnmarkeringar sparas bara i besökarens webbläsare. */
(function(){
var root=document.getElementById('ubss-engagemang');
if(!root||root.dataset.ready)return;root.dataset.ready='1';

const VERSION='0.1';
const CATS=[['tavling','Tävling'],['evenemang','Evenemang & café'],['traning','Träning'],['samordning','Samordning'],['styrelse','Styrelse']];
const R=[
 {id:'tavlingsfunktionar',t:'Tävlingsfunktionär',c:'tavling',n:20,need:'20 personer',per:'per tävling',time:'Ett pass på 3–5 timmar, 2–4 tävlingar per år',pre:'Inga – funktionärsutbildning ges av klubben',load:'Låg',s:'Var med på bassängkanten och få tävlingen att flyta – tidtagning, vändningskontrollant eller startområde.',
  d:'Utan funktionärer inga simtävlingar. Du tar ett pass vid en av klubbens hemmatävlingar och får en tydlig roll, exempelvis tidtagare, vändningskontrollant eller ansvarig för startfållan. Hela rollen går att lära sig i klubbens funktionärsskola innan första passet.',
  x:['Tidtagning vid en bana','Kontrollera vändningar','Hjälpa simmare till rätt heat','Delta i kort genomgång före start']},
 {id:'swimrun',t:'Swimrun',c:'tavling',n:20,nMax:30,need:'20–30 personer',per:'per arrangemang',time:'En halv till hel dag, en gång per år',pre:'Inga',load:'Medel',s:'Hjälp till vid klubbens swimrun – vätskekontroller, banvakter, målgång och utdelning.',
  d:'Swimrun är ett av klubbens större arrangemang och en viktig inkomstkälla. Funktionärer behövs längs banan, vid växlingar och vid målgång. Uppdraget passar dig som gillar att vara ute och vill göra en stor insats under en dag.',
  x:['Banvakt eller vägvisare','Vätskestation','Målgång och tidtagning','Medaljutdelning och servering']},
 {id:'riggning',t:'Riggning',c:'tavling',n:10,need:'Minst 10 personer',per:'per tävling',time:'1–2 timmar före och efter tävling',pre:'Inga – du visas på plats',load:'Låg',s:'Bygg upp och plocka ner – banlinor, tidtagningsutrustning, bord och skyltar.',
  d:'Före och efter varje tävling ska hallen riggas: banlinor, startblock, tidtagning, sekretariat och publikytor. Ett kort och konkret uppdrag där många händer gör jobbet snabbt.',
  x:['Byta och spänna banlinor','Bära och ställa upp utrustning','Skyltning','Nedmontering och packning']},
 {id:'tavlingskommitte',t:'Tävlingskommitté',c:'tavling',n:6,need:'6 personer',per:'löpande',time:'Ett möte i månaden plus arbete inför tävlingar',pre:'Bra med vana av tävlingar eller projektledning',load:'Hög',s:'Planera och genomför klubbens tävlingar – från tävlingsinbjudan till resultatlista.',
  d:'Tävlingskommittén äger klubbens egna tävlingar. Ni planerar datum, skickar inbjudningar, bemannar funktionärer, ser till att teknik och sekretariat fungerar och följer upp efteråt. Uppgifterna fördelas inom gruppen.',
  x:['Tävlingsinbjudan och anmälningar','Bemanningsplan för funktionärer','Kontakt med hall och förbund','Uppföljning och ekonomi per tävling']},
 {id:'funktionarsansvarig',t:'Funktionärsansvarig',c:'tavling',n:1,need:'1 person',per:'löpande',time:'2–4 timmar i månaden, mer inför tävlingar',pre:'Struktur och god kommunikation',load:'Medel',s:'Samordna klubbens funktionärer – rekrytera, schemalägg och tacka.',
  d:'Du håller ihop funktionärsarbetet: ser till att alla pass blir bemannade, skickar påminnelser och tar emot intresse från föräldrar. Rollen blir central när portalen kopplas mot Svenskalag.',
  x:['Bemanningsscheman per tävling','Påminnelser och utskick','Introduktion av nya funktionärer','Kontakt med tävlingskommittén']},
 {id:'catering',t:'Catering',c:'evenemang',n:2,need:'2 personer',per:'per tävling',time:'Ett pass på 3–4 timmar',pre:'Inga',load:'Låg',s:'Fixa mat och fika till funktionärer och domare under tävlingsdagar.',
  d:'Funktionärer och domare arbetar långa pass och behöver mat. Du förbereder och serverar enklare lunch och fika enligt en färdig plan och inköpslista.',
  x:['Förbereda och servera lunch','Hålla fikat påfyllt','Plocka undan och diska']},
 {id:'cafe',t:'Café',c:'evenemang',n:2,need:'2 personer',per:'per tillfälle',time:'Ett pass på 2–3 timmar',pre:'Inga',load:'Låg',s:'Stå i klubbens café vid tävlingar och evenemang – en enkel och social insats.',
  d:'Kaféet ger klubben viktiga intäkter. Du säljer fika och dricka till publik och simmare, tar betalt med Swish eller kort och håller ordning i kiosken.',
  x:['Försäljning och kassa','Påfyllning av varor','Städning efter passet']},
 {id:'terminsavslutning',t:'Terminsavslutning',c:'evenemang',n:2,need:'2 personer',per:'per termin',time:'Några timmar planering plus själva dagen',pre:'Inga',load:'Låg',s:'Var med och ordna terminens avslutning – lekar, fika och medaljer.',
  d:'Varje termin avslutas med en gemensam aktivitet för simmarna. Tillsammans med tränarna planerar du upplägget, ordnar fika och hjälper till på plats.',
  x:['Planera upplägg med tränarna','Inköp och fika','Hjälpa till under avslutningen']},
 {id:'tranare',t:'Tränare',c:'traning',n:15,need:'15 personer',per:'per termin',time:'1–3 pass i veckan à 1 timme',pre:'Simvana; klubben bekostar tränarutbildning. Utdrag ur belastningsregistret krävs.',load:'Hög',s:'Led en egen träningsgrupp och utveckla barnens simning.',
  d:'Som tränare ansvarar du för en grupp under terminen: planerar passen, leder träningen och har kontakt med föräldrar. Du får utbildning via Svensk Simidrott och stöd av erfarna tränare i klubben.',
  x:['Planera och leda träningspass','Följa simmarnas utveckling','Föräldrakontakt i gruppen','Delta i tränarträffar']},
 {id:'hjalptranare',t:'Hjälptränare',c:'traning',n:30,need:'30 personer',per:'per termin',time:'1 pass i veckan à 1 timme',pre:'Gärna simvana. Utdrag ur belastningsregistret krävs.',load:'Medel',s:'Stötta tränaren i vattnet eller på kanten – ett bra första steg mot att bli tränare.',
  d:'Hjälptränare är klubbens största behov. Du assisterar en tränare med en grupp, ofta de yngsta, och hjälper till med övningar, trygghet och ordning. Introduktion ges och du kan gå vidare till tränarutbildning.',
  x:['Assistera vid övningar','Stötta enskilda barn','Hjälpa till med material','Ersätta tränaren vid behov']},
 {id:'simlekisansvarig',t:'Simlekisansvarig',c:'traning',n:1,need:'1 person',per:'löpande',time:'2–3 timmar i veckan under terminen',pre:'Erfarenhet av barn och simundervisning är meriterande',load:'Medel',s:'Håll ihop simlekis – klubbens första steg för de minsta.',
  d:'Du samordnar simlekisgrupperna: gruppindelning, tränarbemanning och kontakt med nya familjer. Här möter barnen klubben för första gången.',
  x:['Gruppindelning och väntelista','Bemanning av lekisgrupper','Information till nya familjer']},
 {id:'teknik-tavlingsgrupp',t:'Teknik- och tävlingsgruppsansvarig',c:'traning',n:1,need:'1 person',per:'löpande',time:'2–4 timmar i veckan',pre:'Tränarerfarenhet',load:'Hög',s:'Ansvara för teknik- och tävlingsgrupperna och simmarnas väg mot tävling.',
  d:'Du samordnar tränarna i teknik- och tävlingsgrupperna, planerar terminens upplägg och ser till att simmarna får en tydlig utvecklingstrappa. Du är kontaktperson mot tävlingskommittén.',
  x:['Terminsplanering för grupperna','Samordning av tränare','Uttagning och anmälan till tävlingar']},
 {id:'parasimkoordinator',t:'Parasimkoordinator',c:'traning',n:1,need:'1 person',per:'löpande',time:'1–2 timmar i veckan',pre:'Intresse för parasim; utbildning finns via förbundet',load:'Medel',s:'Utveckla klubbens parasim så att fler kan simma hos oss.',
  d:'Du är kontaktperson för parasim i klubben, hjälper nya simmare och familjer att hitta rätt grupp och har kontakt med förbundet om utbildning och tävlingar.',
  x:['Kontakt med familjer','Stöd till tränare','Kontakt med förbund och nätverk']},
 {id:'medlem-uppsimning',t:'Medlems- och uppsimningskoordinator',c:'samordning',n:1,need:'1 person',per:'löpande',time:'2–3 timmar i veckan vid terminsstart, annars mindre',pre:'Van vid digitala system',load:'Medel',s:'Ta emot nya medlemmar och samordna uppsimningar till grupperna.',
  d:'Du håller ordning på medlemsregistret, svarar på frågor från nya familjer och planerar uppsimningar där barn placeras i rätt grupp. Arbetet sker främst i Svenskalag.',
  x:['Medlemsregister och avgifter','Frågor från nya familjer','Planera uppsimningstillfällen']},
 {id:'klader-inkop',t:'Kläd- och inköpsansvarig',c:'samordning',n:1,need:'1 person',per:'löpande',time:'2–4 timmar i månaden',pre:'Inga',load:'Låg',s:'Sköt klubbkläder och inköp av material till träning och tävling.',
  d:'Du håller i beställningar av klubbkläder, har kontakt med leverantör och köper in material som klubben behöver, enligt budget.',
  x:['Klädbeställningar','Kontakt med leverantör','Inköp av material']},
 {id:'hemsida-sociala-medier',t:'Hemsida och sociala medier',c:'samordning',n:1,need:'1 person',per:'löpande',time:'1–2 timmar i veckan',pre:'Vana av sociala medier eller webb',load:'Låg',s:'Berätta om klubben – nyheter, bilder och information till medlemmar.',
  d:'Du uppdaterar hemsidan och klubbens kanaler i sociala medier med nyheter, resultat och information. Du följer klubbens riktlinjer för bilder på barn.',
  x:['Nyheter och resultat','Inlägg i sociala medier','Uppdatera information på hemsidan']},
 {id:'styrelseledamot',t:'Styrelseledamot',c:'styrelse',n:7,need:'7 personer',per:'mandatperiod',time:'Ett möte i månaden plus eget ansvarsområde',pre:'Engagemang; erfarenhet av föreningsarbete är meriterande',load:'Hög',s:'Led klubben tillsammans – ekonomi, verksamhet och framtid.',
  d:'Styrelsen ansvarar för föreningens ekonomi, verksamhet och långsiktiga utveckling. Varje ledamot har ofta ett eget ansvarsområde. Val sker på årsmötet efter förslag från valberedningen.',
  x:['Styrelsemöten','Eget ansvarsområde','Budget och verksamhetsplan','Förberedelse av årsmöte']},
 {id:'revisor',t:'Revisor',c:'styrelse',n:1,need:'1 person',per:'per år',time:'Några timmar per år, främst inför årsmötet',pre:'Ekonomisk vana',load:'Låg',s:'Granska föreningens ekonomi och förvaltning inför årsmötet.',
  d:'Revisorn granskar räkenskaper och styrelsens förvaltning och lämnar en revisionsberättelse till årsmötet. Väljs på årsmötet.',
  x:['Granska bokföring och protokoll','Skriva revisionsberättelse','Närvara vid årsmötet']}
].map(r=>({...r,svenskalag:null}));
/* Hur ofta engagemanget förväntas */
const F={tavlingsfunktionar:'2–4 gånger per år, vid klubbens hemmatävlingar',swimrun:'1 gång per år',riggning:'Vid varje hemmatävling, 2–4 gånger per år',tavlingskommitte:'Löpande – möte varje månad, mer intensivt veckorna före en tävling',funktionarsansvarig:'Löpande hela säsongen, några timmar varje månad',catering:'1–2 pass per år',cafe:'1–2 pass per termin',terminsavslutning:'1 gång per termin',tranare:'Varje vecka under terminen',hjalptranare:'Varje vecka under terminen',simlekisansvarig:'Varje vecka under terminen','teknik-tavlingsgrupp':'Varje vecka under terminen',parasimkoordinator:'Varje vecka, i mindre omfattning','medlem-uppsimning':'Löpande, mest kring terminsstart','klader-inkop':'Några gånger per termin','hemsida-sociala-medier':'Varje vecka','styrelseledamot':'Varje månad under mandatperioden (normalt 1–2 år)',revisor:'1 gång per år, inför årsmötet'};
R.forEach(r=>r.f=F[r.id]||'');

var FORM='https://www.ubss.net/upplands-brosimsallskap/formular/engagemangsregistrering/24686';
var LOGO='https://cdn06.svenskalag.se/img/clubmarks/14762.png?3';
var INTRO_MORE=
'<p>Allt som händer i UBSS – träningarna, tävlingarna, simlekis och fikat i hallen – finns där för att föräldrar som du ställer upp. När alla drar sitt strå till stacken blir det lätt för var och en, och resultatet blir en klubb där våra barn får bra träningar, roliga tävlingar och en trygg plats att växa på.</p>'+
'<p>Men det fungerar bara om alla är med. Därför har vi bestämt att varje familj har en aktiv förälder. För att det ska vara rättvist mot alla som redan hjälper till betalar familjer som inte engagerar sig en extra terminsavgift – det är inget straff, utan ett sätt att dela på ansvaret.</p>'+
'<p>Det är inte mycket som krävs. För de flesta handlar det om några få timmar per år: ett pass i caféet, en tävlingsdag vid bassängkanten eller en timme när vi riggar hallen. Och du lär känna andra föräldrar på köpet.</p>'+
'<h3>Två tips från oss</h3>'+
'<ul><li><b>Var snabb!</b> Hittar du ett uppdrag som passar just dig – norpa det innan någon annan gör det.</li>'+
'<li><b>Bli tränare eller hjälptränare.</b> En timme i veckan i simhallen, hundra procent tillsammans med ditt barn. Svårt att hitta en bättre stund – och som hjälptränare behöver du ingen erfarenhet för att börja.</li></ul>'+
'<p>Här nedanför har vi samlat de vanligaste uppdragen. Läs, markera de du gillar och anmäl dig.</p>';

var css=`
#ubss-engagemang{--navy:#0f2451;--sky:#1b8fd0;--soft:#e8f3fc;--line:#cfe2f3;--muted:#4a6280;font:15px/1.55 Roboto,Arial,sans-serif;color:#0f2451;margin:0 0 24px}
#ubss-engagemang *{box-sizing:border-box;min-width:0}
#ubss-engagemang h2,#ubss-engagemang h3,#ubss-engagemang h4{font-family:Inter,Roboto,Arial,sans-serif;color:inherit;margin:0;line-height:1.15;text-transform:none;letter-spacing:0}
#ubss-engagemang button,#ubss-engagemang input{font:inherit;color:inherit;line-height:normal;text-transform:none;margin:0}
#ubss-engagemang a{color:var(--sky)}
#ubss-engagemang :focus-visible{outline:3px solid var(--sky);outline-offset:2px}
#ubss-engagemang .ue-intro{background:var(--navy);color:#fff;border-radius:18px;padding:22px 20px;position:relative;overflow:hidden}
#ubss-engagemang .ue-intro:after{content:"";position:absolute;inset:auto -10% -30px -10%;height:70px;background:radial-gradient(60% 100% at 50% 100%,rgba(111,199,242,.28),transparent)}
#ubss-engagemang .ue-intro h2{font-size:26px;font-weight:800;color:#fff}
#ubss-engagemang .ue-intro p{margin:10px 0 0;color:#dcecfa}
#ubss-engagemang .ue-rule{background:rgba(255,255,255,.09);border-left:4px solid #6fc7f2;border-radius:8px;padding:9px 12px;font-size:14px}
#ubss-engagemang .ue-more{position:relative;z-index:1;margin-top:6px;animation:ueFade .25s ease-out}
#ubss-engagemang .ue-more p{margin:12px 0 0}
#ubss-engagemang .ue-more h3{font-size:17px;color:#fff;margin:16px 0 6px}
#ubss-engagemang .ue-more ul{margin:0;padding-left:20px;color:#dcecfa}
#ubss-engagemang .ue-more li{margin:6px 0}
#ubss-engagemang .ue-more b{color:#fff}
#ubss-engagemang .ue-moreBtn{position:relative;z-index:1;margin-top:12px;height:40px;padding:0 18px;border-radius:99px;border:1.5px solid rgba(207,232,251,.55);background:transparent;color:#fff;font-weight:600;font-size:14px;cursor:pointer}
#ubss-engagemang .ue-moreBtn:hover{background:rgba(255,255,255,.1)}
#ubss-engagemang .ue-moreBtn:after{content:" ↓"}
#ubss-engagemang .ue-moreBtn[aria-expanded=true]:after{content:" ↑"}
@keyframes ueFade{from{opacity:0;transform:translateY(-4px)}}
#ubss-engagemang .ue-stats{display:flex;flex-wrap:wrap;gap:8px 22px;margin-top:14px;font-size:13px;color:#bfe0f8}
#ubss-engagemang .ue-stats b{display:block;font:800 24px/1 Inter,sans-serif;color:#fff}
#ubss-engagemang .ue-tools{display:grid;gap:10px;margin:16px 0 10px}
#ubss-engagemang .ue-search{position:relative;display:block}
#ubss-engagemang .ue-search input{width:100%;height:46px;border:2px solid var(--line);border-radius:12px;background:#fff;padding:0 42px;font-size:16px;box-shadow:none}
#ubss-engagemang .ue-search input:focus{border-color:var(--sky);outline:none}
#ubss-engagemang .ue-search svg{position:absolute;left:13px;top:13px;width:20px;height:20px;stroke:var(--muted);fill:none}
#ubss-engagemang .ue-clear{position:absolute;right:3px;top:3px;width:40px;height:40px;border:0;background:none;font-size:22px;color:var(--muted);cursor:pointer}
#ubss-engagemang .ue-chips{display:flex;gap:6px;overflow-x:auto;padding-bottom:2px;scrollbar-width:none}
#ubss-engagemang .ue-chip{flex:none;height:38px;padding:0 14px;border-radius:99px;border:1.5px solid var(--line);background:#fff;cursor:pointer;font-weight:600;font-size:14px;white-space:nowrap}
#ubss-engagemang .ue-chip small{font-weight:500;opacity:.7;margin-left:4px;font-size:12px}
#ubss-engagemang .ue-chip[aria-pressed=true]{background:var(--navy);border-color:var(--navy);color:#fff}
#ubss-engagemang .ue-count{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;color:var(--muted);font-size:14px;margin:4px 0 8px}
#ubss-engagemang .ue-seg{display:inline-flex;border:1.5px solid var(--line);border-radius:99px;overflow:hidden}
#ubss-engagemang .ue-seg button{height:34px;padding:0 14px;border:0;background:#fff;cursor:pointer;font-weight:600;font-size:13px}
#ubss-engagemang .ue-seg button[aria-pressed=true]{background:var(--navy);color:#fff}
#ubss-engagemang .ue-mine{display:none;gap:6px;flex-wrap:wrap;width:100%}
#ubss-engagemang .ue-mine.on{display:flex}
#ubss-engagemang .ue-btn{display:inline-flex;align-items:center;height:42px;padding:0 18px;border-radius:99px;border:1.5px solid var(--navy);background:var(--navy);color:#fff;font-weight:600;cursor:pointer;text-decoration:none;font-size:14px}
#ubss-engagemang a.ue-btn{color:#fff}
#ubss-engagemang .ue-btn.ghost{background:#fff;color:var(--navy);border-color:var(--line)}
#ubss-engagemang .ue-list{border-top:1.5px solid var(--line)}
#ubss-engagemang details{border-bottom:1.5px solid var(--line)}
#ubss-engagemang summary{list-style:none;display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:4px 10px;align-items:center;padding:12px 2px;cursor:pointer}
#ubss-engagemang summary::-webkit-details-marker{display:none}
#ubss-engagemang summary:hover{background:var(--soft)}
#ubss-engagemang .ue-chev{width:20px;height:20px;stroke:var(--sky);fill:none;stroke-width:2.5;transition:transform .2s}
#ubss-engagemang details[open] .ue-chev{transform:rotate(90deg)}
#ubss-engagemang .ue-tt{display:block;font:700 17px/1.2 Inter,sans-serif}
#ubss-engagemang .ue-sub{display:block;font-size:13px;color:var(--muted);margin-top:2px}
#ubss-engagemang .ue-nn{grid-column:2;font-size:13px;font-weight:700}
#ubss-engagemang .ue-nn small{font-weight:400;color:var(--muted);margin-left:4px;font-size:13px}
#ubss-engagemang .ue-star{grid-row:1/span 2;grid-column:3;width:44px;height:44px;border:0;background:none;border-radius:10px;cursor:pointer;display:grid;place-items:center;padding:0}
#ubss-engagemang .ue-star svg{width:24px;height:24px;fill:none;stroke:var(--sky);stroke-width:2}
#ubss-engagemang .ue-star[aria-pressed=true] svg{fill:var(--sky)}
#ubss-engagemang .ue-body{padding:2px 2px 18px 32px;display:grid;gap:12px}
#ubss-engagemang .ue-often{background:var(--navy);color:#fff;border-radius:12px;padding:10px 13px}
#ubss-engagemang .ue-often span,#ubss-engagemang .ue-fact span{display:block;font-size:12px;color:#9fd3f7}
#ubss-engagemang .ue-facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}
#ubss-engagemang .ue-fact{background:var(--soft);border-radius:10px;padding:9px 12px;font-size:14px}
#ubss-engagemang .ue-fact span{color:var(--muted)}
#ubss-engagemang .ue-body h4{font-size:14px;margin-bottom:3px}
#ubss-engagemang .ue-body p,#ubss-engagemang .ue-body ul{margin:0}
#ubss-engagemang .ue-body ul{padding-left:20px}
#ubss-engagemang .ue-acts{display:flex;flex-wrap:wrap;gap:8px}
#ubss-engagemang .ue-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,240px),1fr));gap:10px}
#ubss-engagemang .ue-card{position:relative;background:#fff;border:1.5px solid var(--line);border-radius:14px;padding:14px;cursor:pointer;display:flex;flex-direction:column;gap:6px}
#ubss-engagemang .ue-card:hover{border-color:var(--sky)}
#ubss-engagemang .ue-card .ue-star{position:absolute;top:4px;right:4px}
#ubss-engagemang .ue-card .ue-cat{font-size:12px;font-weight:600;color:var(--sky)}
#ubss-engagemang .ue-card .ue-tt{padding-right:40px}
#ubss-engagemang .ue-card p{margin:0;color:var(--muted);font-size:14px}
#ubss-engagemang .ue-card .ue-need{margin-top:auto;padding-top:6px;border-top:1px dashed var(--line);font-size:13px;color:var(--muted)}
#ubss-engagemang .ue-card .ue-need b{color:var(--navy);font-size:15px}
#ubss-engagemang .ue-empty{text-align:center;padding:30px 12px;color:var(--muted);border:2px dashed var(--line);border-radius:14px}
#ubss-engagemang .ue-about{margin-top:18px;background:var(--soft);border-radius:14px;padding:16px;font-size:14px}
#ubss-engagemang .ue-about h3{font-size:17px;margin-bottom:4px}
#ubss-engagemang .ue-about p{margin:0 0 10px}
#ubss-engagemang .ue-note{font-size:12px;color:var(--muted);margin:10px 0 0}
.ue-ov{position:fixed;inset:0;background:rgba(5,20,40,.55);z-index:3000;display:none;align-items:flex-end;justify-content:center}
.ue-ov.open{display:flex}
@media(min-width:720px){.ue-ov{align-items:center}}
@media(prefers-reduced-motion:reduce){#ubss-engagemang *{transition:none!important;animation:none!important}}
`;
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function catName(id){var c=CATS.find(function(c){return c[0]===id});return c?c[1]:''}
function norm(s){return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')}
var KEY='ubss-intressen-v1',fav=new Set(),view='lista',cat='alla';
try{fav=new Set(JSON.parse(localStorage.getItem(KEY)||'[]'));view=localStorage.getItem('ubss-vy')||'lista'}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(Array.from(fav)))}catch(e){}}
var STAR='<svg viewBox="0 0 24 24" stroke-linejoin="round"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>';
var CHEV='<svg class="ue-chev" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>';
var minSum=R.reduce(function(a,r){return a+r.n},0);

root.innerHTML=
'<div class="ue-intro"><h2>Hitta ditt uppdrag i klubben</h2>'+
'<p>UBSS drivs av engagerade föräldrar – och det räcker med några timmar om året från dig för att göra stor skillnad för alla barn.</p>'+
'<p class="ue-rule"><b>En aktiv förälder per familj.</b> Familjer där ingen förälder är aktiv betalar en extra terminsavgift på 750 kr per termin och barn.</p>'+
'<div class="ue-more" id="ubss-engagemang-more" hidden>'+INTRO_MORE+'</div>'+
'<button type="button" class="ue-moreBtn" aria-expanded="false" aria-controls="ubss-engagemang-more">Läs mer</button>'+
'<div class="ue-stats"><div><b>'+R.length+'</b>uppdrag</div><div><b>'+minSum+'+</b>platser</div><div><b>'+CATS.length+'</b>områden</div></div></div>'+
'<div class="ue-tools"><label class="ue-search"><span style="position:absolute;left:-9999px">Sök uppdrag</span>'+
'<svg viewBox="0 0 24 24" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>'+
'<input type="search" class="ue-q" placeholder="Sök – t.ex. café, tränare, varje vecka" autocomplete="off">'+
'<button class="ue-clear" type="button" aria-label="Rensa sökning" hidden>×</button></label>'+
'<div class="ue-chips" role="toolbar" aria-label="Filtrera på kategori"></div></div>'+
'<div class="ue-count"><span class="ue-cnt" aria-live="polite"></span>'+
'<span class="ue-seg" role="group" aria-label="Visa som"><button type="button" data-view="lista">Lista</button><button type="button" data-view="kort">Kort</button></span>'+
'<span class="ue-mine"><button class="ue-btn" type="button" data-act="copy">Kopiera min lista</button><button class="ue-btn ghost" type="button" data-act="reset">Rensa markeringar</button></span></div>'+
'<div class="ue-out"></div>'+
'<div class="ue-about"><h3>Anmäl ditt engagemang</h3><p>När du har valt: fyll i formuläret <a href="'+FORM+'">Engagemangsregistrering</a> (logga in med ditt Svenskalag-konto).</p>'+
'<p style="margin:0"><a class="ue-btn" href="'+FORM+'">Till Engagemangsregistrering</a></p>'+
'<p class="ue-note">Tidsåtgång och beskrivningar är förslag som styrelsen justerar. Stjärnmarkeringar sparas bara i din webbläsare – inga personuppgifter samlas in.</p></div>';

var $=function(s){return root.querySelector(s)};

function chips(){
  var all=[['alla','Alla',R.length]].concat(CATS.map(function(c){return[c[0],c[1],R.filter(function(r){return r.c===c[0]}).length]}),[['mina','★ Mina',fav.size]]);
  $('.ue-chips').innerHTML=all.map(function(c){return '<button class="ue-chip" type="button" data-c="'+c[0]+'" aria-pressed="'+(cat===c[0])+'">'+esc(c[1])+'<small>'+c[2]+'</small></button>'}).join('');
}
function hay(r){return norm([r.t,r.s,r.d,r.time,r.pre,r.f,catName(r.c),r.x.join(' '),r.load,r.per].join(' '))}
function body(r){
  return '<div class="ue-often"><span>Hur ofta</span><b>'+esc(r.f)+'</b></div>'+
  '<div class="ue-facts"><div class="ue-fact"><span>Tidsåtgång</span>'+esc(r.time)+'</div><div class="ue-fact"><span>Förkunskaper</span>'+esc(r.pre)+'</div><div class="ue-fact"><span>Insatsnivå</span>'+esc(r.load)+'</div></div>'+
  '<div><h4>Vad som förväntas</h4><p>'+esc(r.d)+'</p></div>'+
  '<div><h4>Det här gör du</h4><ul>'+r.x.map(function(i){return '<li>'+esc(i)+'</li>'}).join('')+'</ul></div>'+
  '<div class="ue-acts"><a class="ue-btn" href="'+(r.svenskalag?esc(r.svenskalag):FORM)+'">Anmäl intresse</a><button class="ue-btn ghost" type="button" data-star="'+r.id+'">'+(fav.has(r.id)?'★ Markerad':'☆ Markera')+'</button></div>';
}
function list(){
  var q=norm($('.ue-q').value.trim()),words=q.split(/\s+/).filter(Boolean);
  var res=R.filter(function(r){return (cat==='alla'||(cat==='mina'?fav.has(r.id):r.c===cat))&&words.every(function(w){return hay(r).indexOf(w)>-1})});
  $('.ue-clear').hidden=!q;
  $('.ue-cnt').textContent='Visar '+res.length+' av '+R.length+(fav.size?' · '+fav.size+' markerade':'');
  $('.ue-mine').classList.toggle('on',fav.size>0);
  root.querySelectorAll('[data-view]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.view===view)});
  var out=$('.ue-out');
  if(!res.length){out.className='ue-out';out.innerHTML='<div class="ue-empty">'+(cat==='mina'?'Inga markerade uppdrag än. Tryck på stjärnan på ett uppdrag.':'Inga uppdrag matchar. Prova ett annat ord eller välj Alla.')+'</div>';return}
  if(view==='kort'){
    out.className='ue-out ue-grid';
    out.innerHTML=res.map(function(r){return '<article class="ue-card" tabindex="0" data-id="'+r.id+'"><button class="ue-star" type="button" data-star="'+r.id+'" aria-pressed="'+fav.has(r.id)+'" aria-label="Markera '+esc(r.t)+'">'+STAR+'</button><span class="ue-cat">'+esc(catName(r.c))+'</span><span class="ue-tt">'+esc(r.t)+'</span><p>'+esc(r.s)+'</p><div class="ue-need"><b>'+esc(r.need)+'</b> '+esc(r.per)+' · '+esc(r.f)+'</div></article>'}).join('');
    return;
  }
  var was={};out.querySelectorAll('details[open]').forEach(function(d){was[d.dataset.id]=1});
  out.className='ue-out ue-list';
  out.innerHTML=res.map(function(r){return '<details data-id="'+r.id+'"'+(was[r.id]?' open':'')+'><summary>'+CHEV+
    '<span><span class="ue-tt">'+esc(r.t)+'</span><span class="ue-sub">'+esc(catName(r.c))+' · '+esc(r.f)+'</span></span>'+
    '<button class="ue-star" type="button" data-star="'+r.id+'" aria-pressed="'+fav.has(r.id)+'" aria-label="Markera '+esc(r.t)+' som intressant">'+STAR+'</button>'+
    '<span class="ue-nn">'+esc(r.need)+'<small>'+esc(r.per)+'</small></span></summary><div class="ue-body">'+body(r)+'</div></details>'}).join('');
}
function render(){chips();list()}

/* Detaljpanel för kortvyn */
var ov=document.createElement('div');ov.className='ue-ov';ov.innerHTML='<div id="ubss-engagemang-panel" role="dialog" aria-modal="true" style="background:#fff;width:min(640px,100%);max-height:90vh;overflow:auto;border-radius:18px 18px 0 0;padding-bottom:20px;font:15px/1.55 Roboto,Arial,sans-serif;color:#0f2451"></div>';
document.body.appendChild(ov);
var panel=ov.firstChild,openId=null;
function detail(id){
  var r=R.find(function(x){return x.id===id});if(!r)return;openId=id;
  panel.innerHTML='<div style="background:#0f2451;color:#fff;padding:18px 20px;position:relative;border-radius:18px 18px 0 0"><div style="color:#9fd3f7;font-size:13px;font-weight:600">'+esc(catName(r.c))+'</div><div style="font:800 26px/1.1 Inter,sans-serif;padding-right:44px">'+esc(r.t)+'</div><div style="margin-top:6px;color:#dcecfa">'+esc(r.need)+' '+esc(r.per)+'</div><button type="button" data-close="1" aria-label="Stäng" style="position:absolute;top:10px;right:10px;width:44px;height:44px;border:0;border-radius:10px;background:rgba(255,255,255,.14);color:#fff;font-size:24px;cursor:pointer">×</button></div><div id="ubss-engagemang-pb" style="padding:16px 20px 0"></div>';
  var pb=panel.querySelector('#ubss-engagemang-pb');pb.innerHTML='<div class="ue-body" style="padding:0">'+body(r)+'</div>';
  ov.classList.add('open');document.body.style.overflow='hidden';panel.querySelector('[data-close]').focus();
}
function close(){openId=null;ov.classList.remove('open');document.body.style.overflow=''}
/* panelens innehåll använder samma klasser – ge den samma stil-scope */
panel.id='ubss-engagemang-panel';
st.textContent+=css.replace(/#ubss-engagemang(?![-\w])/g,'#ubss-engagemang-panel');

function toggle(id){fav.has(id)?fav.delete(id):fav.add(id);save();render();if(openId===id)detail(id)}
function copy(text,btn){var o=btn.textContent;var done=function(t){btn.textContent=t;setTimeout(function(){btn.textContent=o},1600)};
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(function(){done('Kopierad!')},function(){done('Kunde inte kopiera')})}else done('Kunde inte kopiera')}

function onClick(e){
  var s=e.target.closest('[data-star]');if(s){e.preventDefault();e.stopPropagation();toggle(s.dataset.star);return}
  var c=e.target.closest('.ue-chip');if(c){cat=c.dataset.c;render();return}
  var v=e.target.closest('[data-view]');if(v){view=v.dataset.view;try{localStorage.setItem('ubss-vy',view)}catch(err){}list();return}
  var m=e.target.closest('.ue-moreBtn');if(m){var open=m.getAttribute('aria-expanded')!=='true';m.setAttribute('aria-expanded',open);m.textContent=open?'Visa mindre':'Läs mer';$('.ue-more').hidden=!open;if(!open)$('.ue-intro').scrollIntoView({block:'nearest'});return}
  var a=e.target.closest('[data-act]');
  if(a&&a.dataset.act==='copy'){copy('Uppdrag jag är intresserad av i UBSS:\n'+R.filter(function(r){return fav.has(r.id)}).map(function(r){return '– '+r.t}).join('\n'),a);return}
  if(a&&a.dataset.act==='reset'){fav.clear();save();if(cat==='mina')cat='alla';render();return}
  var k=e.target.closest('.ue-card');if(k){detail(k.dataset.id)}
}
root.addEventListener('click',onClick);
ov.addEventListener('click',function(e){
  var s=e.target.closest('[data-star]');if(s){toggle(s.dataset.star);return}
  if(e.target===ov||e.target.closest('[data-close]'))close();
});
document.addEventListener('keydown',function(e){
  if(e.key==='Escape'&&openId)close();
  if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('ue-card')&&root.contains(e.target)){e.preventDefault();detail(e.target.dataset.id)}
});
$('.ue-q').addEventListener('input',list);
$('.ue-clear').addEventListener('click',function(){$('.ue-q').value='';list();$('.ue-q').focus()});
window.UBSS_PORTAL={version:VERSION,categories:CATS,roles:R};
render();
})();
