{
const $=i=>document.getElementById(i), KEY='dominion1';
const byName=Object.fromEntries(CARDS.map(c=>[c.name,c]));
let s={mode:'combo',sets:Object.keys(SETS),ed:{basis:2,intrige:2,zeilen:2},attacks:true,players:2,game:[],lock:[],combo:null,shelters:false,explain:true,fav:[]};
try{Object.assign(s,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{}
if(!s.v2){s.v2=1;s.shelters=false}
const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(s))}catch{}};
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pool=()=>CARDS.filter(c=>s.sets.includes(c.set)&&(!c.ed||c.ed===s.ed[c.set])&&(s.attacks||!c.roles.includes('a')));
const score=g=>{const n=r=>g.filter(c=>c.roles.includes(r)).length, cheap=g.filter(c=>c.cost<=3).length, dear=g.filter(c=>c.cost>=5).length;
  return 'vdtb'.split('').reduce((x,r)=>x+Math.min(n(r),1)*3,0)+(cheap>=2)*2+(dear>=2)*2-Math.max(0,dear-5)-Math.max(0,n('a')-2)*2-Math.max(0,n('p')-2)};
function fill(base,p){const rest=p.filter(c=>!base.includes(c));let best=null,bs=-99;
  for(let i=0;i<(s.mode==='random'?1:80);i++){const g=[...base,...shuffle(rest).slice(0,Math.max(0,10-base.length))],v=score(g);if(v>bs){bs=v;best=g}}return best}
function make(){const p=pool(), names=p.map(c=>c.name);
  const locked=s.lock.filter(n=>names.includes(n)).map(n=>byName[n]);s.lock=locked.map(c=>c.name);
  let base=locked,combo=null;
  if(s.mode==='combo'){const fits=COMBOS.filter(c=>c.cards.every(n=>names.includes(n))&&new Set([...c.cards,...s.lock]).size<=10);
    const fresh=fits.filter(c=>c.name!==s.combo);combo=shuffle(fresh.length?fresh:fits)[0]||null;
    if(combo)base=[...new Set([...locked,...combo.cards.map(n=>byName[n])])]}
  if(s.mode==='official'){
    let fits=OFFICIAL.filter(o=>o.cards.every(n=>names.includes(n)));
    const keep=fits.filter(o=>s.lock.every(n=>o.cards.includes(n)));if(keep.length)fits=keep;else if(fits.length)s.lock=[];
    const fresh=fits.filter(o=>o.id!==s.combo),o=shuffle(fresh.length?fresh:fits)[0];
    if(o){Object.assign(s,{game:o.cards,combo:o.id,shelters:o.shelters});return draw()}}
  if(STYLES[s.mode]){base=[...locked];for(const [is,n] of STYLES[s.mode].need){
    const more=shuffle(p.filter(c=>is(c)&&!base.includes(c))).slice(0,Math.max(0,n-base.filter(is).length));base=[...base,...more].slice(0,Math.max(10,locked.length))}}
  s.game=fill(base,p).map(c=>c.name);s.combo=combo&&combo.name;
  s.shelters=false;draw()}
function swap(name){const p=pool().filter(c=>!s.game.includes(c.name));if(!p.length)return;
  const rest=s.game.filter(n=>n!==name).map(n=>byName[n]);
  const top=shuffle(p).slice(0,s.mode==='random'?1:6).sort((a,b)=>score([...rest,b])-score([...rest,a]))[0];
  s.game=s.game.map(n=>n===name?top.name:n);s.lock=s.lock.filter(n=>n!==name);draw()}
const SOORT={Vloek:'Kost je 1 punt aan het eind. Je krijgt hem door een kaart van een ander.',Ruïne:'Zwakke actiekaarten die je deck vervuilen.',Onderdak:'Startkaarten in plaats van Landgoederen. Ze liggen niet in de voorraad.',Actie:'Speel je in je actiefase. Je mag er 1 per beurt spelen, plus 1 voor elke +1 actie.',Geld:'Speel je in je koopfase, zo veel als je wilt.',Overwinning:'Telt alleen aan het eind, voor punten.',Aanval:'Hindert de andere spelers. Reacties zoals Slotgracht kunnen helpen.',Reactie:'Mag je ook uit je hand gebruiken op het moment dat op de kaart staat.',Duurzaam:'Werkt ook in je volgende beurt en blijft zo lang liggen.',Plunderaar:'Brengt Ruïnes in het spel.',Ridder:'Elke Ridder is anders. Alleen de bovenste is te koop.',Bevel:'Speelt een andere kaart, die zelf op zijn plek blijft.'};
const ROLE={v:'extra acties',d:'trekken',t:'opruimen',b:'extra koop',a:'aanval',p:'punten'};
// Alleen wat dit spel echt nodig heeft, met de kaart die erom vraagt.
const DARK=()=>s.game.some(n=>byName[n].set==='donker');
const needed=()=>Object.entries(NEEDS).map(([x,by])=>[x,by.filter(n=>s.game.includes(n))]).filter(r=>r[1].length);
function setup(){const g=s.game,n=s.players,has=c=>g.includes(c),o=[],vp=n===2?8:12;
  o.push(`${n<=4?vp:n*3} Provincies, ${vp} Hertogdommen en ${vp} Landgoederen.`,'Koper, Zilver en Goud.');
  const amount={'Vloek':(n-1)*10+' Vloeken','Ruïnes':(n-1)*10+' Ruïnes, geschud, bovenste open','Buit':'De stapel Buit, naast de voorraad','Krankzinnige':'De Krankzinnigen, naast de voorraad','Huurling':'De Huurlingen, naast de voorraad'};
  const need=needed();for(const [x,by] of need)o.push(`${amount[x]} (voor ${by.join(', ')}).`);
  if(!need.some(r=>r[0]==='Vloek'))o.push('Vloeken kunnen in de doos blijven: geen kaart deelt ze uit.');
  const pv=g.filter(c=>byName[c].roles.includes('p'));if(pv.length)o.push(`${vp} kaarten van ${pv.join(' en ')}. Van de andere stapels 10.`);
  if(has('Ratten'))o.push('Alle 20 Ratten.');
  if(has('Ridders'))o.push('De 10 Ridders, geschud. Alleen de bovenste ligt open.');
  const m=['Eiland','Inheems Dorp','Piratenschip'].filter(has);if(m.length)o.push(`De speelborden voor ${m.join(' en ')}.`);
  if(has('Embargo'))o.push('De embargofiches.');
  if(has('Piratenschip'))o.push('De muntfiches.');
  if(n>4)o.push('Met 5 of 6 spelers heb je extra Koper en Provincies nodig, bijvoorbeeld uit een tweede doos.');
  o.push(s.shelters&&DARK()?'Iedereen begint met 7 Koper, Hutje, Necropolis en Verwilderd Landgoed.':'Iedereen begint met 7 Koper en 3 Landgoederen.');
  return o}
const slug=n=>n.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-');
const pic=c=>`<span class="coin">${c.cost}</span>`;
const link=c=>`<a class="wiki" href="${wiki(c.name)}" target="_blank" rel="noopener">Bekijk de echte kaart (${EN[c.name]})</a>`;
const kinds=c=>c.types||typesOf(c.name), short=c=>c.text||UITLEG[c.name];
const chips=c=>`<span class="ty">${kinds(c).map(t=>`<i class="${t}">${t}</i>`).join('')}</span>`;
const list=c=>`<ul>${DETAILS[c.name].map(t=>`<li>${t}</li>`).join('')}</ul>`;
const ALL=[...CARDS,...EXTRA], byAll=Object.fromEntries(ALL.map(c=>[c.name,c]));
const article=c=>`<article class="card dc" style="${frame(kinds(c))}" id="k-${slug(c.name)}"><div class="top">${pic(c)}<div><h3>${c.name}</h3>${doos(c.set)}${chips(c)}</div>${emblem(kinds(c),c.roles)}</div>${bonus(c)}<p>${short(c)}</p>${list(c)}${link(c)}</article>`;
const dl=rows=>rows.map(([t,d])=>`<dt>${t}</dt><dd>${d}</dd>`).join('');
function drawGame(){
  $('gTitle').textContent=$('title').textContent;$('gWhy').textContent=$('why').textContent;
  $('boxes').innerHTML=Object.keys(SETS).map(k=>[k,s.game.filter(n=>byName[n].set===k).length]).filter(r=>r[1]).map(([k,n])=>doos(k,': '+n)).join('');
  $('setup').innerHTML=setup().map(t=>`<li>${t}</li>`).join('');
  const sh=$('shelter');sh.hidden=!DARK();
  if(DARK()){const p=document.createElement('p');p.textContent='Onderdak mag bij Donkere Middeleeuwen, maar is nooit nodig.';sh.replaceChildren(p,btn('Met Onderdak spelen',s.shelters,()=>{s.shelters=!s.shelters;draw()}))}
  const cards=s.game.map(n=>byName[n]).sort((a,b)=>a.cost-b.cost||a.name.localeCompare(b.name,'nl'));
  const extra=[...needed().map(r=>r[0]),...(s.shelters&&DARK()?['Hutje','Necropolis','Verwilderd Landgoed']:[])].map(n=>byAll[n]);
  $('gCards').innerHTML=cards.map(article).join('');$('gExtra').innerHTML=extra.map(article).join('');$('gExtraBox').hidden=!extra.length;
  const go=(t,id)=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>$(id).scrollIntoView();return b};
  $('jump').replaceChildren(...[...cards,...extra].map(c=>go(c.name,'k-'+slug(c.name))),go('Regels','gRules'),go('Basisregels','gBasis'));
  const rules=REGELS.map(([on,t,d])=>[t,d,on.filter(n=>s.game.includes(n))]).filter(r=>r[2].length&&!['Ruïnes','Buit','Huurling'].includes(r[0])).map(([t,d,x])=>[t,d+x.join(', ')+'.']);
  const kindsHere=new Set([...cards,...extra].flatMap(kinds));
  rules.push(...Object.keys(SOORT).filter(t=>kindsHere.has(t)).map(t=>['Soort: '+t,SOORT[t]]));
  $('ruleList').innerHTML=dl(rules);$('basisList').innerHTML=dl(BASIS)}
// Kaarten bekijken
const plain=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function drawGrid(){
  const q=plain($('q').value.trim()),set=$('fSet').value,ty=$('fType').value,cost=$('fSort').value==='cost',own=new Set(pool().map(c=>c.name));
  const hit=ALL.filter(c=>(!set||(set==='own'?c.extra||own.has(c.name):c.set===set))&&(!ty||kinds(c).includes(ty))&&(!q||plain(c.name+' '+short(c)+' '+DETAILS[c.name].join(' ')).includes(q)))
    .sort((a,b)=>(q?plain(b.name).includes(q)-plain(a.name).includes(q):0)||(cost?a.cost-b.cost:0)||a.name.localeCompare(b.name,'nl'));
  $('count').textContent=hit.length===1?'1 kaart':hit.length+' kaarten';
  $('grid').innerHTML=hit.map(c=>`<button class="dc" style="${frame(kinds(c))}" data-n="${c.name}"><b>${c.name}</b>${doos(c.set)}<span class="art">${emblem(kinds(c),c.roles)}</span>${bonus(c)}<span class="low">${pic(c)}${chips(c)}</span></button>`).join('')}
function show(c){
  const ed=c.ed?` · alleen ${c.ed}e editie`:'';
  $('dlg').style.cssText=frame(kinds(c));
  $('dBody').innerHTML=`<div class="art">${emblem(kinds(c),c.roles)}</div><div class="in"><h2 id="dName">${c.name}</h2>${doos(c.set)}${chips(c)}<small>Kost ${c.cost}${ed}</small>${bonus(c)}<p>${short(c)}</p>${list(c)}${link(c)}</div>`;
  const b=[btn('Sluit',false,()=>$('dlg').close())];
  if(pool().includes(c)&&!s.game.includes(c.name)){const free=s.game.filter(n=>!s.lock.includes(n));
    if(free.length){const a=btn('Zet in mijn spel',false,()=>{const out=shuffle(free)[0];s.game=s.game.map(n=>n===out?c.name:n);s.lock=[...s.lock,c.name];draw();a.replaceWith(Object.assign(document.createElement('span'),{textContent:`Toegevoegd in plaats van ${out}.`}))});a.className='add';b.unshift(a)}}
  $('dBtns').replaceChildren(...b);if(!$('dlg').open)$('dlg').showModal();$('dlg').scrollTop=0}
const btn=(t,on,f)=>{const b=document.createElement('button');b.textContent=t;b.setAttribute('aria-pressed',on);b.onclick=f;return b};
function draw(){
  $('mode').replaceChildren(...[['combo','Combinatie'],['official','Uit de spelregels'],...Object.entries(STYLES).map(([k,v])=>[k,v.label]),['balance','Gebalanceerd'],['random','Willekeurig']].map(([k,t])=>btn(t,s.mode===k,()=>{s.mode=k;if(k==='attack')s.attacks=true;make()})));
  const c=COMBOS.find(c=>c.name===s.combo)||OFFICIAL.find(o=>o.id===s.combo),st=STYLES[s.mode],ok=c&&c.cards.every(n=>s.game.includes(n));
  $('title').textContent=ok?c.name:st?st.label:s.mode==='random'?'Willekeurig spel':'Gebalanceerd spel';
  $('why').textContent=ok?c.why||'Een aanbevolen set van 10 kaarten uit de spelregels.':st?st.why:s.mode==='random'?'Tien kaarten, puur op geluk.':'Een mix van goedkoop en duur, met zo veel mogelijk extra acties, trekken, opruimen en een extra koop.';
  $('cards').replaceChildren(...s.game.map(n=>byName[n]).sort((a,b)=>a.cost-b.cost||a.name.localeCompare(b.name,'nl')).map(c=>{
    const li=document.createElement('li'),k=s.lock.includes(c.name);li.className=k?'lock':'';li.style.cssText=frame(kinds(c));
    const inf=[...[...c.roles].filter(r=>!'apvdb'.includes(r)).map(r=>ROLE[r]),k&&'vastgehouden'].filter(Boolean).join(' · ');
    li.innerHTML=`<button class="pick" aria-pressed="${k}">${pic(c)}<span class="txt"><b>${c.name}</b>${doos(c.set)}${chips(c)}${bonus(c)}${inf?`<small>${inf}</small>`:''}${s.explain?`<p>${UITLEG[c.name]}</p>`:''}</span></button><button class="swap" aria-label="Wissel ${c.name}">Wissel</button>`;
    li.firstChild.onclick=()=>{s.lock=k?s.lock.filter(x=>x!==c.name):[...s.lock,c.name];draw()};
    li.lastChild.onclick=()=>swap(c.name);return li}));
  $('exp').replaceChildren(btn('Uitleg bij kaarten',s.explain,()=>{s.explain=!s.explain;draw()}));
  $('players').value=$('players2').value=s.players;
  drawGame();
  $('sets').replaceChildren(...Object.entries(SETS).map(([k,t])=>btn(t,s.sets.includes(k),()=>{const x=s.sets.includes(k)?s.sets.filter(y=>y!==k):[...s.sets,k];if(x.length){s.sets=x;make()}})));
  $('eds').replaceChildren(...['basis','intrige','zeilen'].map(k=>{const d=document.createElement('div');d.className='row';d.style.cssText='align-items:center;margin-bottom:8px';
    const l=document.createElement('span');l.textContent=SETS[k];l.style.flex='1 0 110px';d.append(l,...[1,2].map(e=>btn(e+'e editie',s.ed[k]===e,()=>{s.ed[k]=e;make()})));return d}));
  $('att').replaceChildren(btn('Met aanvallen',s.attacks,()=>{s.attacks=true;make()}),btn('Zonder aanvallen',!s.attacks,()=>{s.attacks=false;if(s.mode==='attack')s.mode='combo';make()}));
  const saved=s.fav.some(f=>f.game.join()===s.game.join());$('save').textContent=saved?'Bewaard':'Bewaar';
  $('fav').replaceChildren(...(s.fav.length?s.fav.flatMap((f,i)=>[btn(`${f.title}: ${f.game.join(', ')}`,false,()=>{Object.assign(s,{game:f.game,combo:f.combo,shelters:f.shelters,lock:[]});draw();scrollTo(0,0)}),btn('Verwijder',false,()=>{s.fav.splice(i,1);draw()})]):['Nog niets bewaard. Tik op Bewaar bij een spel dat je leuk vindt.']));
  store()}
$('go').onclick=()=>{make();scrollTo(0,0)};
$('save').onclick=()=>{if(!s.fav.some(f=>f.game.join()===s.game.join()))s.fav.unshift({title:$('title').textContent,game:s.game,combo:s.combo,shelters:s.shelters});draw()};
$('players').onchange=$('players2').onchange=e=>{s.players=+e.target.value;draw()};
$('play').onclick=()=>{location.hash='spel'};
$('fSet').innerHTML='<option value="">Alle dozen<option value="own">Mijn dozen en edities'+Object.entries(SETS).map(([k,t])=>`<option value="${k}">${t}`).join('');
$('fType').innerHTML='<option value="">Alle soorten'+[...new Set(ALL.flatMap(kinds))].map(t=>`<option>${t}`).join('');
for(const i of ['q','fSet','fType','fSort'])$(i).addEventListener('input',drawGrid);
$('grid').onclick=e=>{const b=e.target.closest('button');if(b)show(byAll[b.dataset.n])};
$('dlg').onclick=e=>{if(e.target===$('dlg'))$('dlg').close()};
const VIEWS=['kiezen','spel','kaarten'];
function route(){const v=VIEWS.includes(location.hash.slice(1))?location.hash.slice(1):'kiezen';
  if($('dlg').open)$('dlg').close();
  for(const x of VIEWS)$(x).hidden=x!==v;
  document.querySelectorAll('#nav a').forEach(a=>a.hash==='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  $('bar').hidden=v!=='kiezen';document.body.className=v==='kiezen'?'pick':'';
  if(v==='kaarten')drawGrid();scrollTo(0,0)}
addEventListener('hashchange',route);
s.game.length===10&&s.game.every(n=>byName[n])?draw():make();
// Installeren: Android geeft een echte installatievraag, iPhone alleen via het deelmenu.
let ask=null;const app=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
$('inst').hidden=!!app;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;$('how').textContent=''});
addEventListener('appinstalled',()=>{$('inst').hidden=true});
$('install').onclick=async()=>{
  if(ask){const e=ask;ask=null;e.prompt();await e.userChoice;return}
  const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  $('how').textContent=ios?'Open deze pagina in Safari, tik op de deelknop en kies "Zet op beginscherm".':'Open deze pagina in Chrome, tik rechtsboven op het menu met de drie puntjes en kies "App installeren" of "Toevoegen aan startscherm".'};
route();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
}