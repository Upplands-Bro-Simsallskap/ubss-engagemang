/* UBSS Funktionärsskola – inbäddad version för ubss.net (Svenskalag, "Text & egen HTML").
   Klistra in i ett stycke:
     <div id="ubss-funktionarsskola"></div>
     <script src="https://cdn.jsdelivr.net/gh/Upplands-Bro-Simsallskap/ubss-engagemang@main/funktionarsskola.js"></script>
   Bygger på Svensk Simidrotts tävlingsbestämmelser, kapitel 4 Simning (2026-03-22).
   Samlar inga personuppgifter. Framsteg sparas bara i besökarens webbläsare. */
(function(){
var root=document.getElementById('ubss-funktionarsskola');
if(!root||root.dataset.ready)return;root.dataset.ready='1';

var FORM='https://www.ubss.net/upplands-brosimsallskap/formular/engagemangsregistrering/24686';

/* ---------- Innehåll ---------- */
var ROLES=[
 {id:'tidtagare',t:'Tidtagare',lvl:'Perfekt första uppdrag',
  what:'Du tar tid på simmaren i din bana. Finns elektronisk tidtagning är dina tider en viktig reserv om tekniken krånglar – utan elektronisk tidtagning är det dina tider som blir de officiella.',
  steps:[
   ['Före start',['Gå på funktionärsmötet och hämta klocka, tidtagarlapp och penna.','Ta reda på vilken bana du har och var du ska stå.','Testa klockan och nollställ den.']],
   ['Under loppet',['Starta klockan på startsignalen – ljudet eller blixten – inte när simmaren hoppar.','Håll blicken på simmaren i din bana hela vägen.','Stoppa klockan när simmaren rör väggen i mål.','Ta mellantider bara om tidtagarledaren ber om det (lopp längre än 100 m).']],
   ['Efter loppet',['Skriv tiden i hundradelar på lappen, tillsammans med gren, heat och bana.','Lämna lappen eller klockan enligt instruktion.','Nollställ först när domaren ger korta signaler inför nästa heat.']]],
  good:['Tar tre personer tid på samma bana gäller: två lika tider blir den officiella tiden, tre olika tider ger mittentiden.','Fungerar bara två klockor räknas medelvärdet av dem.','Tidtagarledaren har reservklockor – säg till direkt om din krånglar.'],
  oops:['Att starta på simmarens rörelse i stället för på startsignalen.','Att nollställa klockan innan tiden är nedskriven.','Att stoppa när simmaren "nästan" är framme.']},
 {id:'vandning',t:'Vändningskontrollant',lvl:'Lätt efter en genomgång',
  what:'Du står vid bassängens kortsida och kontrollerar att simmaren i din bana gör start, vändningar och målgång enligt reglerna. Det finns en vändningskontrollant per bana och kortsida.',
  steps:[
   ['Ditt ansvar i loppet',['Start: från startsignalen tills första armtaget är klart (andra armtaget i bröstsim).','Vändning: från sista armtaget före väggen till första armtaget efter (andra i bröstsim).','Mål: från sista armtaget till att simmaren rört väggen.']],
   ['Långa frisimslopp (400, 800, 1500 m)',['Räkna längderna och visa varvskylten vid vändningsänden.','Ge signal med visselpipa eller klocka när två längder plus 5 meter återstår.']],
   ['Lagkapp',['Vid startänden: kontrollera att inkommande simmare rör väggen innan nästa simmare lämnar startpallen.']],
   ['Om du ser ett regelbrott',['Skriv en rapport med gren, heat, bana och vad du såg.','Lämna den enligt instruktion. Det är domaren som beslutar – du rapporterar bara det du själv sett.']]],
  good:[],strokes:true,
  oops:['Att titta på grannbanan i stället för den egna.','Att rapportera något man inte är säker på att man sett.']},
 {id:'maldomare',t:'Måldomare',lvl:'Används vid vissa tävlingar',
  what:'Måldomare behövs när det inte finns elektronisk tidtagning. Du bedömer i vilken ordning simmarna går i mål.',
  steps:[
   ['Under loppet',['Stå i linje med målet med fri sikt över bassängen.','Följ målgången och notera placeringarna.']],
   ['Efter loppet',['Rapportera placeringarna till måldomarledaren.','Vid lagkapp utan växlingsutrustning bedömer måldomarna också växlingarna.']]],
  good:['Om tiderna och måldomarnas ordning inte stämmer får de simmarna medeltiden – placeringen avgörs av måldomarna.'],
  oops:['Att flytta sig från mållinjen mitt i loppet.']},
 {id:'sekretariat',t:'Sekretariatet',lvl:'För dig som gillar ordning',
  what:'Sekretariatet är tävlingens nav. Här samlas tider och placeringar, strykningar hanteras och resultatlistor tas fram. Ofta behövs också en "lappspringare" som hämtar tidtagarlappar vid bassängen.',
  steps:[
   ['Uppgifter',['Ta emot tider och placeringar efter varje heat.','Kontrollera att uppgifterna stämmer innan resultat publiceras.','Hantera strykningar och ta fram resultatlistor.']],
   ['Bra att veta',['Tävlingssekreteraren godkänner resultatlistorna tillsammans med domaren.','Hur tävlingsprogrammet fungerar får du visat på plats – ingen förkunskap krävs för att hjälpa till.']]],
  good:[],
  oops:['Att publicera en resultatlista innan den är kontrollerad.']}
];
var STROKES=[
 ['Frisim',['Simmaren måste röra väggen vid varje vändning och i mål.','Får vara helt under vattnet högst 15 m efter start och vändning.']],
 ['Ryggsim',['Start i vattnet, på rygg.','Får vända till magläge i vändningen – men vändningen ska då göras direkt.','Ska vara på rygg när simmaren lämnar väggen och i mål.']],
 ['Bröstsim',['Vändning och mål: två händer samtidigt, isär.','Efter start och vändning: ett armtag till höfterna och en fjärilspark före första bröstbentaget.','Huvudet ska bryta ytan innan händerna vänder inåt i andra armtaget.']],
 ['Fjärilsim',['Vändning och mål: två händer samtidigt.','Armarna förs framåt tillsammans över vattnet.','Får vara under vattnet högst 15 m efter start och vändning.']],
 ['Medley',['Individuell medley: fjäril – rygg – bröst – frisim.','Lagmedley: rygg – bröst – fjäril – frisim.','Varje simsätt följer sina egna regler, även vid bytet.']]
];
var START=[
 ['Korta signaler','Simmarna gör sig redo.'],
 ['En lång signal','Simmarna kliver upp på startpallen. I ryggsim: hoppar i vattnet – en andra lång signal betyder inta startposition.'],
 ['"På era platser"','Startern ger kommandot. Simmarna intar startställning och ska vara stilla.'],
 ['Startsignal','Ljud och ofta blixt. Nu startar tidtagarna klockorna.']
];
var RULES=[
 ['Kom i tid','Funktionärsmötet före start går igenom allt du behöver veta.'],
 ['Var neutral','Du är funktionär – inte förälder – under passet. Jubla efteråt.'],
 ['Fokus på din bana','Mobilen undan. Din uppmärksamhet är simmarnas rättvisa.'],
 ['Osäker? Säg till','Rapportera det du sett och låt domaren bedöma. Fråga hellre en gång för mycket.']
];
var QUIZ=[
 ['När startar tidtagaren klockan?',['När simmaren lämnar pallen','På startsignalen','När startern säger "På era platser"'],1,'Klockan startas på startsignalen – ljudet eller blixten.'],
 ['Tre tidtagare på samma bana får tre olika tider. Vilken gäller?',['Den snabbaste','Medelvärdet','Mittentiden'],2,'Är alla tre tider olika blir mittentiden den officiella.'],
 ['Hur noga skrivs en manuell tid?',['Tiondelar','Hundradelar','Tusendelar'],1,'Manuella tider anges i hundradelar.'],
 ['Hur ska en bröstsimmare röra väggen vid vändning?',['Med en hand','Med två händer samtidigt','Med fötterna'],1,'Bröst och fjäril: två händer samtidigt. Bröstsim: händerna isär.'],
 ['I vilken ordning simmas individuell medley?',['Rygg – bröst – fjäril – frisim','Fjäril – rygg – bröst – frisim','Frisim – fjäril – rygg – bröst'],1,'Individuell medley: fjäril, rygg, bröst, frisim. Lagmedley börjar med rygg.'],
 ['Du ser ett möjligt regelbrott i din bana. Vad gör du?',['Diskvalificerar simmaren','Skriver en rapport med gren, heat, bana och vad du såg','Säger till simmaren direkt'],1,'Du rapporterar. Det är domaren som beslutar.'],
 ['Ditt barn simmar i heatet du dömer. Hur gör du?',['Hejar så klart','Är neutral och fokuserar på uppgiften','Byter till barnets bana'],1,'Funktionärer ska vara neutrala under tjänstgöringen.'],
 ['När nollställer tidtagaren klockan?',['Direkt efter målgång','När domaren ger korta signaler inför nästa heat','När nästa simmare går upp på pallen'],1,'Tiden ska vara nedskriven – nollställ på domarens korta signaler.']
];

/* ---------- Stil ---------- */
var S='#ubss-funktionarsskola';
var css=`
${S}{--navy:#0f2451;--sky:#1b8fd0;--soft:#e8f3fc;--line:#cfe2f3;--muted:#4a6280;--ok:#16794a;--bad:#b4232d;font:15px/1.55 Roboto,Arial,sans-serif;color:#0f2451;margin:0 0 24px}
${S} *{box-sizing:border-box;min-width:0}
${S} h2,${S} h3,${S} h4{font-family:Inter,Roboto,Arial,sans-serif;color:inherit;margin:0;line-height:1.15;text-transform:none;letter-spacing:0}
${S} button{font:inherit;color:inherit;line-height:normal;text-transform:none;margin:0}
${S} a{color:var(--sky)}
${S} :focus-visible{outline:3px solid var(--sky);outline-offset:2px}
${S} .fs-hero{background:var(--navy);color:#fff;border-radius:18px;padding:22px 20px;position:relative;overflow:hidden}
${S} .fs-hero h2{font-size:26px;font-weight:800;color:#fff}
${S} .fs-hero p{margin:10px 0 0;color:#dcecfa}
${S} .fs-lanes{position:absolute;inset:0;opacity:.18;pointer-events:none;background:repeating-linear-gradient(180deg,transparent 0 34px,#6fc7f2 34px 36px)}
${S} .fs-hero>*{position:relative}
${S} .fs-prog{display:flex;gap:6px;margin-top:14px;flex-wrap:wrap}
${S} .fs-pill{font-size:12px;border-radius:99px;padding:3px 10px;background:rgba(255,255,255,.12);color:#dcecfa}
${S} .fs-pill.done{background:#6fc7f2;color:var(--navy);font-weight:700}
${S} .fs-sec{margin-top:22px}
${S} .fs-sec>h3{font-size:20px;margin-bottom:10px}
${S} .fs-tabs{display:flex;gap:6px;overflow-x:auto;padding-bottom:2px;scrollbar-width:none}
${S} .fs-tab{flex:none;height:40px;padding:0 14px;border-radius:99px;border:1.5px solid var(--line);background:#fff;cursor:pointer;font-weight:600;font-size:14px;white-space:nowrap}
${S} .fs-tab[aria-selected=true]{background:var(--navy);border-color:var(--navy);color:#fff}
${S} .fs-tab .ck{color:var(--ok);margin-left:4px}
${S} .fs-tab[aria-selected=true] .ck{color:#6fc7f2}
${S} .fs-role{border:1.5px solid var(--line);border-radius:16px;padding:16px;margin-top:10px;background:#fff}
${S} .fs-lvl{display:inline-block;font-size:12px;font-weight:600;background:var(--soft);color:var(--sky);border-radius:6px;padding:2px 8px}
${S} .fs-role h4{font-size:22px;margin:6px 0 4px}
${S} .fs-role p{margin:0}
${S} .fs-step{margin-top:14px}
${S} .fs-step h5{margin:0 0 4px;font:700 14px/1.3 Inter,sans-serif;color:var(--sky)}
${S} .fs-step ol,${S} .fs-step ul{margin:0;padding-left:20px}
${S} .fs-step li{margin:3px 0}
${S} .fs-box{margin-top:14px;border-radius:12px;padding:11px 13px;font-size:14px}
${S} .fs-box b{display:block;margin-bottom:3px}
${S} .fs-box ul{margin:0;padding-left:18px}
${S} .fs-box.good{background:var(--soft)}
${S} .fs-box.oops{background:#fff4f2;color:#6b1a20}
${S} .fs-strokes{margin-top:14px;display:grid;gap:6px}
${S} details.fs-st{border:1px solid var(--line);border-radius:10px;background:#fff}
${S} details.fs-st summary{cursor:pointer;padding:10px 12px;font-weight:700;list-style:none;display:flex;justify-content:space-between}
${S} details.fs-st summary::-webkit-details-marker{display:none}
${S} details.fs-st summary:after{content:"+";color:var(--sky);font-size:18px;line-height:1}
${S} details.fs-st[open] summary:after{content:"–"}
${S} details.fs-st ul{margin:0;padding:0 12px 10px 30px}
${S} .fs-read{margin-top:16px;height:44px;padding:0 18px;border-radius:99px;border:1.5px solid var(--navy);background:var(--navy);color:#fff;font-weight:600;cursor:pointer}
${S} .fs-read[aria-pressed=true]{background:#fff;color:var(--ok);border-color:var(--ok)}
${S} .fs-start{list-style:none;margin:0;padding:0;display:grid;gap:8px;counter-reset:s}
${S} .fs-start li{display:grid;grid-template-columns:34px minmax(0,1fr);gap:10px;align-items:start;counter-increment:s}
${S} .fs-start li:before{content:counter(s);width:34px;height:34px;border-radius:50%;background:var(--navy);color:#fff;display:grid;place-items:center;font:800 15px Inter,sans-serif}
${S} .fs-start b{display:block}
${S} .fs-start span{color:var(--muted);font-size:14px}
${S} .fs-rules{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:8px}
${S} .fs-rule{background:var(--soft);border-radius:12px;padding:11px 13px}
${S} .fs-rule b{display:block;font-family:Inter,sans-serif}
${S} .fs-rule span{font-size:14px;color:var(--muted)}
${S} .fs-game{background:var(--navy);color:#fff;border-radius:16px;padding:16px}
${S} .fs-game p{margin:0 0 10px;color:#dcecfa;font-size:14px}
${S} .fs-pool{position:relative;height:64px;border-radius:10px;background:linear-gradient(180deg,#1f5fa8,#174a85);overflow:hidden}
${S} .fs-pool:before{content:"";position:absolute;left:0;right:0;top:31px;height:2px;background:repeating-linear-gradient(90deg,#fff 0 10px,#e4473f 10px 20px);opacity:.7}
${S} .fs-wall{position:absolute;right:0;top:0;bottom:0;width:8px;background:#cfe8fb}
${S} .fs-swim{position:absolute;left:6px;top:14px;width:46px;height:20px;border-radius:12px 20px 20px 12px;background:#ffd34d;box-shadow:inset -10px 0 0 #f2a900}
${S} .fs-flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;transition:opacity .15s}
${S} .fs-flash.on{opacity:.85}
${S} .fs-watch{display:flex;align-items:center;gap:12px;margin-top:12px;flex-wrap:wrap}
${S} .fs-time{font:800 32px/1 Inter,monospace;font-variant-numeric:tabular-nums;min-width:4.5em}
${S} .fs-big{height:52px;min-width:150px;border-radius:99px;border:0;background:#6fc7f2;color:var(--navy);font-weight:800;font-size:16px;cursor:pointer}
${S} .fs-big:disabled{opacity:.5;cursor:default}
${S} .fs-res{margin-top:10px;font-size:14px;color:#dcecfa;min-height:1.5em}
${S} .fs-q{border:1.5px solid var(--line);border-radius:14px;padding:14px;margin-bottom:10px;background:#fff}
${S} .fs-q h4{font-size:16px;margin-bottom:8px}
${S} .fs-opts{display:grid;gap:6px}
${S} .fs-opt{text-align:left;min-height:44px;padding:8px 12px;border-radius:10px;border:1.5px solid var(--line);background:#fff;cursor:pointer}
${S} .fs-opt:hover:not(:disabled){border-color:var(--sky)}
${S} .fs-opt.right{border-color:var(--ok);background:#eaf7ef;color:var(--ok);font-weight:600}
${S} .fs-opt.wrong{border-color:var(--bad);background:#fdeeee;color:var(--bad)}
${S} .fs-opt:disabled{cursor:default}
${S} .fs-ex{margin:8px 0 0;font-size:14px;color:var(--muted)}
${S} .fs-score{background:var(--soft);border-radius:14px;padding:14px;display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between}
${S} .fs-score b{font:800 22px Inter,sans-serif}
${S} .fs-cert{margin-top:12px;border:2px solid var(--navy);border-radius:16px;padding:18px;text-align:center;background:linear-gradient(180deg,#fff,var(--soft))}
${S} .fs-cert h4{font-size:22px;margin:4px 0}
${S} .fs-cert p{margin:0 0 12px;color:var(--muted)}
${S} .fs-btn{display:inline-flex;align-items:center;justify-content:center;height:44px;padding:0 20px;border-radius:99px;border:1.5px solid var(--navy);background:var(--navy);color:#fff;font-weight:600;cursor:pointer;text-decoration:none}
${S} a.fs-btn{color:#fff}
${S} .fs-btn.ghost{background:#fff;color:var(--navy);border-color:var(--line)}
${S} .fs-src{font-size:12px;color:var(--muted);margin-top:18px}
@media(prefers-reduced-motion:reduce){${S} *{transition:none!important;animation:none!important}}
`;
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---------- Hjälpare ---------- */
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function li(a){return a.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')}
var KEY='ubss-fskola-v1',state={read:{},quiz:{}};
try{var saved=JSON.parse(localStorage.getItem(KEY)||'{}');state.read=saved.read||{};state.quiz=saved.quiz||{}}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
var cur=ROLES[0].id;

/* ---------- Skal ---------- */
root.innerHTML=
'<div class="fs-hero"><div class="fs-lanes"></div><h2>Funktionärsskolan</h2>'+
'<p>Lär dig grunderna på tio minuter. Utan funktionärer blir det inga simtävlingar – och de flesta uppgifterna klarar du redan första gången, med en kort genomgång på plats.</p>'+
'<div class="fs-prog"></div></div>'+
'<div class="fs-sec"><h3>Startordningen</h3><ol class="fs-start">'+START.map(function(s){return '<li><div><b>'+esc(s[0])+'</b><span>'+esc(s[1])+'</span></div></li>'}).join('')+'</ol></div>'+
'<div class="fs-sec"><h3>Välj roll</h3><div class="fs-tabs" role="tablist" aria-label="Funktionärsroller"></div><div class="fs-panel" role="tabpanel"></div></div>'+
'<div class="fs-sec"><h3>Träna tidtagning</h3><div class="fs-game"><p>Tryck när du ser blixten – och igen när simmaren rör väggen. Hur nära den riktiga tiden kommer du?</p>'+
'<div class="fs-pool"><div class="fs-wall"></div><div class="fs-swim"></div><div class="fs-flash"></div></div>'+
'<div class="fs-watch"><span class="fs-time" aria-live="off">0,00</span><button type="button" class="fs-big" data-g="go">Redo</button></div><div class="fs-res" aria-live="polite"></div></div></div>'+
'<div class="fs-sec"><h3>Funktionärens fyra gyllene regler</h3><div class="fs-rules">'+RULES.map(function(r){return '<div class="fs-rule"><b>'+esc(r[0])+'</b><span>'+esc(r[1])+'</span></div>'}).join('')+'</div></div>'+
'<div class="fs-sec"><h3>Testa dig själv</h3><div class="fs-quiz"></div></div>'+
'<p class="fs-src">Bygger på Svensk Simidrotts tävlingsbestämmelser, kapitel 4 Simning (2026-03-22). På tävlingen gäller alltid tävlingsledarens och domarens instruktioner.</p>';
var $=function(s){return root.querySelector(s)};

function prog(){
  var p=ROLES.map(function(r){return '<span class="fs-pill'+(state.read[r.id]?' done':'')+'">'+(state.read[r.id]?'✓ ':'')+esc(r.t)+'</span>'}).join('');
  var q=Object.keys(state.quiz).length;p+='<span class="fs-pill'+(q===QUIZ.length?' done':'')+'">Quiz '+q+'/'+QUIZ.length+'</span>';
  $('.fs-prog').innerHTML=p;
}
function tabs(){
  $('.fs-tabs').innerHTML=ROLES.map(function(r){return '<button type="button" role="tab" class="fs-tab" data-r="'+r.id+'" aria-selected="'+(cur===r.id)+'">'+esc(r.t)+(state.read[r.id]?'<span class="ck">✓</span>':'')+'</button>'}).join('');
}
function panel(){
  var r=ROLES.filter(function(x){return x.id===cur})[0];
  var h='<div class="fs-role"><span class="fs-lvl">'+esc(r.lvl)+'</span><h4>'+esc(r.t)+'</h4><p>'+esc(r.what)+'</p>';
  r.steps.forEach(function(s){h+='<div class="fs-step"><h5>'+esc(s[0])+'</h5><ol>'+li(s[1])+'</ol></div>'});
  if(r.strokes){h+='<div class="fs-step"><h5>Vad du tittar efter – per simsätt</h5></div><div class="fs-strokes">'+STROKES.map(function(s){return '<details class="fs-st"><summary>'+esc(s[0])+'</summary><ul>'+li(s[1])+'</ul></details>'}).join('')+'</div>'}
  if(r.good.length)h+='<div class="fs-box good"><b>Bra att veta</b><ul>'+li(r.good)+'</ul></div>';
  if(r.oops.length)h+='<div class="fs-box oops"><b>Vanliga misstag</b><ul>'+li(r.oops)+'</ul></div>';
  h+='<button type="button" class="fs-read" data-read="'+r.id+'" aria-pressed="'+!!state.read[r.id]+'">'+(state.read[r.id]?'✓ Läst':'Markera som läst')+'</button></div>';
  $('.fs-panel').innerHTML=h;
}
function quiz(){
  var h='';
  QUIZ.forEach(function(q,i){
    var a=state.quiz[i];
    h+='<div class="fs-q"><h4>'+(i+1)+'. '+esc(q[0])+'</h4><div class="fs-opts">'+q[1].map(function(o,j){
      var c='';if(a!==undefined){if(j===q[2])c=' right';else if(j===a)c=' wrong'}
      return '<button type="button" class="fs-opt'+c+'" data-q="'+i+'" data-a="'+j+'"'+(a!==undefined?' disabled':'')+'>'+esc(o)+'</button>'}).join('')+'</div>'+
      (a!==undefined?'<p class="fs-ex">'+(a===q[2]?'Rätt! ':'Inte riktigt. ')+esc(q[3])+'</p>':'')+'</div>';
  });
  var n=Object.keys(state.quiz).length,ok=Object.keys(state.quiz).filter(function(k){return state.quiz[k]===QUIZ[k][2]}).length;
  h+='<div class="fs-score"><span>Resultat: <b>'+ok+' / '+QUIZ.length+'</b></span><button type="button" class="fs-btn ghost" data-act="reset">Gör om quizet</button></div>';
  if(n===QUIZ.length&&ok>=QUIZ.length-2){
    h+='<div class="fs-cert"><span class="fs-lvl">UBSS Funktionärsskola</span><h4>Redo för första passet!</h4><p>Du har koll på grunderna. Resten lär du dig på funktionärsmötet – och de erfarna funktionärerna hjälper dig gärna.</p><a class="fs-btn" href="'+FORM+'">Anmäl dig som funktionär</a></div>';
  }else if(n===QUIZ.length){
    h+='<p class="fs-ex">Läs igenom rollerna en gång till och gör om quizet – du är nästan där.</p>';
  }
  $('.fs-quiz').innerHTML=h;
}
function render(){prog();tabs();panel();quiz()}

/* ---------- Tidtagningsspel ---------- */
var g={phase:'idle',signal:0,t0:0,touch:0,dur:0,raf:0,timer:0};
var sw=$('.fs-swim'),fl=$('.fs-flash'),tm=$('.fs-time'),bt=$('[data-g]'),rs=$('.fs-res'),pool=$('.fs-pool');
function fmt(ms){return (ms/1000).toFixed(2).replace('.',',')}
function anim(){
  var now=performance.now();
  if(g.signal&&now>=g.signal){
    var p=Math.min(1,(now-g.signal)/g.dur),W=pool.clientWidth-8-52;
    sw.style.transform='translateX('+(p*W)+'px)';
    if(p>=1&&!g.touch)g.touch=g.signal+g.dur;
  }
  if(g.t0)tm.textContent=fmt(now-g.t0);
  if(g.phase!=='idle'&&g.phase!=='done')g.raf=requestAnimationFrame(anim);
}
function gameClick(){
  var now=performance.now();
  if(g.phase==='idle'||g.phase==='done'){
    g={phase:'wait',signal:0,t0:0,touch:0,dur:3200+Math.random()*1800,raf:0};
    sw.style.transform='translateX(0)';tm.textContent='0,00';rs.textContent='Vänta på blixten …';bt.textContent='Starta klockan';
    var delay=1200+Math.random()*1800;
    g.timer=setTimeout(function(){g.signal=performance.now();fl.classList.add('on');setTimeout(function(){fl.classList.remove('on')},140)},delay);
    g.raf=requestAnimationFrame(anim);return;
  }
  if(g.phase==='wait'){
    if(!g.signal){clearTimeout(g.timer);cancelAnimationFrame(g.raf);g.phase='done';rs.textContent='Tjuvstart! Klockan ska startas på signalen – inte före. Försök igen.';bt.textContent='Försök igen';return}
    g.t0=now;g.phase='run';bt.textContent='Stoppa klockan';return;
  }
  if(g.phase==='run'){
    var mine=now-g.t0,real=g.dur,diff=mine-real;g.phase='done';cancelAnimationFrame(g.raf);
    sw.style.transform='translateX('+(pool.clientWidth-8-52)+'px)';tm.textContent=fmt(mine);
    var d=Math.abs(diff)/1000,verdict=d<=0.1?'Riktigt bra!':d<=0.25?'Bra – tidtagare brukar ligga inom några tiondelar.':'Öva lite till – titta på väggen, inte på klockan.';
    if(!g.touch&&diff<0)verdict='Du stoppade före simmaren nådde väggen. '+verdict;
    rs.textContent='Riktig tid '+fmt(real)+' s · din tid '+fmt(mine)+' s · skillnad '+(diff>=0?'+':'−')+fmt(Math.abs(diff))+' s. '+verdict;
    bt.textContent='Ett heat till';
  }
}

/* ---------- Händelser ---------- */
root.addEventListener('click',function(e){
  var t=e.target.closest('[data-r]');if(t){cur=t.dataset.r;tabs();panel();return}
  var r=e.target.closest('[data-read]');if(r){var id=r.dataset.read;state.read[id]=!state.read[id];if(!state.read[id])delete state.read[id];save();prog();tabs();panel();return}
  var o=e.target.closest('[data-q]');if(o){state.quiz[o.dataset.q]=+o.dataset.a;save();prog();quiz();return}
  var a=e.target.closest('[data-act=reset]');if(a){state.quiz={};save();prog();quiz();return}
  if(e.target.closest('[data-g]'))gameClick();
});
root.addEventListener('keydown',function(e){
  if(e.target.getAttribute('role')!=='tab')return;
  var i=ROLES.findIndex(function(r){return r.id===cur});
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();i=(i+(e.key==='ArrowRight'?1:ROLES.length-1))%ROLES.length;cur=ROLES[i].id;tabs();panel();root.querySelector('[data-r="'+cur+'"]').focus()}
});
render();
})();
