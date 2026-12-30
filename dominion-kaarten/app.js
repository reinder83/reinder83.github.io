{
const $=i=>document.getElementById(i), KEY='dominion1';
const byName=Object.fromEntries(CARDS.map(c=>[c.name,c]));
const ALL=[...CARDS,...EXTRA], byAll=Object.fromEntries(ALL.map(c=>[c.name,c]));
const kinds=c=>c.types||typesOf(c.name), short=c=>c.text||UITLEG[c.name], price=c=>c.cost+(c.debt||0);
let s={mode:'combo',off:[],attacks:true,useLands:true,players:2,game:[],lands:[],picks:{},lock:[],combo:null,shelters:false,colony:false,explain:true,fav:[]};
let old={};try{old=JSON.parse(localStorage.getItem(KEY)||'{}')}catch{}
Object.assign(s,old);if(!s.v2){s.v2=1;s.shelters=false}
const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(s))}catch{}};
// Mijn dozen: gedeeld met de doosmaker (my-sets.js). Eerst de keuze van voor de instellingen overnemen.
const idOf=Object.fromEntries(ALL_SETS.map(x=>[x.key,x.id]));
let mine=readMySets();
if(!mine){mine={};for(const {id,key} of ALL_SETS)if((old.sets||['basis','intrige','donker','zeilen']).includes(key))mine[id]=key==='donker'?3:+old.ed?.[key]||2;if(old.sets)writeMySets(mine)}
delete s.sets;delete s.ed;
const owned=()=>ALL_SETS.filter(x=>mine[x.id]), inBox=c=>(mine[idOf[c.set]]||0)&(c.ed||3);
const joins=c=>inBox(c)&&!s.off.includes(c.set);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pool=()=>CARDS.filter(c=>joins(c)&&(s.attacks||!c.roles.includes('a')));
const score=g=>{const n=r=>g.filter(c=>c.roles.includes(r)).length, cheap=g.filter(c=>price(c)<=3).length, dear=g.filter(c=>price(c)>=5).length;
  return 'vdtb'.split('').reduce((x,r)=>x+Math.min(n(r),1)*3,0)+(cheap>=2)*2+(dear>=2)*2-Math.max(0,dear-5)-Math.max(0,n('a')-2)*2-Math.max(0,n('p')-2)-(g.filter(c=>c.pot).length===1)*4};
function fill(base,p){const rest=p.filter(c=>!base.includes(c));let best=null,bs=-99;
  for(let i=0;i<(s.mode==='random'?1:80);i++){const g=[...base,...shuffle(rest).slice(0,Math.max(0,10-base.length))],v=score(g);if(v>bs){bs=v;best=g}}return best}
// Liggende kaarten: hooguit 2 naar keuze, plus een Bondgenoot of Profetie als een kaart daarom vraagt.
const VAST={Bondgenoot:'Liaison',Profetie:'Voorteken'}, group=c=>VAST[c.types[0]]?c.types[0]:'';
const landPool=g=>LANDS.filter(c=>joins(c)&&group(c)===g);
const rollLands=()=>s.useLands?shuffle(landPool('')).slice(0,1+(Math.random()<.5)).map(c=>c.name):[];
const active=()=>[...s.game,...s.lands,...Object.values(s.picks)].map(n=>byAll[n]);
function sync(){
  for(let i=0;i<2;i++){ // twee keer: een gekozen extra stapel kan zelf ook iets nodig hebben
    for(const [g,need] of Object.entries(VAST)){const wanted=active().some(c=>kinds(c).includes(need)),now=s.lands.filter(n=>group(byAll[n])===g);
      if(!wanted)s.lands=s.lands.filter(n=>!now.includes(n));
      else if(!now.length){const all=landPool(g).length?landPool(g):LANDS.filter(c=>group(c)===g);s.lands=[...s.lands,shuffle(all)[0].name]}}
    const picks={};
    for(const c of [...s.game,...s.lands].map(n=>byAll[n])){const k=KEUZE[c.en];if(!k)continue;const taken=Object.values(picks);
      const ok=x=>k[0](x)&&!taken.includes(x.name)&&s.game.includes(x.name)===k[1];
      const cur=byName[s.picks[c.name]];if(cur&&ok(cur)){picks[c.name]=cur.name;continue}
      const from=(k[1]?s.game.map(n=>byName[n]):pool()).filter(ok);if(from.length)picks[c.name]=shuffle(from)[0].name}
    s.picks=picks}}
function set(o){Object.assign(s,{lands:[],picks:{},shelters:false,colony:false},o);draw()}
function make(){const p=pool(), names=p.map(c=>c.name), has=new Set(names);
  if(p.length<10){s.game=[];s.lands=[];s.picks={};return draw()}
  const locked=s.lock.filter(n=>has.has(n)).map(n=>byName[n]);s.lock=locked.map(c=>c.name);
  let base=locked,combo=null;
  if(s.mode==='combo'){const fits=COMBOS.filter(c=>c.cards.every(n=>has.has(n))&&new Set([...c.cards,...s.lock]).size<=10);
    const fresh=fits.filter(c=>c.name!==s.combo);combo=shuffle(fresh.length?fresh:fits)[0]||null;
    if(combo)base=[...new Set([...locked,...combo.cards.map(n=>byName[n])])]}
  if(s.mode==='official'){
    let fits=OFFICIAL.filter(o=>o.cards.every(n=>has.has(n))&&(o.lands||[]).every(n=>joins(byAll[n])));
    const keep=fits.filter(o=>s.lock.every(n=>o.cards.includes(n)));if(keep.length)fits=keep;else if(fits.length)s.lock=[];
    const fresh=fits.filter(o=>o.id!==s.combo),o=shuffle(fresh.length?fresh:fits)[0];
    if(o)return set({game:o.cards,lands:o.lands||[],picks:{...o.picks},combo:o.id,shelters:o.shelters,colony:!!o.colony})}
  if(STYLES[s.mode]){base=[...locked];for(const [is,n] of STYLES[s.mode].need){
    const more=shuffle(p.filter(c=>is(c)&&!base.includes(c))).slice(0,Math.max(0,n-base.filter(is).length));base=[...base,...more].slice(0,Math.max(10,locked.length))}}
  set({game:fill(base,p).map(c=>c.name),combo:combo&&combo.name,lands:rollLands()})}
function swap(name){const p=pool().filter(c=>!s.game.includes(c.name));if(!p.length)return;
  const rest=s.game.filter(n=>n!==name).map(n=>byName[n]);
  const top=shuffle(p).slice(0,s.mode==='random'?1:6).sort((a,b)=>score([...rest,b])-score([...rest,a]))[0];
  s.game=s.game.map(n=>n===name?top.name:n);s.lock=s.lock.filter(n=>n!==name);draw()}
function swapLand(name){const p=landPool(group(byAll[name])).filter(c=>!s.lands.includes(c.name));if(!p.length)return;
  s.lands=s.lands.map(n=>n===name?shuffle(p)[0].name:n);draw()}
const SOORT={Vloek:'Kost je 1 punt aan het eind. Je krijgt hem door een kaart van een ander.',Ruïne:'Zwakke actiekaarten die je deck vervuilen.',Onderdak:'Startkaarten in plaats van Landgoederen. Ze liggen niet in de voorraad.',Actie:'Speel je in je actiefase. Je mag er 1 per beurt spelen, plus 1 voor elke +1 actie.',Geld:'Speel je in je koopfase, zo veel als je wilt.',Overwinning:'Telt alleen aan het eind, voor punten.',Aanval:'Hindert de andere spelers. Reacties zoals Slotgracht kunnen helpen.',Reactie:'Mag je ook uit je hand gebruiken op het moment dat op de kaart staat.',Duurzaam:'Werkt ook in je volgende beurt en blijft zo lang liggen.',Plunderaar:'Brengt Ruïnes in het spel.',Ridder:'Elke Ridder is anders. Alleen de bovenste is te koop.',Bevel:'Speelt een andere kaart, die zelf op zijn plek blijft.'};
Object.assign(SOORT,SOORT_UITLEG);
const ROLE={v:'extra acties',d:'trekken',t:'opruimen',b:'extra koop',a:'aanval',p:'punten'};
const inGame=k=>s.game.some(n=>byName[n].set===k), DARK=()=>inGame('donker'), RICH=()=>inGame('welvaart');
// Alleen wat dit spel echt nodig heeft, met de kaart die erom vraagt: [code, kaarten].
function needed(){const by=new Map(),add=(k,n)=>by.set(k,new Set([...(by.get(k)||[]),n]));
  for(const c of active())for(const k of codes(c)){add(k,c.name);
    for(const x of GROEPEN[k]?.ook||[])add(x,c.name);
    if(k.startsWith('H:'))for(const x of codes(byEn(k.slice(2))))add(x,c.name);
    if(k==='H:Haunted Mirror')add('GHO',c.name);
    if(k==='PZ'||k==='H:Cursed Gold')add('VL',c.name)}
  return [...by].map(([k,n])=>[k,[...n]])}
const cardsFor=k=>GROEPEN[k]?.cards||(/^[HAS]:/.test(k)?names(k.slice(2).split(';')):[]);
function setup(){const g=s.game,n=s.players,has=c=>g.includes(c),o=[],vp=n===2?8:12,need=needed();
  o.push(`${n<=4?vp:n*3} Provincies, ${vp} Hertogdommen en ${vp} Landgoederen.`,'Koper, Zilver en Goud.');
  if(s.colony&&RICH())o.push(`${vp} Kolonies en de stapel Platina.`);
  for(const [k,by] of need)if(GROEPEN[k])o.push(`${GROEPEN[k].line(n)} (voor ${by.join(', ')}).`);
  if(!need.some(r=>r[0]==='VL'))o.push('Vloeken kunnen in de doos blijven: geen kaart deelt ze uit.');
  for(const c of active())if(KEUZE[c.en])o.push(s.picks[c.name]?KEUZE[c.en][2](s.picks[c.name]):`Kies zelf een kaart bij ${c.name}: er is geen passende in jullie dozen.`);
  const piles=[...g,...Object.entries(s.picks).filter(([k])=>!KEUZE[byAll[k].en][1]&&byAll[k].en!=='Way of the Mouse'&&byAll[k].en!=='Riverboat').map(r=>r[1])];
  const pv=piles.filter(c=>byName[c].roles.includes('p')&&byName[c].en!=='Castles');if(pv.length)o.push(`${vp} kaarten van ${pv.join(' en ')}. Van de andere stapels 10.`);
  if(has('Ratten'))o.push('Alle 20 Ratten.');
  if(has('Ridders'))o.push('De 10 Ridders, geschud. Alleen de bovenste ligt open.');
  const m=['Eiland','Inheems Dorp','Piratenschip'].filter(has);if(m.length)o.push(`De speelborden voor ${m.join(' en ')}.`);
  if(has('Embargo'))o.push('De embargofiches.');
  if(has('Piratenschip'))o.push('De muntfiches.');
  for(const c of active())if(KLAAR[c.en])o.push(KLAAR[c.en](n));
  for(const [k,by] of need)if(k.startsWith('A:'))o.push(`${cardsFor(k).join(' en ')}, naast de voorraad (voor ${by.join(', ')}).`);
  for(const l of s.lands.filter(x=>group(byAll[x])==='Profetie'))o.push(`${ZONNEN[n]} zonfiches op de Profetie ${l}.`);
  const land=s.lands.filter(x=>!group(byAll[x]));if(land.length)o.push(`Naast de voorraad: ${land.join(' en ')}.`);
  if(s.lands.some(x=>byAll[x].types[0]==='Project'))o.push('Voor iedereen 2 blokjes, voor de projecten.');
  for(const [k] of need)if(FICHES[k])o.push(FICHES[k][0]);
  if(n>4)o.push('Met 5 of 6 spelers heb je extra Koper en Provincies nodig, bijvoorbeeld uit een tweede doos.');
  const erf=need.filter(r=>r[0].startsWith('H:')).flatMap(r=>cardsFor(r[0]));
  const koper=`${7-erf.length} Koper${erf.length?', '+erf.join(', '):''}`;
  o.push(s.shelters&&DARK()?`Iedereen begint met ${koper}, Hutje, Necropolis en Verwilderd Landgoed.`:`Iedereen begint met ${koper} en 3 Landgoederen.`);
  return o}
const slug=n=>n.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-');
const pic=c=>c.noPrice?'':(c.cost||!c.debt&&!c.pot?`<span class="coin">${c.cost}</span>`:'')+(c.debt?`<span class="coin debt" title="schuld">${c.debt}</span>`:'')+(c.pot?'<span class="coin potion" title="toverdrank"><svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">'+DOOS.alchemisten+'</svg></span>':'');
const prijs=c=>c.noPrice?'':'Kost '+[c.cost||!c.debt&&!c.pot?c.cost:'',c.debt?c.debt+' schuld':'',c.pot?'1 toverdrank':''].filter(x=>x!=='').join(' en ');
const link=c=>`<a class="wiki" href="${wiki(c.name)}" target="_blank" rel="noopener">Bekijk de echte kaart (${EN[c.name]})</a>`;
const chips=c=>`<span class="ty">${kinds(c).map(t=>`<i class="${t}">${t}</i>`).join('')}</span>`;
const list=c=>DETAILS[c.name].length?`<ul>${DETAILS[c.name].map(t=>`<li>${t}</li>`).join('')}</ul>`:'';
const article=c=>`<article class="card dc" style="${frame(kinds(c))}" id="k-${slug(c.name)}"><div class="top">${pic(c)}<div><h3>${c.name}</h3>${doos(c.set)}${chips(c)}</div>${emblem(kinds(c),c.roles)}</div>${bonus(c)}<p>${short(c)}</p>${list(c)}${link(c)}</article>`;
const dl=rows=>rows.map(([t,d])=>`<dt>${t}</dt><dd>${d}</dd>`).join('');
const sorted=a=>a.sort((a,b)=>price(a)-price(b)||a.name.localeCompare(b.name,'nl'));
function drawGame(){
  $('gTitle').textContent=$('title').textContent;$('gWhy').textContent=$('why').textContent;
  $('boxes').innerHTML=Object.keys(SETS).map(k=>[k,s.game.filter(n=>byName[n].set===k).length]).filter(r=>r[1]).map(([k,n])=>doos(k,': '+n)).join('');
  $('setup').innerHTML=setup().map(t=>`<li>${t}</li>`).join('');
  const sh=$('shelter'),say=t=>Object.assign(document.createElement('p'),{textContent:t}),opt=[];
  if(DARK())opt.push(say('Onderdak mag bij Donkere Middeleeuwen, maar is nooit nodig.'),btn('Met Onderdak spelen',s.shelters,()=>{s.shelters=!s.shelters;draw()}));
  if(RICH())opt.push(say('Kolonies en Platina mogen bij Welvaart, maar zijn nooit nodig. Het spel duurt er langer door.'),btn('Met Kolonies spelen',s.colony,()=>{s.colony=!s.colony;draw()}));
  sh.hidden=!opt.length;sh.replaceChildren(...opt);
  const cards=sorted(s.game.map(n=>byName[n])),lands=s.lands.map(n=>byAll[n]);
  const extraNames=new Set([...Object.values(s.picks).filter(n=>!s.game.includes(n)),...needed().flatMap(r=>cardsFor(r[0])),...(s.shelters&&DARK()?['Hutje','Necropolis','Verwilderd Landgoed']:[]),...(s.colony&&RICH()?['Kolonie','Platina']:[])]);
  const extra=[...extraNames].map(n=>byAll[n]);
  $('gCards').innerHTML=cards.map(article).join('');
  $('gLands').innerHTML=lands.map(article).join('');$('gLandsBox').hidden=!lands.length;
  $('gExtra').innerHTML=extra.map(article).join('');$('gExtraBox').hidden=!extra.length;
  const go=(t,id)=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>$(id).scrollIntoView();return b};
  $('jump').replaceChildren(...[...cards,...lands].map(c=>go(c.name,'k-'+slug(c.name))),...(extra.length?[go('Extra kaarten','gExtraBox')]:[]),go('Regels','gRules'),go('Basisregels','gBasis'));
  const here=new Set([...cards,...extra].map(c=>c.name));
  const rules=REGELS.map(([on,t,d])=>[t,d,on.filter(n=>here.has(n))]).filter(r=>r[2].length&&!['Ruïnes','Buit','Huurling'].includes(r[0])).map(([t,d,x])=>[t,d+x.join(', ')+'.']);
  for(const [k] of needed())if(FICHES[k])rules.push(FICHES[k].slice(1));
  if(needed().some(r=>r[0].startsWith('S:')))rules.push(['Gemengde stapels',SPLIT_REGEL]);
  if(cards.some(c=>/Betaal je bij het kopen meer/.test(short(c))))rules.push(['Meer betalen','Bij kaarten die dat zeggen mag je bij het kopen meer geld uitgeven dan de prijs. Voor elk geld extra krijg je iets. Dat werkt alleen als je de kaart koopt, niet als je hem gratis pakt.']);
  const kindsHere=new Set([...cards,...lands,...extra].flatMap(kinds));
  rules.push(...Object.keys(SOORT).filter(t=>kindsHere.has(t)).map(t=>['Soort: '+t,SOORT[t]]));
  $('ruleList').innerHTML=dl(rules);$('basisList').innerHTML=dl(BASIS)}
// Kaarten bekijken
const plain=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const hay=new Map(ALL.map(c=>[c,plain([c.name,EN[c.name],short(c),...DETAILS[c.name]].join(' '))]));
function drawGrid(){
  const q=plain($('q').value.trim()),set=$('fSet').value,ty=$('fType').value,cost=$('fSort').value==='cost';
  const hit=ALL.filter(c=>(!set||(set==='own'?inBox(c)||c.set==='basis'&&c.extra:c.set===set))&&(!ty||kinds(c).includes(ty))&&(!q||hay.get(c).includes(q)))
    .sort((a,b)=>(q?plain(b.name).includes(q)-plain(a.name).includes(q):0)||(cost?price(a)-price(b):0)||a.name.localeCompare(b.name,'nl'));
  $('count').textContent=hit.length===1?'1 kaart':hit.length+' kaarten';
  $('grid').innerHTML=hit.map(c=>`<button class="dc" style="${frame(kinds(c))}" data-n="${c.name}"><b>${c.name}</b>${doos(c.set)}<span class="art">${emblem(kinds(c),c.roles)}</span>${bonus(c)}<span class="low">${pic(c)}${chips(c)}</span></button>`).join('')}
function show(c){
  const ed=c.ed?`alleen ${c.ed}e editie`:'';
  $('dlg').style.cssText=frame(kinds(c));
  $('dBody').innerHTML=`<div class="art">${emblem(kinds(c),c.roles)}</div><div class="in"><h2 id="dName">${c.name}</h2>${doos(c.set)}${chips(c)}<small>${[prijs(c),ed].filter(Boolean).join(' · ')}</small>${bonus(c)}<p>${short(c)}</p>${list(c)}${link(c)}</div>`;
  const b=[btn('Sluit',false,()=>$('dlg').close())];
  if(pool().includes(c)&&!s.game.includes(c.name)){const free=s.game.filter(n=>!s.lock.includes(n));
    if(free.length){const a=btn('Zet in mijn spel',false,()=>{const out=shuffle(free)[0];s.game=s.game.map(n=>n===out?c.name:n);s.lock=[...s.lock,c.name];draw();a.replaceWith(Object.assign(document.createElement('span'),{textContent:`Toegevoegd in plaats van ${out}.`}))});a.className='add';b.unshift(a)}}
  $('dBtns').replaceChildren(...b);if(!$('dlg').open)$('dlg').showModal();$('dlg').scrollTop=0}
const btn=(t,on,f)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.setAttribute('aria-pressed',on);b.onclick=f;return b};
function row(c,held,onPick,onSwap){
  const li=document.createElement('li');li.className=held?'lock':'';li.style.cssText=frame(kinds(c));
  const inf=[...[...c.roles||''].filter(r=>!'apvdb'.includes(r)).map(r=>ROLE[r]),held&&'vastgehouden'].filter(Boolean).join(' · ');
  const inner=`${pic(c)}<span class="txt"><b>${c.name}</b>${doos(c.set)}${chips(c)}${bonus(c)}${inf?`<small>${inf}</small>`:''}${s.explain?`<p>${short(c)}</p>`:''}</span>`;
  li.innerHTML=(onPick?`<button class="pick" aria-pressed="${held}">${inner}</button>`:`<div class="pick">${inner}</div>`)+`<button class="swap" aria-label="Wissel ${c.name}">Wissel</button>`;
  if(onPick)li.firstChild.onclick=onPick;li.lastChild.onclick=onSwap;return li}
function draw(){
  sync();
  const enough=s.game.length===10;
  $('few').hidden=enough;$('result').hidden=!enough;$('play').disabled=$('save').disabled=!enough;
  $('sets').replaceChildren(...owned().map(({key})=>{const b=btn(SETS[key],!s.off.includes(key),()=>{s.off=s.off.includes(key)?s.off.filter(y=>y!==key):[...s.off,key];make()});return b}));
  $('mode').replaceChildren(...[['combo','Combinatie'],['official','Uit de spelregels'],...Object.entries(STYLES).map(([k,v])=>[k,v.label]),['balance','Gebalanceerd'],['random','Willekeurig']].map(([k,t])=>btn(t,s.mode===k,()=>{s.mode=k;if(k==='attack')s.attacks=true;make()})));
  $('att').replaceChildren(btn('Met aanvallen',s.attacks,()=>{s.attacks=!s.attacks;if(!s.attacks&&s.mode==='attack')s.mode='combo';make()}),
    ...(landPool('').length?[btn('Met liggende kaarten',s.useLands,()=>{s.useLands=!s.useLands;s.lands=rollLands();draw()})]:[]));
  $('landHint').hidden=!landPool('').length;
  $('players').value=$('players2').value=s.players;
  const c=COMBOS.find(c=>c.name===s.combo)||OFFICIAL.find(o=>o.id===s.combo),st=STYLES[s.mode],ok=c&&c.cards.every(n=>s.game.includes(n));
  const named=s.fav.find(f=>f.game.join()===s.game.join());
  $('title').textContent=named?named.title:ok?c.name:st?st.label:s.mode==='random'?'Willekeurig spel':'Gebalanceerd spel';
  $('why').textContent=ok?c.why||'Een aanbevolen set van 10 kaarten uit de spelregels.':st?st.why:s.mode==='random'?'Tien kaarten, puur op geluk.':'Een mix van goedkoop en duur, met zo veel mogelijk extra acties, trekken, opruimen en een extra koop.';
  $('cards').replaceChildren(...sorted(s.game.map(n=>byName[n])).map(c=>{const k=s.lock.includes(c.name);
    return row(c,k,()=>{s.lock=k?s.lock.filter(x=>x!==c.name):[...s.lock,c.name];draw()},()=>swap(c.name))}));
  $('landBox').hidden=!s.lands.length;
  $('lands').replaceChildren(...s.lands.map(n=>row(byAll[n],false,null,()=>swapLand(n))));
  $('exp').replaceChildren(btn('Uitleg bij kaarten',s.explain,()=>{s.explain=!s.explain;draw()}));
  if(enough)drawGame();
  $('save').textContent=named?'Bewaard':'Bewaar';
  $('fav').replaceChildren(...(s.fav.length?s.fav.map((f,i)=>{const li=document.createElement('li'),b=btn('',false,()=>{Object.assign(s,{game:f.game,lands:f.lands||[],picks:{...f.picks},combo:f.combo,shelters:f.shelters,colony:!!f.colony,lock:[]});draw();$('result').scrollIntoView()});
      b.className='open';b.append(Object.assign(document.createElement('b'),{textContent:f.title}),Object.assign(document.createElement('small'),{textContent:f.game.join(', ')}));
      li.append(b,btn('Naam wijzigen',false,()=>askName(i)),btn('Verwijder',false,()=>{s.fav.splice(i,1);draw()}));return li})
    :[Object.assign(document.createElement('li'),{textContent:'Nog niets bewaard. Tik op Bewaar bij een spel dat je leuk vindt.'})]));
  store()}
// Instellingen: welke dozen heb je?
function drawSettings(){
  $('mine').replaceChildren(...ALL_SETS.map(({id,key,editions})=>{const li=document.createElement('li'),now=mine[id]||0,row=document.createElement('div');row.className='row small';
    const pick=v=>{mine={...mine};if(v)mine[id]=v;else delete mine[id];s.off=s.off.filter(k=>k!==key);writeMySets(mine);changed()};
    li.className=now?'have':'';li.innerHTML=doos(key);row.setAttribute('role','group');row.setAttribute('aria-label',SETS[key]);
    row.append(btn('Niet',!now,()=>pick(0)),...(editions?[['1e editie',1],['2e editie',2],['Allebei',3]]:[['Heb ik',3]]).map(([t,v])=>btn(t,editions?now===v:!!now,()=>pick(v))));
    li.append(row);return li}));
  const n=owned().length;$('mineCount').textContent=n===1?'Je hebt 1 doos.':`Je hebt ${n} dozen.`}
// Na een wijziging van de dozen blijft een spel staan zolang alle kaarten er nog zijn.
function changed(){if(s.game.length===10&&s.game.every(n=>inBox(byName[n]))&&s.lands.every(n=>inBox(byAll[n])))draw();else make();if(!$('instellingen').hidden)drawSettings();if(!$('kaarten').hidden)drawGrid()}
onMySetsChange(()=>{mine=readMySets()||{};changed()});
// Een bewaard spel een naam geven
let naming=-1;
function askName(i){naming=i;$('nTitle').textContent=i<0?'Spel bewaren':'Naam wijzigen';$('nName').value=i<0?$('title').textContent:s.fav[i].title;$('nDlg').showModal();$('nName').select()}
$('nForm').onsubmit=e=>{e.preventDefault();const title=$('nName').value.trim();if(!title)return $('nName').focus();
  if(naming<0)s.fav.unshift({title,game:s.game,lands:s.lands,picks:s.picks,combo:s.combo,shelters:s.shelters,colony:s.colony});else s.fav[naming].title=title;
  $('nDlg').close();draw()};
$('nCancel').onclick=()=>$('nDlg').close();
$('go').onclick=()=>{make();$('result').scrollIntoView()};
$('save').onclick=()=>askName(s.fav.findIndex(f=>f.game.join()===s.game.join()));
$('players').onchange=$('players2').onchange=e=>{s.players=+e.target.value;draw()};
$('play').onclick=()=>{location.hash='spel'};
$('fSet').innerHTML='<option value="own">Mijn dozen<option value="">Alle dozen'+Object.entries(SETS).map(([k,t])=>`<option value="${k}">${t}`).join('');
$('fType').innerHTML='<option value="">Alle soorten'+[...new Set(ALL.flatMap(kinds))].sort((a,b)=>a.localeCompare(b,'nl')).map(t=>`<option>${t}`).join('');
let typing;for(const i of ['fSet','fType','fSort'])$(i).addEventListener('input',drawGrid);
$('q').addEventListener('input',()=>{clearTimeout(typing);typing=setTimeout(drawGrid,120)});
$('grid').onclick=e=>{const b=e.target.closest('button');if(b)show(byAll[b.dataset.n])};
for(const d of ['dlg','nDlg'])$(d).onclick=e=>{if(e.target===$(d))$(d).close()};
const VIEWS=['kiezen','spel','kaarten','instellingen'];
function route(){let v=VIEWS.includes(location.hash.slice(1))?location.hash.slice(1):'kiezen';
  if(v==='spel'&&s.game.length!==10)v='kiezen';
  for(const d of ['dlg','nDlg'])if($(d).open)$(d).close();
  for(const x of VIEWS)$(x).hidden=x!==v;
  document.querySelectorAll('#nav a').forEach(a=>a.hash==='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  $('bar').hidden=v!=='kiezen';document.body.className=v==='kiezen'?'pick':'';
  if(v==='kaarten')drawGrid();if(v==='instellingen')drawSettings();scrollTo(0,0)}
addEventListener('hashchange',route);
s.game=s.game.filter(n=>byName[n]);s.lands=s.lands.filter(n=>byAll[n]);
s.game.length===10?draw():make();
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