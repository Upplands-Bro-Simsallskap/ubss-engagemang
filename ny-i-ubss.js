/* UBSS "Ny i UBSS" – guide för nya familjer. Inbäddad version för ubss.net (Svenskalag, "Text & egen HTML").
   Klistra in i ett stycke:
     <div id="ubss-ny"></div>
     <script src="https://cdn.jsdelivr.net/gh/Upplands-Bro-Simsallskap/ubss-engagemang@main/ny-i-ubss.js"></script>
   Allt innehåll bygger på uppgifter som klubben själv publicerat på ubss.net (källa anges per avsnitt).
   Samlar inga personuppgifter. Avbockad packlista sparas bara i besökarens webbläsare. */
(function(){
var root=document.getElementById('ubss-ny');
if(!root||root.dataset.ready)return;root.dataset.ready='1';

var U='https://www.ubss.net';
var L={
 ko:U+'/upplands-brosimsallskap/formular/bli-medlem-i-ubss/2266',
 tranare:U+'/upplands-brosimsallskap/formular/intressanmalan-for-tranare-ledare/16842',
 engagemang:U+'/upplands-brosimsallskap/formular/engagemangsregistrering/24686',
 om:U+'/sida/123984/om-foreningen',
 medlem:U+'/sida/28636/medlemskap',
 tavling:U+'/sida/53825/tavlingar',
 regler:U+'/nyheter/2396721/forhallningsregler-under-traningen-for-simmare-och-medfoljande-foraldrar',
 viktigt:U+'/nyheter/2420637/viktig-information-till-foraldrar',
 simlek:U+'/upplands-brosimsallskap-simleksgrupper',
 parasim:U+'/upplands-brosimsallskap-parasimlekgrupp',
 klader:'https://www.lane4.se/klubbar/upplands-bro-ss/',
 kontakt:U+'/kontakt',
 fb:'https://fb.me/1UBSS',
 ig:'https://www.instagram.com/ubss_simklubb'
};
function src(name,url){return '<p class="ny-src">Källa: <a href="'+url+'">'+name+'</a> på ubss.net</p>'}

/* ---------- Innehåll ---------- */
var STEPS=[
 {t:'Ställ dig i kö',s:'Anmäl intresse för köplats',b:
  '<p>Alla nya simmare börjar med en intresseanmälan till köplats. Barn som står i kö bjuds sedan in till uppsim.</p>'+
  '<ul><li>Barnet behöver inte kunna simma eller doppa huvudet – men ska ha viss vattenvana. Simlekis startar för barn som har eller ska fylla 5 år.</li>'+
  '<li>Har barnet simmat i en annan förening, eller hos oss tidigare? Mejla köansvarig.</li>'+
  '<li>Klubben har just nu inga kurser för vuxna, men man kan stå i kö upp till 25 års ålder.</li></ul>'+
  '<p class="ny-acts"><a class="ny-btn" href="'+L.ko+'">Intresseanmälan till köplats</a></p>'+
  '<p>Frågor om kön: <b>koansvarig@ubss.net</b></p>'+src('Medlemskap',L.medlem)+src('Simleksgrupper',L.simlek)+src('Hösttermin 2025',U+'/nyheter/2379897/hosttermin-2025')},
 {t:'Välkommen till första terminen',s:'Kallelse, tider och passerkort',b:
  '<ul><li>Kallelser och information kommer i appen <b>Svenskalag</b> eller via mejl – ladda gärna ner appen.</li>'+
  '<li>Träningstiderna kan ändras mellan terminer, eftersom barnet kan flyttas till en ny grupp med andra tider.</li>'+
  '<li>För att komma in i simhallen behövs ett passerkort (deposition, se avgifter nedan).</li>'+
  '<li>Avgifterna faktureras terminsvis via mejl – kontrollera att rätt mejladress finns i registret.</li></ul>'+
  src('Medlemskap',L.medlem)+src('Terminstart',U+'/nyheter/2448301/terminstart-11-01-2026')},
 {t:'Träningsdagen',s:'Det här gäller i simhallen',b:'RULES'},
 {t:'Simlinjen',s:'Från vattenlek till tävling',b:'LADDER'},
 {t:'Tävlingar',s:'Första klubbtävlingen och vidare',b:
  '<p>Så snart barnet klarar 25 meter i valfritt simsätt kan det vara med på klubbens interna tävlingar. Klubben arrangerar flera hemmatävlingar i Bro simhall varje år, och avslutar höstterminen med klubbmästerskap i december.</p>'+
  '<p>Hemmatävlingar som återkommit de senaste åren: Carolina af Ugglas (mars), Bro-/Bålsta-kampen (maj), Lars Frölander (september) och Klubbmästerskapet (december).</p>'+
  '<p>Varje tävling behöver många funktionärer – ett utmärkt sätt att vara på plats när ditt barn simmar.</p>'+src('Tävlingar',L.tavling)+src('Om föreningen',L.om)},
 {t:'Bli en del av klubben',s:'En aktiv förälder per familj',b:
  '<p>UBSS bygger helt på ideella krafter – tränare och ledare arbetar utan ersättning. Därför gäller <b>en aktiv förälder per familj</b>. Familjer där ingen förälder är aktiv betalar en extra terminsavgift på 750 kr per termin och barn.</p>'+
  '<ul><li><b>Hjälpledare:</b> du stöttar de erfarna tränarna vid poolkanten och lär dig efterhand. Du behöver inte vara proffssimmare.</li>'+
  '<li><b>Utbildning:</b> klubben bekostar utbildningar via Svenska Simförbundet, till exempel till simlärare eller tränare.</li>'+
  '<li><b>Funktionär:</b> grundutbildningen är en hel dag plus två praktikpass på tävlingar.</li></ul>'+
  '<p class="ny-acts"><a class="ny-btn" href="'+L.engagemang+'">Registrera föräldraengagemang</a><a class="ny-btn ghost" href="'+L.tranare+'">Intresse för att bli tränare</a></p>'+
  src('Om föreningen',L.om)+src('Föräldraengagemang','https://www.ubss.net/upplands-brosimsallskap-foraldraengagemang')}
];
var RULES=[
 ['Före träningen',['Gå på toa innan träningen börjar.','Duscha utan badkläder och tvätta hela kroppen och håret noga med tvål. Tvätta bort smink.','Barn som kommer tidigt väntar på den överenskomna samlingsplatsen tills tränaren är på plats.']],
 ['Säkerhet',['Det är strikt förbjudet att gå i vattnet före träningens start – tränarna har inget ansvar för barnen innan träningen börjar.','All form av bad före eller efter träningen är förbjuden, även i äventyrsbadet och i både lilla och stora bassängen.','Följ alltid tränarnas instruktioner.']],
 ['I simhallen',['Ingen mat eller dryck utom vatten i simhallen och omklädningsrummen under träningstid.','Städa efter dig – lämna inte tomma flaskor eller hårsnoddar i duschen.','Ta med baddräkt, badmössa, simglasögon och vattenflaska hem igen.']],
 ['För dig som förälder',['Bär lätta kläder i simhallen – t-shirt, shorts – och träningsskor, tofflor eller barfota.','Lämna ytterkläderna i omklädningsrummet. Kläder från andra miljöer kan föra in partiklar och bakterier i vattnet.','Föräldrar får inte bada, basta eller duscha under träningstiderna – de är till för simmarna och tränarna.']]
];
var PACK=['Baddräkt eller badbyxor','Badmössa','Simglasögon','Vattenflaska (bara vatten)','Tvål och schampo','Handduk','Passerkort'];
var LADDER=[
 {k:'Simlekis',a:'ca 4–7 år',f:'1 gång/vecka',w:'Lilla bassängen, senare mix med stora',lv:[['SL1','Grundläggande vattenvana: doppa huvudet, bubbla och glida.'],['SL2','Flyta utan hjälpmedel och hoppa från kanten.'],['SL3','Simma korta sträckor utan hjälpmedel och känna sig trygg på djupt vatten.']],m:'Baddaren (grön, blå, gul), Sköldpaddan, Pingvinen',x:'I snitt tar simlekis tre säsonger för den som börjar från början – vissa går snabbare, andra behöver mer tid.'},
 {k:'Teknikgrupper',a:'från ca 6 år',f:'1 och senare 2 gånger/vecka',w:'Stora bassängen',lv:[['Teknik 1','Grundteknik i frisim och ryggsim över 25 m samt fjärilskickar. Klubbtävlingar.'],['Teknik 2','Uthållighet och bröstsim. Dyk från startpall och vändningar. Klubbtävlingar och utvalda knattetävlingar.'],['Teknik 3','Alla fyra simsätten tekniskt bra och 100 m medley. Tävlingar internt och externt efter intresse.']],m:'Silverfisken, Guldfisken, Hajen och simsättsmärken',x:'Man flyttar upp hit när man är trygg på djupt vatten och kan simma 12,5 meter.'},
 {k:'Tävlingsgrupper',a:'ca 8 år och uppåt',f:'Flera gånger/vecka',w:'Stora bassängen',lv:[['E–D–C–B','Kondition, teknik och i de högre grupperna även styrketräning. Externa tävlingar – och för de som når nivån även SM och internationella tävlingar.']],m:'',x:'Gruppindelningen bygger främst på simtider och i viss mån ålder.'}
];
var FEES=[['Medlemsavgift, 1 barn/ungdom','350 kr/år'],['Medlemsavgift, familj','525 kr/år'],['Terminsavgift simlek','600 kr'],['Terminsavgift parasimlek','600 kr'],['Terminsavgift teknikgrupp','725 kr'],['Terminsavgift tävlingsgrupp B–E','850 kr'],['Passerkort, deposition','50 kr'],['Extra avgift om ingen förälder är aktiv','750 kr/termin och barn']];
var FAQ=[
 ['Måste mitt barn kunna simma för att börja?','Nej. Barnet ska ha viss vattenvana men behöver inte kunna simma eller doppa huvudet – det lär de sig genom plask och lek i simlekis.'],
 ['Var tränar ni?','I Bro simhall. Simlekis börjar i lilla bassängen, teknik- och tävlingsgrupper tränar i stora bassängen.'],
 ['Vilka simsätt lär sig barnen först?','Klubben följer Svenska Simförbundets "En svensk simlinje": först ryggsim och crawl (frisim), lite senare bröstsim och fjärilsim.'],
 ['Finns det simning för barn med funktionsnedsättning?','Ja, UBSS har en parasimlekgrupp där en förälder eller anhörig är med barnet i bassängen. Mejla info@ubss.net och berätta vem ni är och barnets ålder.'],
 ['Finns det kurser för vuxna?','Inte just nu, men man kan stå i kö upp till 25 års ålder.'],
 ['Var hittar jag klubbkläder?','Klubbkläderna beställs från Lane4. På flera plagg går det att lägga till namn – praktiskt i simhallen och på tävlingar.'],
 ['Mitt barn vill inte fortsätta nästa termin – vad gör jag?','Meddela någon av tränarna så snart som möjligt.'],
 ['Vem kontaktar jag?','Allmänna frågor: info@ubss.net. Kö och medlemskap: koansvarig@ubss.net. Styrelse och kontaktpersoner finns på kontaktsidan.']
];

/* ---------- Stil ---------- */
var S='#ubss-ny';
var css=`
${S}{--navy:#0f2451;--sky:#1b8fd0;--soft:#e8f3fc;--line:#cfe2f3;--muted:#4a6280;--ok:#16794a;font:15px/1.55 Roboto,Arial,sans-serif;color:#0f2451;margin:0 0 24px}
${S} *{box-sizing:border-box;min-width:0}
${S} h2,${S} h3,${S} h4{font-family:Inter,Roboto,Arial,sans-serif;color:inherit;margin:0;line-height:1.15;text-transform:none;letter-spacing:0}
${S} button,${S} input{font:inherit;color:inherit;line-height:normal;text-transform:none;margin:0}
${S} a{color:var(--sky)}
${S} :focus-visible{outline:3px solid var(--sky);outline-offset:2px}
${S} .ny-hero{background:var(--navy);color:#fff;border-radius:18px;padding:22px 20px;position:relative;overflow:hidden}
${S} .ny-hero:before{content:"";position:absolute;right:-40px;bottom:-60px;width:220px;height:220px;border-radius:50%;background:radial-gradient(circle,rgba(111,199,242,.35),transparent 70%)}
${S} .ny-hero>*{position:relative}
${S} .ny-hero h2{font-size:26px;font-weight:800;color:#fff}
${S} .ny-hero p{margin:10px 0 0;color:#dcecfa}
${S} .ny-facts{display:flex;flex-wrap:wrap;gap:8px 22px;margin-top:14px;font-size:13px;color:#bfe0f8}
${S} .ny-facts b{display:block;font:800 22px/1 Inter,sans-serif;color:#fff}
${S} .ny-path{list-style:none;margin:18px 0 0;padding:0;position:relative}
${S} .ny-path:before{content:"";position:absolute;left:19px;top:20px;bottom:20px;width:2px;background:var(--line)}
${S} .ny-step{position:relative;margin-bottom:8px}
${S} .ny-head{display:grid;grid-template-columns:40px minmax(0,1fr) 24px;gap:12px;align-items:center;width:100%;text-align:left;background:none;border:0;padding:6px 0;cursor:pointer}
${S} .ny-num{width:40px;height:40px;border-radius:50%;background:#fff;border:2px solid var(--navy);display:grid;place-items:center;font:800 16px Inter,sans-serif;color:var(--navy);position:relative;z-index:1}
${S} .ny-step.open .ny-num{background:var(--navy);color:#fff}
${S} .ny-tt{display:block;font:700 18px/1.2 Inter,sans-serif}
${S} .ny-sub{display:block;font-size:13px;color:var(--muted)}
${S} .ny-chev{width:20px;height:20px;stroke:var(--sky);fill:none;stroke-width:2.5;transition:transform .2s}
${S} .ny-step.open .ny-chev{transform:rotate(90deg)}
${S} .ny-body{margin:6px 0 14px 52px;background:#fff;border:1.5px solid var(--line);border-radius:14px;padding:14px 16px}
${S} .ny-body p{margin:0 0 10px}
${S} .ny-body ul{margin:0 0 10px;padding-left:20px}
${S} .ny-body li{margin:4px 0}
${S} .ny-src{font-size:12px;color:var(--muted);margin:6px 0 0!important}
${S} .ny-acts{display:flex;flex-wrap:wrap;gap:8px}
${S} .ny-btn{display:inline-flex;align-items:center;min-height:42px;padding:8px 18px;border-radius:99px;border:1.5px solid var(--navy);background:var(--navy);color:#fff!important;font-weight:600;text-decoration:none;font-size:14px}
${S} .ny-btn.ghost{background:#fff;color:var(--navy)!important;border-color:var(--line)}
${S} .ny-rule h4{font-size:14px;color:var(--sky);margin:12px 0 4px}
${S} .ny-rule h4:first-child{margin-top:0}
${S} .ny-pack{margin-top:12px;background:var(--soft);border-radius:12px;padding:12px}
${S} .ny-pack h4{font-size:15px;margin-bottom:6px}
${S} .ny-pack label{display:flex;align-items:center;gap:10px;min-height:36px;cursor:pointer}
${S} .ny-pack input{width:20px;height:20px;accent-color:var(--navy)}
${S} .ny-pack label.done span{text-decoration:line-through;color:var(--muted)}
${S} .ny-lad{display:grid;gap:10px}
${S} .ny-lvl{border-radius:12px;border:1.5px solid var(--line);overflow:hidden}
${S} .ny-lvl header{background:var(--soft);padding:10px 12px;display:flex;flex-wrap:wrap;gap:4px 12px;align-items:baseline}
${S} .ny-lvl header b{font:800 17px Inter,sans-serif}
${S} .ny-lvl header span{font-size:13px;color:var(--muted)}
${S} .ny-lvl dl{margin:0;padding:10px 12px;display:grid;grid-template-columns:auto minmax(0,1fr);gap:6px 10px}
${S} .ny-lvl dt{font-weight:700;color:var(--sky);white-space:nowrap}
${S} .ny-lvl dd{margin:0}
${S} .ny-lvl footer{padding:0 12px 10px;font-size:13px;color:var(--muted)}
${S} .ny-arrow{text-align:center;color:var(--sky);font-size:18px;line-height:1}
${S} .ny-sec{margin-top:22px}
${S} .ny-sec>h3{font-size:20px;margin-bottom:10px}
${S} .ny-fees{width:100%;border-collapse:collapse;font-size:14px}
${S} .ny-fees td{padding:9px 4px;border-bottom:1px solid var(--line);vertical-align:top}
${S} .ny-fees td:last-child{text-align:right;white-space:nowrap;font-weight:700}
${S} .ny-fees tr:last-child td{color:#8a3b00}
${S} details.ny-q{border-bottom:1.5px solid var(--line)}
${S} details.ny-q summary{cursor:pointer;list-style:none;padding:12px 2px;font-weight:700;display:flex;justify-content:space-between;gap:10px}
${S} details.ny-q summary::-webkit-details-marker{display:none}
${S} details.ny-q summary:after{content:"+";color:var(--sky);font-size:20px;line-height:1}
${S} details.ny-q[open] summary:after{content:"–"}
${S} details.ny-q p{margin:0 0 12px;color:var(--muted)}
${S} .ny-contact{background:var(--navy);color:#fff;border-radius:16px;padding:16px;display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;font-size:14px}
${S} .ny-contact span{display:block;font-size:12px;color:#9fd3f7}
${S} .ny-contact a{color:#fff}
${S} .ny-note{font-size:12px;color:var(--muted);margin-top:14px}
@media(prefers-reduced-motion:reduce){${S} *{transition:none!important}}
`;
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var KEY='ubss-ny-pack-v1',packed={};try{packed=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(packed))}catch(e){}}
var CHEV='<svg class="ny-chev" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>';

function rulesHtml(){
  return '<div class="ny-rule">'+RULES.map(function(g){return '<h4>'+esc(g[0])+'</h4><ul>'+g[1].map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>'}).join('')+'</div>'+
  '<div class="ny-pack"><h4>Packlista – bocka av</h4>'+PACK.map(function(p,i){return '<label'+(packed[i]?' class="done"':'')+'><input type="checkbox" data-pack="'+i+'"'+(packed[i]?' checked':'')+'><span>'+esc(p)+'</span></label>'}).join('')+'</div>'+
  src('Förhållningsregler under träningen',L.regler)+src('Viktig information till föräldrar',L.viktigt);
}
function ladderHtml(){
  return '<p>UBSS följer Svenska Simförbundets program <b>"En svensk simlinje"</b> – barnen tränar stegvis och tar simmärken som kvitto på framstegen.</p><div class="ny-lad">'+
  LADDER.map(function(l,i){return (i?'<div class="ny-arrow" aria-hidden="true">↓</div>':'')+'<div class="ny-lvl"><header><b>'+esc(l.k)+'</b><span>'+esc(l.a)+' · '+esc(l.f)+' · '+esc(l.w)+'</span></header><dl>'+
    l.lv.map(function(v){return '<dt>'+esc(v[0])+'</dt><dd>'+esc(v[1])+'</dd>'}).join('')+'</dl><footer>'+esc(l.x)+(l.m?' Simmärken: '+esc(l.m)+'.':'')+'</footer></div>'}).join('')+
  '</div><p style="margin-top:10px">Parasimlek finns för barn med funktionsnedsättning – där är en förälder eller anhörig med i bassängen.</p>'+
  src('Om föreningen',L.om)+src('Simleksgrupper',L.simlek)+src('Parasimlek',L.parasim);
}

root.innerHTML=
'<div class="ny-hero"><h2>Ny i UBSS</h2><p>Välkommen till Upplands-Bro Simsällskap! Här är allt du som ny förälder behöver veta – från köplats till första tävlingen.</p>'+
'<div class="ny-facts"><div><b>ca 130</b>aktiva simmare</div><div><b>5–20</b>år</div><div><b>Bro</b>simhall</div></div></div>'+
'<ol class="ny-path">'+STEPS.map(function(s,i){
  var body=s.b==='RULES'?rulesHtml():s.b==='LADDER'?ladderHtml():s.b;
  return '<li class="ny-step'+(i===0?' open':'')+'"><button type="button" class="ny-head" aria-expanded="'+(i===0)+'" aria-controls="ubss-ny-b'+i+'"><span class="ny-num">'+(i+1)+'</span><span><span class="ny-tt">'+esc(s.t)+'</span><span class="ny-sub">'+esc(s.s)+'</span></span>'+CHEV+'</button>'+
  '<div class="ny-body" id="ubss-ny-b'+i+'"'+(i===0?'':' hidden')+'>'+body+'</div></li>'}).join('')+'</ol>'+
'<div class="ny-sec"><h3>Avgifter</h3><table class="ny-fees"><tbody>'+FEES.map(function(f){return '<tr><td>'+esc(f[0])+'</td><td>'+esc(f[1])+'</td></tr>'}).join('')+'</tbody></table>'+
'<p class="ny-note">Medlemsavgiften betalas per år och terminsavgiften per termin. Familjemedlemskap gäller när flera i familjen är aktiva – simmare, tränare eller i styrelsen. Depositionen för passerkortet betalas tillbaka på begäran när kortet lämnas in.</p>'+src('Medlemskap',L.medlem)+'</div>'+
'<div class="ny-sec"><h3>Vanliga frågor</h3>'+FAQ.map(function(q){return '<details class="ny-q"><summary>'+esc(q[0])+'</summary><p>'+esc(q[1])+'</p></details>'}).join('')+'</div>'+
'<div class="ny-sec"><h3>Kontakt</h3><div class="ny-contact">'+
'<div><span>Allmänna frågor</span>info@ubss.net</div><div><span>Kö och medlemskap</span>koansvarig@ubss.net</div>'+
'<div><span>Styrelse och kontaktpersoner</span><a href="'+L.kontakt+'">ubss.net/kontakt</a></div>'+
'<div><span>Följ oss</span><a href="'+L.fb+'">Facebook</a> · <a href="'+L.ig+'">Instagram</a></div></div>'+
'<p class="ny-note">Uppgifterna är hämtade från ubss.net. Avgifter och regler kan ändras – kontakta styrelsen om något inte stämmer.</p></div>';

root.addEventListener('click',function(e){
  var h=e.target.closest('.ny-head');if(!h)return;
  var li=h.parentElement,open=!li.classList.contains('open');
  li.classList.toggle('open',open);h.setAttribute('aria-expanded',open);li.querySelector('.ny-body').hidden=!open;
});
root.addEventListener('change',function(e){
  var c=e.target.closest('[data-pack]');if(!c)return;
  if(c.checked)packed[c.dataset.pack]=1;else delete packed[c.dataset.pack];save();
  c.parentElement.classList.toggle('done',c.checked);
});
})();
