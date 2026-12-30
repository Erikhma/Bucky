// Den ekte siden har ingen '--' i adressen. Alle testversjoner har det, og bruker sin egen liste.
const TEST=location.hostname.includes('--');
const ROT='miljo/'+(TEST?'test':'prod');              // nye bøtter
const gammel=navn=>TEST?'test/data/'+navn:navn;      // den gamle, felles listen
if(TEST){
  const m=document.createElement('p');m.id='testmerke';m.textContent=T('Testversjon med egne bøtter. Ingenting her påvirker den ekte siden.');
  m.style.cssText='margin:0;padding:8px 20px;text-align:center;font-weight:700;background:#16194a;color:#fff;font-size:14px';
  document.body.prepend(m);
}
{
// Tittelen i nettleserfanen. Testsiden er merket
const fane=navn=>{document.title=(TEST?'TEST · ':'')+(navn?navn+' · ':'')+'Bucky'};
const $=i=>document.getElementById(i), CATS=['Reise','Natur','Mat','Kultur','Aktivitet','Annet'];
const IDEAS=[T('Se nordlyset fra en hytte'),T('Bade i sjøen i januar'),T('Spise oss gjennom en ny by')];
$('new-cat').innerHTML=CATS.map(c=>`<option value="${c}">${T(c)}</option>`).join('');
const rows=new Map(), chain={};
let db,auth,user=null,me=null,isOwner=false,canEdit=false,LID=null,liste=null,items=[],loaded=false,filter='alle',editing=null,undoFn=null,tt;
const pad=n=>String(n).padStart(2,'0'), today=()=>{const d=new Date();return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`};
const fmt=NÅR.tekst;
const str=v=>typeof v==='string'?v:'';
const joined=d=>Object.keys(d.joined||{}).filter(k=>str(d.joined[k]));
const note=t=>{$('note').textContent=t;$('note').hidden=!t};
document.addEventListener('close',()=>{const d=[...document.querySelectorAll('dialog[open]')].pop()||document.body;if($('toast').parentNode!==d)d.append($('toast'))},true);
function toast(m,fn){([...document.querySelectorAll('dialog[open]')].pop()||document.body).append($('toast'));$('t-m').textContent=m;undoFn=fn||null;$('undo').hidden=!fn;$('toast').hidden=false;clearTimeout(tt);tt=setTimeout(()=>$('toast').hidden=true,fn?8000:4500)}
// Én skriving om gangen per punkt
function save(id,fn,lid=LID){
  const p=(chain[id]||Promise.resolve()).then(()=>fn(FB.doc(db,ROT,'lists',lid,'items',id)));
  chain[id]=p.catch(()=>{});
  return p.then(()=>true,e=>{toast(e?.code==='permission-denied'?T('Ble ikke lagret. Du har kanskje ikke redigeringstilgang.'):T('Ble ikke lagret. Prøv igjen.'));return false});
}
// ---- Ansikter: Google-bilde eller forbokstav, med navn ved mouseover ----
const FARGER=['#5c4db1','#b0305c','#1f6f54','#9a4a12','#2438e6','#7a2f8f'];
const farge=id=>FARGER[[...String(id)].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7)%FARGER.length];
// Bilder i delte data hentes bare fra Google
const trygtBilde=u=>typeof u==='string'&&/^https:\/\/[\w-]+\.googleusercontent\.com\//.test(u)?u:'';
function ansikt(el,navn,bilde){
  el.textContent=([...(navn||'?').trim()][0]||'?').toUpperCase();bilde=trygtBilde(bilde);if(!bilde)return;
  const m=new Image();m.alt='';m.referrerPolicy='no-referrer';m.onload=()=>el.replaceChildren(m);
  // Google gir 96 piksler som standard. Be om 256, og bruk originalen hvis det ikke går
  m.onerror=()=>{m.onerror=null;m.src=bilde};m.src=bilde.replace(/=s\d+(-c)?$/,'=s256-c').replace(/\/s\d+(-c)?\//,'/s256-c/');
}
// liste: [{id,navn,bilde}]. Tegnes bare på nytt når noe er endret, så navnet ikke blinker bort
function ansikter(boks,l){
  const k=JSON.stringify(l);if(boks.dataset.k===k)return;boks.dataset.k=k;boks.hidden=!l.length;if(l.length>3)boks.dataset.mer='+'+(l.length-3);else delete boks.dataset.mer;
  boks.replaceChildren(...l.map(p=>{const b=document.createElement('button'),r=document.createElement('span');b.type='button';b.className='av';b.dataset.navn=p.navn;b.setAttribute('aria-label',p.navn);r.className='fjes';r.style.background=farge(p.id);ansikt(r,p.navn,p.bilde);b.append(r);return b}));
}
let profiler={};
const person=(id,reserve)=>({id,navn:str(profiler[id]?.name)||reserve||T('En venn'),bilde:trygtBilde(profiler[id]?.photo)});
function hopp(){const k=$('kropp');k.classList.remove('hopp');k.getBoundingClientRect();k.classList.add('hopp')}
// ---- Når noe blir gjort ----
// Bøtta er full når ingenting er gjort. t er andelen som er tømt ut, fra 0 til 1
const vann=t=>{$('water').style.transform=`translateY(${Math.round(172*t)}px)`;$('topp-vann').style.opacity=t<.2?1:0};
const rolig=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
// Ting som er midt i animasjonen: 1 krysset av, 2 vannet skyller, 3 stempelet lander
const fest=new Map(),festT=new Map();let sist=null;
function avbryt(id){(festT.get(id)||[]).forEach(clearTimeout);festT.delete(id);fest.delete(id);if(!fest.size)$('figur').classList.remove('heller')}
function skvett(li){
  const m=li.getBoundingClientRect(),f=$('kropp').getBoundingClientRect(),til=[m.left+Math.min(m.width/2,190),m.top+m.height/3];
  // Er Bucky utenfor skjermen, kommer vannet ovenfra
  const ser=f.bottom>40&&f.top<innerHeight-40,fra=ser?[f.left+f.width*.72,f.top+f.height*.3]:[til[0]-40,Math.max(-40,m.top-170)];
  if(ser)$('figur').classList.add('heller');
  const s=document.createElement('div');s.id='skvett';s.setAttribute('aria-hidden','true');s.innerHTML='<svg viewBox="0 0 70 70" style="display:block;overflow:visible"><path d="M8 38C4 14 32 2 48 14S70 44 52 58S14 60 8 38Z" fill="#6fe0ff"/><path d="M18 34C18 22 30 16 40 20" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="-8" cy="22" r="8" fill="#6fe0ff"/><circle cx="2" cy="4" r="5" fill="#9fe9ff"/><circle cx="-14" cy="46" r="6" fill="#3f8dff"/></svg>';
  document.body.append(s);const t=(p,e)=>`translate(${p[0]}px,${p[1]}px) ${e}`,midt=[(fra[0]+til[0])/2+20,Math.min(fra[1],til[1])-(ser?46:0)];
  s.animate([{transform:t(fra,'scale(.3)'),opacity:0},{transform:t(fra,'scale(.4)'),opacity:1,offset:.05},{transform:t(midt,'scale(1) rotate(60deg)'),opacity:1,offset:.5},{transform:t(til,'scale(1.4,.9) rotate(110deg)'),opacity:1,offset:.93},{transform:t(til,'scale(1.6,.6) rotate(120deg)'),opacity:0}],{duration:460,delay:130,easing:'cubic-bezier(.4,0,.7,1)',fill:'both'}).onfinish=()=>s.remove();
}
function dråper(li){
  const t=li.querySelector('.tick'),x=t.offsetLeft+t.offsetWidth/2,y=t.offsetTop+t.offsetHeight/2;
  [[-24,-34],[10,-48],[44,-40],[76,-18],[88,14],[60,44],[20,56],[-22,36],[116,-34],[124,34]].forEach(([a,b],i)=>{const d=document.createElement('span'),r=8+i%3*3;d.style.cssText=`position:absolute;left:${x-r/2}px;top:${y-r/2}px;width:${r}px;height:${r}px;border-radius:50%;background:${i%2?'#6fe0ff':'#fff'};pointer-events:none`;li.append(d);
    d.animate([{transform:'scale(.4)',opacity:1},{opacity:1,offset:.7},{transform:`translate(${a}px,${b}px)`,opacity:0}],{duration:700,easing:'ease-out',fill:'forwards'}).onfinish=()=>d.remove()});
}
function feir(id){
  const li=rows.get(id);if(!li||rolig())return;avbryt(id);
  const steg=(ms,f)=>festT.get(id).push(setTimeout(()=>{if(rows.get(id)===li)f()},ms)),fase=n=>{fest.set(id,n);draw()};
  festT.set(id,[]);fest.set(id,1);skvett(li);draw();
  steg(560,()=>{fase(2);dråper(li)});steg(820,()=>$('figur').classList.remove('heller'));
  if(!kompakt)steg(1060,()=>fase(3));
  steg(kompakt?1200:1750,()=>{avbryt(id);draw();if(items.length&&items.every(x=>x.d.done))hopp()});
}
// Emojien ligger i feltet img. Tom tekst betyr at noen har valgt «ingen»
const harValgt=d=>typeof d.img?.emoji==='string';
const emojiAv=d=>harValgt(d)?EMOJI.finn(d.img.emoji):'';
// Scenen bak følger emojien. Uten emoji brukes det beste forslaget
function scene(li,e,kat){
  const n=TEMA.velg(e,kat);if(li.dataset.scene===n)return;li.dataset.scene=n;const [b,t]=TEMA.SC[n];
  li.style.setProperty('--b',b);const g=li.querySelector('.bg');
  if(!g.firstChild)g.innerHTML='<div class="motiv"></div><div class="vask"><svg viewBox="0 0 480 24" preserveAspectRatio="none"><path d="M0 0H480V8Q460 26 440 10T400 10T360 10T320 10T280 10T240 10T200 10T160 10T120 10T80 10T40 10T0 10Z" fill="#c4efff"/></svg></div>';
  g.firstChild.innerHTML=`<svg viewBox="0 0 400 190" preserveAspectRatio="xMaxYMax slice">${t}</svg>`;
}
for(const li of document.querySelectorAll('#eks li')){const b=document.createElement('div'),i=document.createElement('i');b.className='bg';i.textContent=li.dataset.e;i.setAttribute('aria-hidden','true');li.prepend(b,i);scene(li,li.dataset.e,'')}
// Store kort eller kompakt liste. Valget huskes i nettleseren
let kompakt=false;try{kompakt=localStorage.getItem('bucky-visning')==='kompakt'}catch{}
function visning(){
  $('list').classList.toggle('kompakt',kompakt);const t=kompakt?T('Vis store kort'):T('Vis kompakt liste');$('visning').setAttribute('aria-label',t);$('visning').title=t;
  $('visning').innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" fill="#16194a" aria-hidden="true">'+(kompakt?'<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/>':'<rect x="3" y="4" width="18" height="4" rx="2"/><rect x="3" y="10" width="18" height="4" rx="2"/><rect x="3" y="16" width="18" height="4" rx="2"/>')+'</svg>';
}
$('visning').onclick=()=>{kompakt=!kompakt;try{localStorage.setItem('bucky-visning',kompakt?'kompakt':'store')}catch{}visning()};visning();
function mk(id){
  const li=document.createElement('li');
  li.innerHTML=`<div class="bg" aria-hidden="true"></div><span class="gjort" aria-hidden="true">${T('Gjort!')}</span><button class="tick" data-a="tick"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l5 5L20 7"/></svg></button><button class="emo" data-a="emoji"><span></span></button><div class="body"><h3></h3><p class="meta"></p><p class="txt"></p><p class="mem"></p></div><div class="foot"><div class="who" role="group" aria-label="${T('Hvem er med')}"></div><button class="join" data-a="join"></button><button class="pen" data-a="edit"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16194a" stroke-width="2.6" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1-5L16 4l4 4L9 19Z"/></svg></button></div>`;
  li.dataset.id=id;return li;
}
function fill(li,d){
  const s=c=>li.querySelector(c),set=(c,t)=>{const e=s(c);if(e.textContent!==t)e.textContent=t;e.hidden=!t};
  const fase=fest.get(li.dataset.id)||0,kryss=fest.get(li.dataset.id)!==0&&(!!str(d.done)||fase>0),done=fase?fase>1:kryss,j=joined(d),title=str(d.title)||T('Uten tittel');
  li.className=[done&&'done',fase&&'krysset',fase>1&&'vasker',fase&&fase<3&&'venter',fase===3&&'stempler hopper'].filter(Boolean).join(' ');set('h3',title);
  set('.meta',[T(str(d.cat)),str(d.place),done?T('Gjort {0}',fmt(d.done)):fmt(d.when)].filter(Boolean).join(' · '));
  set('.txt',str(d.note));set('.mem',str(d.mem));
  ansikter(s('.who'),j.map(i=>person(i,d.joined[i])));
  const t=s('.tick');t.disabled=!canEdit;t.setAttribute('aria-pressed',kryss);t.setAttribute('aria-label',T(kryss?'Gjort: {0}':'Marker som gjort: {0}',title));
  const em=emojiAv(d),eb=s('.emo'),et=em||EMOJI.forslag(title,str(d.cat),1)[0];
  if(eb.firstChild.textContent!==et)eb.firstChild.textContent=et;
  scene(li,et,str(d.cat));
  eb.className='emo'+(em?TEMA.kort(em)?' kort':'':' tom');eb.hidden=!em&&!canEdit;eb.disabled=!canEdit;eb.setAttribute('aria-label',em?T('Bytt emoji {0} for {1}',em,title):T('Legg til emoji på {0}',title));
  const e=s('[data-a=edit]');e.hidden=!canEdit;e.setAttribute('aria-label',T('Rediger {0}',title));
  const b=s('.join');b.hidden=!canEdit||!me;b.classList.toggle('minne',done);
  if(done){b.dataset.a='minne';b.removeAttribute('aria-pressed');b.textContent=str(d.mem)?T('Rediger minne'):T('Skriv et minne')}
  else{b.dataset.a='join';b.setAttribute('aria-pressed',j.includes(me));b.textContent=j.includes(me)?T('Du er med'):T('Jeg er med')}
}
function draw(){
  if(!loaded||!LID)return;
  const gjort=x=>!!x.d.done&&!fest.has(x.id),tømt=x=>fest.has(x.id)?fest.get(x.id)>1:!!x.d.done,n=items.length,k=items.filter(tømt).length;
  $('count').textContent=!n?T('Hva skal i bøtta?'):!k?T('Bøtta er full!'):k===n?T('Tom bøtte!'):T('{0} igjen i bøtta',n-k);
  $('sub').textContent=!n?T('Fyll meg med ting dere har lyst til å gjøre.'):!k?T('Hva gjør vi først?'):k===n?T('Dere har gjort alt. Fyll på med nye drømmer!'):T('{0} av {1} er gjort. Hva blir det neste?',k,n);
  vann(n?k/n:1);
  $('add').hidden=$('fab').hidden=!canEdit;$('tools').hidden=!n;
  for(const b of $('tabs').children){b.setAttribute('aria-pressed',b.dataset.f===filter);b.textContent={alle:T('Alle')+' '+n,igjen:T('Gjenstår')+' '+(n-k),gjort:T('Gjort')+' '+k}[b.dataset.f]}
  const q=$('q').value.trim().toLowerCase(),so=$('sort').value;
  const at=x=>+x.d.at||0;
  const vis=items.filter(x=>(d=>(filter==='alle'||(filter==='gjort')===gjort(x))&&(!q||[d.title,T(str(d.cat)),d.place,d.note,d.mem].map(str).join(' ').toLowerCase().includes(q)))(x.d))
   .sort((a,b)=>(filter==='alle'?gjort(a)-gjort(b):0)||(so==='folk'?joined(b.d).length-joined(a.d).length:so==='dato'?NÅR.nøkkel(a.d.done||a.d.when).localeCompare(NÅR.nøkkel(b.d.done||b.d.when)):0)||at(b)-at(a));
  const uten=canEdit?items.filter(x=>!harValgt(x.d)).length:0;$('mangler').hidden=!uten;$('mangler-t').textContent=uten===1?T('Én ting mangler emoji.'):T('{0} ting mangler emoji.',uten);
  // Glir på plass når noe er gjort eller angret, også når en venn gjorde det
  const nå=new Map(items.map(x=>[x.id,gjort(x)])),flytt=!rolig()&&sist?.id===LID&&[...nå].some(([i,g])=>sist.m.has(i)&&sist.m.get(i)!==g);
  const fra=flytt?new Map([...rows].map(([i,li])=>[i,li.getBoundingClientRect()])):null,byttet=flytt?new Set([...nå].filter(([i,g])=>sist.m.get(i)!==g).map(x=>x[0])):null;sist={id:LID,m:nå};
  const ids=new Set(vis.map(x=>x.id));
  for(const [id,li] of rows)if(!ids.has(id)){li.remove();rows.delete(id)}
  vis.forEach((x,i)=>{let li=rows.get(x.id);if(!li)rows.set(x.id,li=mk(x.id));fill(li,x.d);if($('list').children[i]!==li)$('list').insertBefore(li,$('list').children[i]||null)});
  if(flytt)for(const [i,li] of rows){const a=fra.get(i);if(!a)continue;const b=li.getBoundingClientRect(),x=a.left-b.left,y=a.top-b.top;if(!x&&!y)continue;
    if(byttet.has(i))li.style.zIndex=3;li.animate([{transform:`translate(${x}px,${y}px)`},{transform:'none'}],{duration:850,easing:'cubic-bezier(.55,0,.15,1)'}).onfinish=()=>{li.style.zIndex=''}}
  $('empty').hidden=!!vis.length;
  if(!vis.length){
    $('e-h').textContent=n?T('Ingen treff'):T('Hva skal vi finne på?');
    $('e-p').textContent=n?T('Prøv et annet søk eller filter.'):canEdit?T('Skriv inn det første dere vil gjøre sammen, eller start med en av disse:'):T('Ingen har lagt til noe ennå.');
    $('ideas').innerHTML=!n&&canEdit?IDEAS.map(t=>`<button>${t}</button>`).join(''):'';
  }
}
function edit(id,rad){const d=items.find(x=>x.id===id)?.d;if(!d)return;editing=id;REDIGER.vis({...d,emoji:harValgt(d)?emojiAv(d):undefined},rad)}

// ---- Emoji ----
const knapp=(t,på,fn,ord)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.setAttribute('aria-pressed',på);if(ord)b.className='ord';b.onclick=fn;return b};
function velgEmoji(tittel,kat,nå,ferdig){
  const valg=e=>{$('emo-dlg').close();ferdig(e)};
  $('em-t').textContent=tittel;$('em-inn').value='';
  $('em-f').replaceChildren(...EMOJI.forslag(tittel,kat,8).map(e=>knapp(e,e===nå,()=>valg(e))));
  $('em-g').replaceChildren(...Object.entries(EMOJI.GRUPPER).flatMap(([n,l])=>{const h=document.createElement('h3'),g=document.createElement('div');h.textContent=T(n);g.className='emogrid';g.append(...l.split(' ').map(e=>knapp(e,e===nå,()=>valg(e))));return [h,g]}));
  $('em-inn').oninput=()=>{const e=EMOJI.finn($('em-inn').value);if(e)valg(e)};
  $('em-ingen').onclick=()=>valg('');$('em-lukk').onclick=()=>$('emo-dlg').close();
  $('emo-dlg').showModal();$('emo-dlg').scrollTop=0;
}
// Mens du skriver: det beste forslaget er valgt til du velger selv
let nyEmoji='',selv=false,katSelv=false;
function nyRad(){
  const t=$('new-title').value.trim(),v=$('new-cat');if(!t)katSelv=false;
  // Kategorien følger teksten til du velger en selv
  if(!katSelv){const k=t?EMOJI.kategori(t):'Annet';if(v.value!==k){v.value=k;if(t){v.classList.remove('nytt');v.getBoundingClientRect();v.classList.add('nytt')}}}
  $('kat-tag').hidden=!t||katSelv;const kat=v.value,l=EMOJI.forslag(t,kat,6);
  if(!t)selv=false;if(!selv)nyEmoji=t?l[0]:'';$('ny-emo').hidden=!t;if(!t)return;
  const velg=e=>{nyEmoji=e;selv=true;nyRad()},vis=nyEmoji&&!l.includes(nyEmoji)?[nyEmoji,...l.slice(0,5)]:l;
  $('ny-emo').replaceChildren(...vis.map(e=>knapp(e,e===nyEmoji,()=>velg(e))),knapp(T('Flere'),false,()=>velgEmoji(t,kat,nyEmoji,velg),true),knapp(T('Ingen'),!nyEmoji,()=>velg(''),true));
}
$('new-title').addEventListener('input',nyRad);$('new-cat').addEventListener('change',()=>{katSelv=true;nyRad()});$('new-cat').value='Annet';
$('mangler-ja').onclick=async()=>{
  const lid=LID,l=items.filter(x=>!harValgt(x.d)).map(x=>[x.id,EMOJI.forslag(str(x.d.title),str(x.d.cat),1)[0]]);
  const ok=await Promise.all(l.map(([id,e])=>save(id,r=>FB.updateDoc(r,{img:{emoji:e}}),lid)));
  if(ok.every(Boolean))toast(T('Emojier lagt til. Trykk på en for å bytte.'),()=>l.forEach(([id])=>save(id,r=>FB.updateDoc(r,{img:FB.deleteField()}),lid)));
};

$('add').onsubmit=async e=>{e.preventDefault();const title=$('new-title').value.trim();if(!title||!LID)return;
  const doc={title,cat:$('new-cat').value,at:Date.now(),done:'',joined:{[me]:myName()},img:{emoji:nyEmoji}};
  $('new-title').value='';nyRad();document.body.classList.remove('legger');const id=FB.doc(FB.collection(db,ROT,'lists',LID,'items')).id;
  filter=filter==='gjort'?'alle':filter;$('q').value='';
  if(!await save(id,r=>FB.setDoc(r,doc))&&!$('new-title').value){$('new-title').value=title;$('new-cat').value=doc.cat;katSelv=true;nyRad();document.body.classList.add('legger')}};
// På små skjermer åpnes feltet med knappen nederst
const åpneFelt=()=>{document.body.classList.add('legger');$('new-title').focus();$('add').scrollIntoView({block:'center'})};
$('fab').onclick=åpneFelt;
$('ideas').onclick=e=>{if(e.target.tagName==='BUTTON'){$('new-title').value=e.target.textContent;nyRad();åpneFelt()}};
$('list').onclick=e=>{const lid=LID;const b=e.target.closest('[data-a]');if(!b||!canEdit)return;const id=b.closest('li').dataset.id,d=items.find(x=>x.id===id)?.d;if(!d)return;
  if(b.dataset.a==='edit')edit(id);
  if(b.dataset.a==='emoji')velgEmoji(str(d.title),str(d.cat),emojiAv(d),e=>save(id,r=>FB.updateDoc(r,{img:{emoji:e}}),lid));
  if(b.dataset.a==='join'&&me)save(id,r=>FB.updateDoc(r,{['joined.'+me]:joined(d).includes(me)?FB.deleteField():myName()}));
  if(b.dataset.a==='minne')edit(id,'mem')
  if(b.dataset.a==='tick'){const old=str(d.done),sett=(v,l)=>{avbryt(id);if(v&&!old&&l===undefined)feir(id);return save(id,r=>FB.updateDoc(r,{done:v}),lid).then(ok=>{if(!ok){avbryt(id);draw()}return ok})};
    sett(old?'':today()).then(ok=>ok&&toast(old?T('Tilbake i bøtta'):T('Gjort!'),()=>sett(old,1)))}};
REDIGER.init({kategorier:CATS,scene,velgEmoji,spør,forslag:(t,k)=>EMOJI.forslag(t,k,1)[0],
  // Ble noe gjort, holdes kortet igjen til menyen er lukket, så vannet synes
  lagre:async(v,nettoppGjort,lukk)=>{const id=editing;if(nettoppGjort){avbryt(id);fest.set(id,0)}
    const ok=await save(id,r=>FB.updateDoc(r,v));if(ok)lukk();
    if(nettoppGjort){avbryt(id);if(ok)feir(id);draw()}
    return ok}});
$('dlg').onclose=()=>{editing=null};
$('del').onclick=async()=>{const lid=LID,id=editing,d=items.find(x=>x.id===id)?.d;if(!d){$('dlg').close();return}
  const copy=JSON.parse(JSON.stringify(d));if(await save(id,r=>FB.deleteDoc(r))){$('dlg').close();toast(T('Slettet'),()=>save(id,r=>FB.setDoc(r,copy),lid))}};
$('undo').onclick=()=>{$('toast').hidden=true;undoFn?.()};
$('tabs').onclick=e=>{if(e.target.dataset.f){filter=e.target.dataset.f;draw()}};
$('q').oninput=$('sort').onchange=()=>draw();

// ---- Hjelpere ----
const mail=()=>(user?.email||'').toLowerCase();
const myName=()=>((user?.displayName||'').trim().split(/\s+/)[0]||mail().split('@')[0]||T('En venn')).slice(0,40);
const fail=()=>toast(T('Ble ikke lagret. Prøv igjen.'));
const D=(...p)=>FB.doc(db,ROT,...p), C=(...p)=>FB.collection(db,ROT,...p);
const url=id=>location.origin+location.pathname+'#/b/'+id;
const ROLLE={edit:T('Kan redigere'),view:T('Kan se')};
function spør(tittel,tekst,ja){
  $('sp-t').textContent=tittel;$('sp-p').textContent=tekst;$('sp-ja').textContent=ja;$('spor').showModal();
  return new Promise(ok=>{let svar=false;$('sp-ja').onclick=()=>{svar=true;$('spor').close()};$('sp-nei').onclick=()=>$('spor').close();$('spor').onclose=()=>{if(!$('spor').open)ok(svar)}});
}
async function kopier(t,ok){try{await navigator.clipboard.writeText(t);toast(ok)}catch{await spør(T('Kopier selv'),t,T('Ferdig'))}}

// ---- Konto ----
const rund=el=>ansikt(el,user.displayName||mail(),user.photoURL);
function meny(vis){$('meny').hidden=!vis;$('konto').setAttribute('aria-expanded',vis)}
function konto(){
  meny(false);$('login').hidden=!!user;$('kontoboks').hidden=!user;if(!user)return;
  rund($('konto'));rund($('m-rund'));$('konto').setAttribute('aria-label',T('Konto: logget inn som {0}',mail()));
  $('m-navn').textContent=user.displayName||'';$('m-mail').textContent=mail();
}
$('konto').onclick=()=>meny($('meny').hidden);
document.addEventListener('click',e=>{if(!$('kontoboks').contains(e.target))meny(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('meny').hidden){meny(false);$('konto').focus()}});
const loggInn=async()=>{meny(false);try{const p=new FB.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});await FB.signInWithPopup(auth,p)}
  catch(e){const c=e?.code||'';if(/popup-closed|cancelled/.test(c))return;
    toast(c==='auth/unauthorized-domain'?T('Nettadressen er ikke godkjent i Firebase ennå (Authentication > Settings > Authorized domains).'):c==='auth/operation-not-allowed'||c==='auth/configuration-not-found'?T('Google-innlogging er ikke slått på i Firebase ennå.'):c==='auth/popup-blocked'?T('Nettleseren stoppet innloggingsvinduet. Tillat vinduet og prøv igjen.'):T('Innloggingen virket ikke. Åpne siden i Safari eller Chrome og prøv igjen.'))}};
$('login').onclick=$('bytt').onclick=loggInn;
$('start').onclick=()=>{location.hash='';loggInn()};
// Etter utlogging: til forsiden, ikke til en bøtte som ser låst ut
$('logout').onclick=async()=>{meny(false);await Promise.race([gåUt?.(),new Promise(ok=>setTimeout(ok,800))]);location.hash='';FB.signOut(auth)};

// ---- Visning: Mine bøtter eller én bøtte ----
let stoppSpør=null,foresp=[],harSpurt=false,vil=null;
let runde=0,stopp=[],stoppFolk=null,rolle=null;
function tøm(){
  for(const f of stopp)f();stopp=[];profiler={};for(const i of [...fest.keys()])avbryt(i);sist=null;$('her-boks').hidden=true;stoppFolk?.();stoppFolk=null;loaded=false;canEdit=isOwner=false;rolle=null;liste=null;items=[];
  for(const li of rows.values())li.remove();rows.clear();
  for(const i of ['add','fab','tools','mangler','empty','topp','hjem','velkommen','share','be','sporsmal'])$(i).hidden=true;stoppSpør?.();stoppSpør=null;foresp=[];harSpurt=false;vil=null;
  document.body.classList.remove('legger');for(const i of ['dlg','share-dlg','spor','emo-dlg'])if($(i).open)$(i).close();note('');
}
function hide(count,sub,msg){tøm();vann(0);$('count').textContent=count;$('sub').textContent=sub;note(msg);$('topp').hidden=!user;$('navn').textContent=$('eier').textContent=''}
function vis(){
  const my=++runde,id=/^#\/b\/([\w-]{1,80})$/.exec(location.hash)?.[1]||null;
  tøm();LID=id;filter='alle';$('q').value='';
  if(id)åpne(id,my);else hjem(my);
}
// En liten Bucky til kortene på forsiden, med eget vannivå. Tegnes av den store
const småBucky=(()=>{const s=$('figur').querySelector('svg').cloneNode(true),g=(i,k)=>{const e=s.querySelector('#'+i);e.removeAttribute('id');e.removeAttribute('style');if(k)e.setAttribute('class',k)};
  s.querySelector('defs').remove();s.querySelector('ellipse').remove();g('kropp');g('water','v');g('topp-vann','tv');s.setAttribute('class','mini');s.setAttribute('viewBox','0 4 300 300');return s})();
function hjem(my){
  fane();
  if(!user){vann(0);$('count').textContent=T('Hei, jeg er Bucky!');$('sub').textContent=T('Hva har dere lyst til å gjøre sammen?');$('velkommen').hidden=false;return}
  vann(0);$('count').textContent=T('Hei, {0}!',myName());$('sub').textContent=T('Hvilken bøtte skal vi fylle?');$('hjem').hidden=false;
  let mine=null,delte=[];const antall=new Map(),lytter=new Set(),nivå=new Map(),teller=new Set();
  // Hvor full bøtta er: full når ingenting er gjort, tom når alt er gjort eller ingenting er lagt til
  const fyll=li=>{const x=nivå.get(li.dataset.id);if(!x)return;const t=x.n?x.k/x.n:1;li.classList.add('klar');
    li.querySelector('.v').style.transform=`translateY(${Math.round(172*t)}px)`;li.querySelector('.tv').style.opacity=t<.2?1:0;
    li.querySelector('.status').textContent=!x.n?T('Ingenting i bøtta ennå'):x.k===x.n?T('Tom bøtte! Alt er gjort'):T('{0} av {1} igjen',x.n-x.k,x.n)};
  const tell=l=>{if(teller.has(l.id))return;teller.add(l.id);stopp.push(FB.onSnapshot(C('lists',l.id,'items'),s=>{if(my!==runde)return;
    nivå.set(l.id,{n:s.docs.length,k:s.docs.filter(x=>str(x.data().done)).length});for(const li of document.querySelectorAll('.botter li'))if(li.dataset.id===l.id){li.getBoundingClientRect();fyll(li)}},()=>teller.delete(l.id)))};
  const kort=(l,min)=>{const li=document.createElement('li'),a=document.createElement('a'),p=document.createElement('p'),st=document.createElement('p');li.dataset.id=l.id;st.className='status';a.href='#/b/'+l.id;a.textContent=str(l.d.name)||T('Uten navn');
    p.textContent=min?(l.d.link==='none'?T('Du eier den'):T('Du eier den · Delt med lenke')):T('Eies av {0}',str(l.d.ownerName)||T('en venn'));li.append(a,st,p,småBucky.cloneNode(true));fyll(li);
    if(min&&antall.get(l.id)){const s=document.createElement('p');s.className='merke';s.textContent=antall.get(l.id)===1?T('Én spør om tilgang'):T('{0} spør om tilgang',antall.get(l.id));li.append(s)}
    if(!min){li.classList.add('delt');const b=document.createElement('button');b.textContent=T('Fjern');b.setAttribute('aria-label',T('Fjern {0} fra oversikten',a.textContent));b.onclick=()=>FB.deleteDoc(D('invites',mail(),'lists',l.id)).catch(fail);li.append(b)}
    return li};
  const tegn=()=>{if(my!==runde)return;const f=(a,b)=>(+b.d.at||0)-(+a.d.at||0);
    if(mine){mine.forEach(tell);$('mine').replaceChildren(...mine.sort(f).map(l=>kort(l,true)));$('ingen').hidden=!!mine.length}
    const egne=new Set((mine||[]).map(l=>l.id)),d=delte.filter(l=>!egne.has(l.id)).sort(f);d.forEach(tell);$('delte').replaceChildren(...d.map(l=>kort(l,false)));$('delt-boks').hidden=!d.length};
  $('mine').replaceChildren();$('ingen').hidden=true;$('delt-boks').hidden=true;
  const feil=()=>{if(my===runde)note(T('Får ikke hentet bøttene. Er de nye reglene lagt inn i Firebase? Last siden på nytt etterpå.'))};
  stopp.push(FB.onSnapshot(FB.query(C('lists'),FB.where('owner','==',me)),s=>{mine=s.docs.map(x=>({id:x.id,d:x.data()}));tegn();
      for(const l of mine)if(!lytter.has(l.id)){lytter.add(l.id);stopp.push(FB.onSnapshot(C('lists',l.id,'requests'),r=>{if(my!==runde)return;antall.set(l.id,r.docs.filter(x=>!(x.data().want==='edit'&&l.d.link==='edit')).length);tegn()},()=>{}))}},feil),
    FB.onSnapshot(C('invites',mail(),'lists'),async s=>{
      const r=await Promise.all(s.docs.map(x=>FB.getDoc(D('lists',x.id)).then(y=>y.exists()?{id:x.id,d:y.data()}:null,()=>null)));
      delte=r.filter(Boolean);tegn()},feil));
  flytt().catch(()=>{});
}
// ---- Hvem er her nå ----
// Hver innlogget bruker melder seg én gang i minuttet mens siden er synlig
const PULS=60000,BORTE=130000;
let gåUt=null;
function tegnHer(){
  const nå=Date.now(),l=Object.entries(profiler).filter(([id,p])=>id!==me&&nå-(+p.at||0)<BORTE).map(([id])=>person(id)).sort((a,b)=>a.navn.localeCompare(b.navn,'nb'));
  ansikter($('her'),l);$('her-boks').hidden=!l.length;
}
function vær(id,my){
  const ref=D('lists',id,'profiles',me),uid=me;let inne=false;
  const inn=()=>{if(my!==runde||document.hidden)return;inne=true;FB.setDoc(ref,{name:(user.displayName||myName()).slice(0,80),photo:trygtBilde(user.photoURL).slice(0,500),at:Date.now()}).catch(()=>{})};
  // Er du med på noe, blir navn og bilde stående. Ellers fjernes du helt.
  const ut=()=>{if(!inne)return Promise.resolve();inne=false;return (items.some(x=>joined(x.d).includes(uid))?FB.updateDoc(ref,{at:0}):FB.deleteDoc(ref)).catch(()=>{})};
  const synlig=()=>document.hidden?ut():inn(),puls=setInterval(inn,PULS),sjekk=setInterval(tegnHer,20000);
  document.addEventListener('visibilitychange',synlig);addEventListener('pagehide',ut);gåUt=ut;inn();
  stopp.push(FB.onSnapshot(C('lists',id,'profiles'),s=>{if(my!==runde)return;profiler=Object.fromEntries(s.docs.map(x=>[x.id,x.data()]));tegnHer();draw()},()=>{}),
    ()=>{clearInterval(puls);clearInterval(sjekk);document.removeEventListener('visibilitychange',synlig);removeEventListener('pagehide',ut);ut();gåUt=null});
}
// ---- Be om tilgang ----
// Den som spør: én forespørsel per person og bøtte
function tegnBe(){
  const på=!!vil&&!!user&&!canEdit;$('be').hidden=!på;if(!på)return;
  $('be-t').textContent=harSpurt?T('Eieren har fått spørsmålet ditt. Siden oppdateres når du får svar.'):T('Eieren får se navnet, bildet og e-postadressen din.');
  $('be-ja').hidden=harSpurt;$('be-nei').hidden=!harSpurt;$('be-ja').textContent=vil==='edit'?T('Be om å få redigere'):T('Be om tilgang');
}
function spørOm(hva,id,my){
  if(vil)return;vil=hva;const ref=D('lists',id,'requests',me);tegnBe();
  stopp.push(FB.onSnapshot(ref,s=>{if(my!==runde)return;harSpurt=s.exists();tegnBe()},()=>{}));
  $('be-ja').onclick=async()=>{$('be-ja').disabled=true;try{await FB.setDoc(ref,{email:mail(),name:(user.displayName||myName()).slice(0,80),photo:trygtBilde(user.photoURL).slice(0,500),want:hva,at:Date.now()})}catch{toast(T('Spørsmålet ble ikke sendt. Bøtta kan være slettet.'))}$('be-ja').disabled=false};
  $('be-nei').onclick=()=>FB.deleteDoc(ref).catch(fail);
}
// Eieren: svarer med ett trykk
function forespørsler(id,my){
  if(stoppSpør)return;
  stoppSpør=FB.onSnapshot(C('lists',id,'requests'),s=>{if(my!==runde||!isOwner)return;foresp=s.docs.map(x=>({id:x.id,d:x.data()})).sort((a,b)=>(+a.d.at||0)-(+b.d.at||0));tegnForesp()},()=>{});
}
function tegnForesp(){
  const id=LID,l=isOwner?foresp.filter(x=>!(x.d.want==='edit'&&liste.link==='edit')):[];$('sporsmal').hidden=!l.length;
  $('sporsmal').replaceChildren(...l.map(({id:uid,d})=>{
    const m=str(d.email),navn=str(d.name)||m,li=document.createElement('li'),f=document.createElement('span'),t=document.createElement('div'),b=document.createElement('b'),e=document.createElement('small'),k=document.createElement('div');
    f.className='rund';f.setAttribute('aria-hidden','true');f.style.background=farge(uid);ansikt(f,navn,d.photo);b.textContent=d.want==='edit'?T('{0} vil kunne redigere',navn):T('{0} spør om tilgang',navn);e.textContent=m;t.append(b,e);k.className='svar';
    const svar=(tekst,gjør,ok,kl)=>{const s=document.createElement('button');s.type='button';s.textContent=tekst;s.setAttribute('aria-label',tekst+': '+navn);if(kl)s.className=kl;s.onclick=async()=>{for(const x of k.children)x.disabled=true;try{await gjør();toast(ok)}catch{for(const x of k.children)x.disabled=false;fail()}};k.append(s)};
    const gi=role=>()=>{const b=FB.writeBatch(db);b.set(D('lists',id,'people',m),{role,uid,name:navn.split(/\s+/)[0].slice(0,40),at:Date.now()});b.set(D('invites',m,'lists',id),{at:Date.now()});b.delete(D('lists',id,'requests',uid));return b.commit()};
    svar(T('La redigere'),gi('edit'),T('{0} kan nå redigere.',navn),'go');
    if(d.want!=='edit')svar(T('Bare se'),gi('view'),T('{0} kan nå se bøtta.',navn));
    svar(T('Avslå'),()=>FB.deleteDoc(D('lists',id,'requests',uid)),T('Forespørselen er avslått.'));
    li.append(f,t,k);return li}));
}
function lukket(){hide(T('Denne bøtta er privat'),T('Du kan lage din egen!'),T('Er du invitert, eller vil du be om tilgang? Logg inn med Google.'));$('velkommen').hidden=false}
function åpne(id,my){
  $('count').textContent=T('Henter bøtta …');$('sub').textContent='';vann(0);
  let stengt=false;
  const nektet=()=>{if(my!==runde||stengt)return;stengt=true;
    if(!user)return lukket();
    hide(T('Bøtta er lukket'),T('Men du kan spørre eieren!'),T('Du er logget inn som {0}, men har ikke tilgang ennå.',mail()));
    // Åpner seg selv når eieren sier ja
    let ventet=false;spørOm('access',id,my);stopp.push(FB.onSnapshot(D('lists',id,'people',mail()),s=>{if(my!==runde)return;if(!s.exists())ventet=true;else if(ventet){vis();toast(T('Du har fått tilgang!'))}},()=>{}))};
  let itemsPå=false,rolleKlar=!user;
  const oppdater=()=>{
    if(my!==runde||!liste||!rolleKlar)return;
    const før=isOwner;isOwner=!!me&&liste.owner===me;canEdit=isOwner||(!!user&&(rolle==='edit'||liste.link==='edit'));
    $('topp').hidden=false;$('tilbake').hidden=!user;$('navn').textContent=str(liste.name);fane(str(liste.name));
    $('eier').textContent=isOwner?T('Du eier denne bøtta'):T('Eies av {0}',str(liste.ownerName)||T('en venn'))+(canEdit?'':T(' · Du kan se'));
    $('share').hidden=!isOwner;
    if(isOwner)forespørsler(id,my);else{stoppSpør?.();stoppSpør=null;foresp=[]}
    if(user&&!canEdit)spørOm('edit',id,my);tegnBe();tegnForesp();
    if(før&&!isOwner){if($('share-dlg').open)$('share-dlg').close();stoppFolk?.();stoppFolk=null}
    note(canEdit?'':user?T('Du kan se denne bøtta, men ikke endre den.'):liste.link==='edit'?T('Logg inn for å legge til og krysse av.'):T('Du ser på denne bøtta. Er du invitert til å redigere, kan du logge inn.'));
    if($('share-dlg').open)delInfo();
    if(!itemsPå){itemsPå=true;stopp.push(FB.onSnapshot(C('lists',id,'items'),s=>{if(my!==runde)return;loaded=true;items=s.docs.map(x=>({id:x.id,d:x.data()}));draw()},nektet));
      // Husk bøtta under «Delt med meg»
      if(user)vær(id,my);
      if(user&&!isOwner)FB.setDoc(D('invites',mail(),'lists',id),{at:Date.now()}).catch(()=>{})}
    draw();
  };
  stopp.push(FB.onSnapshot(D('lists',id),s=>{if(my!==runde)return;
    if(!s.exists()){if(!s.metadata.fromCache)hide(T('Fant ikke bøtta'),T('Den kan være slettet.'),T('Sjekk lenken, eller be eieren om en ny.'));return}
    liste=s.data();oppdater()},nektet));
  if(user)stopp.push(FB.onSnapshot(D('lists',id,'people',mail()),s=>{if(my!==runde)return;rolle=s.exists()?s.data().role:null;rolleKlar=true;
    if(s.exists()&&s.data().uid!==me)FB.updateDoc(D('lists',id,'people',mail()),{uid:me,name:myName()}).catch(()=>{});
    oppdater()},()=>{rolle=null;rolleKlar=true;oppdater()}));
}
$('ny').onsubmit=async e=>{e.preventDefault();const name=$('ny-navn').value.trim();if(!name||!user)return;const id=FB.doc(C('lists')).id;
  try{await FB.setDoc(D('lists',id),{name,owner:me,ownerName:myName(),link:'none',at:Date.now()});$('ny-navn').value='';location.hash='#/b/'+id}catch{toast(T('Bøtta ble ikke laget. Prøv igjen.'))}};

// ---- Deling (bare eieren) ----
const INFO={none:T('Bare du og de du inviterer, kan åpne bøtta.'),view:T('Alle som får lenken, kan se bøtta og fornavnene til dem som er med. De trenger ikke logge inn. Innloggede ser også Google-bilde, fullt navn og hvem som er inne.'),edit:T('Alle som får lenken og logger inn med Google, kan endre og slette ting i bøtta, og ser hvem som er med og inne.')};
function delInfo(){for(const b of $('link').children)b.setAttribute('aria-pressed',b.dataset.v===liste.link);$('link-info').textContent=INFO[liste.link]||''}
let folkNå=[],delId=null,delApen=null,nyRolle='edit',nyInvitert=null;
const chip=(t,på,fn,k='e-chip')=>{const b=document.createElement('button');b.type='button';b.className=k;b.textContent=t;if(på!==null)b.setAttribute('aria-pressed',på);b.onclick=fn;return b};
const PIL='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5L16 12L9 19"/></svg>';
// Én linje om gangen er åpen: «inviter» eller en e-postadresse
function delÅpne(k){delApen=delApen===k?null:k;tegnDel();if(delApen==='inviter')$('mail').focus({preventScroll:true});$('s-folk').querySelector('[aria-expanded=true]')?.closest('.e-rad').scrollIntoView({block:'nearest'})}
function tegnDel(){
  const id=delId,inv=delApen==='inviter';$('acc').classList.toggle('apen',inv);$('inviter').setAttribute('aria-expanded',inv);$('invite-inn').hidden=!inv;
  $('rolle').replaceChildren(...Object.entries(ROLLE).map(([k,t])=>chip(t,k===nyRolle,()=>{nyRolle=k;tegnDel()})));
  const jeg=person(me,user?.displayName||myName()),fjes=(p)=>{const f=document.createElement('span');f.className='rund';f.setAttribute('aria-hidden','true');f.style.background=farge(p.id);ansikt(f,p.navn,p.bilde);return f},tekst=(b,s)=>{const t=document.createElement('span'),x=document.createElement('b'),y=document.createElement('small');x.textContent=b;y.textContent=s;t.append(x,y);return t},rolle=t=>{const r=document.createElement('span');r.className='p-rolle';r.textContent=t;return r};
  const eier=document.createElement('li');eier.className='p-eier';eier.append(fjes({...jeg,bilde:jeg.bilde||user?.photoURL}),tekst(jeg.navn,mail()),rolle(T('Eier')));
  $('people').replaceChildren(eier,...folkNå.map(({m,d})=>{
    const på=delApen===m,p=person(d.uid||m,str(d.name)||m),li=document.createElement('li'),k=document.createElement('button');li.className='e-rad';li.dataset.m=m;k.type='button';k.className='e-linje';k.setAttribute('aria-expanded',på);
    k.append(fjes(p),tekst(p.navn,p.navn===m?T('Invitert'):m),rolle(ROLLE[d.role]||''));k.insertAdjacentHTML('beforeend',PIL);k.onclick=()=>delÅpne(m);li.append(k);if(!på)return li;
    const inn=document.createElement('div'),r1=document.createElement('div'),r2=document.createElement('div');inn.className='e-inn';r1.className=r2.className='s-rad';r1.setAttribute('role','group');r1.setAttribute('aria-label',T('Tilgang for {0}',m));
    r1.append(...Object.entries(ROLLE).map(([n,t])=>chip(t,n===d.role,async()=>{if(n===d.role)return;try{await FB.updateDoc(D('lists',id,'people',m),{role:n});if(n==='edit')for(const x of foresp)if(x.d.email===m)FB.deleteDoc(D('lists',id,'requests',x.id)).catch(()=>{})}catch{fail()}})));
    r2.append(chip(T('Kopier invitasjon'),null,()=>kopier(T('Hei! Jeg har delt bøtta «{0}» med deg i Bucky. Logg inn med {1} her: {2}',liste.name,m,url(id)),T('Invitasjonen er kopiert. Lim den inn i en melding.')),'e-chip lys'));
    if(d.uid)r2.append(chip(T('Gjør til eier'),null,async()=>{if(await spør(T('Gi bort bøtta?'),T('{0} blir eier og bestemmer hvem som har tilgang. Du kan fortsatt redigere.',m),T('Gjør til eier')))try{await giBort(id,m,d)}catch{fail()}},'e-chip lys'));
    r2.append(chip(T('Fjern tilgang'),null,async()=>{try{await fjern(id,m);if(d.uid)FB.deleteDoc(D('lists',id,'profiles',d.uid)).catch(()=>{})}catch{fail()}},'e-chip lys roed'));
    inn.append(r1,r2);li.append(inn);return li}));
}
function folk(l){folkNå=l;
  // En ny invitert åpnes og rulles fram
  if(nyInvitert&&l.some(x=>x.m===nyInvitert)){delApen=nyInvitert;nyInvitert=null;tegnDel();const fram=()=>$('people').querySelector('[aria-expanded=true]')?.closest('li').scrollIntoView({block:'nearest'});fram();setTimeout(fram,340);return}
  if(delApen&&delApen!=='inviter'&&!l.some(x=>x.m===delApen))delApen=null;tegnDel()}
async function fjern(id,m){const b=FB.writeBatch(db);b.delete(D('lists',id,'people',m));b.delete(D('invites',m,'lists',id));await b.commit()}
async function giBort(id,m,d){
  const b=FB.writeBatch(db);
  b.set(D('lists',id,'people',mail()),{role:'edit',uid:me,name:myName(),at:Date.now()});b.set(D('invites',mail(),'lists',id),{at:Date.now()});
  b.delete(D('lists',id,'people',m));b.delete(D('invites',m,'lists',id));
  b.update(D('lists',id),{owner:d.uid,ownerName:str(d.name)||m.split('@')[0]});
  await b.commit();toast(T('Bøtta har fått ny eier.'));
}
const navnHøyde=()=>{const t=$('nytt-navn');t.style.height='auto';t.style.height=t.scrollHeight+'px'};
// Navnet lagres når du er ferdig med å skrive
let delNavn='';
async function lagreNavn(){
  const id=delId,før=delNavn,name=$('nytt-navn').value.replace(/\s+/g,' ').trim();if(!id||name===før)return;
  if(!name){$('nytt-navn').value=før;navnHøyde();return}
  delNavn=name;try{await FB.updateDoc(D('lists',id),{name});toast(T('Navnet er lagret.'))}catch{delNavn=før;fail()}
}
$('nytt-navn').oninput=navnHøyde;$('nytt-navn').onchange=lagreNavn;$('nytt-navn').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();e.target.blur()}};
$('inviter').onclick=()=>delÅpne('inviter');
$('share').onclick=()=>{const id=delId=LID;delNavn=str(liste.name);delApen=null;nyRolle='edit';delInfo();$('nytt-navn').value=delNavn;$('mail').value='';folk([]);
  const m=småBucky.cloneNode(true),n=items.length,t=n?items.filter(x=>x.d.done).length/n:1;m.querySelector('.v').style.transform=`translateY(${Math.round(172*t)}px)`;m.querySelector('.tv').style.opacity=t<.2?1:0;$('s-bucky').replaceChildren(m);
  stoppFolk?.();stoppFolk=FB.onSnapshot(C('lists',id,'people'),s=>{if(id===LID)folk(s.docs.map(x=>({m:x.id,d:x.data()})))},()=>{});$('share-dlg').showModal();$('s-rull').scrollTop=0;navnHøyde()};
$('share-dlg').addEventListener('close',()=>{lagreNavn();stoppFolk?.();stoppFolk=null;delId=null});
$('share-close').onclick=()=>$('share-dlg').close();
$('mail').oninput=()=>$('mail').setCustomValidity('');
const siMail=t=>{$('mail').setCustomValidity(t);$('mail').reportValidity()};
$('invite').onsubmit=async e=>{e.preventDefault();const id=LID,m=$('mail').value.trim().toLowerCase();if(!m||m.includes('/'))return;
  if(m===mail())return siMail(T('Du eier allerede bøtta.'));
  if(folkNå.some(x=>x.m===m))return siMail(T('Allerede invitert. Endre tilgangen i listen under.'));
  nyInvitert=m;try{const b=FB.writeBatch(db);b.set(D('lists',id,'people',m),{role:nyRolle,at:Date.now()});b.set(D('invites',m,'lists',id),{at:Date.now()});for(const x of foresp)if(x.d.email===m)b.delete(D('lists',id,'requests',x.id));await b.commit();$('mail').value='';toast(T('{0} er invitert.',m));}catch{nyInvitert=null;delApen='inviter';tegnDel();$('mail').value=m;siMail(T('Ble ikke lagret. Prøv igjen.'))}};
$('link').onclick=async e=>{const v=e.target.closest('[data-v]')?.dataset.v;if(!v||v===liste.link)return;try{await FB.updateDoc(D('lists',LID),{link:v})}catch{delInfo();fail()}};
$('kopier').onclick=()=>kopier(url(LID),liste.link==='none'?T('Lenken er kopiert. Bare inviterte kan åpne den.'):T('Lenken er kopiert.'));
$('slett').onclick=async()=>{const id=LID,navn=liste.name;
  if(!await spør(T('Slette bøtta?'),T('«{0}» og alt i den blir borte for alle. Det kan ikke angres.',navn),T('Slett for godt')))return;
  try{
    const [i,p]=await Promise.all([FB.getDocs(C('lists',id,'items')),FB.getDocs(C('lists',id,'people'))]);
    // Selve bøtta slettes sist, fordi reglene slår opp eieren der
    for(const f of stopp)f();stopp=[];
    const pr=await FB.getDocs(C('lists',id,'profiles')).catch(()=>({docs:[]}));
    for(const x of pr.docs)await FB.deleteDoc(D('lists',id,'profiles',x.id)).catch(()=>{});
    const sp=await FB.getDocs(C('lists',id,'requests')).catch(()=>({docs:[]}));
    for(const x of sp.docs)await FB.deleteDoc(D('lists',id,'requests',x.id)).catch(()=>{});
    for(const x of p.docs)await fjern(id,x.id);
    await Promise.all(i.docs.map(x=>FB.deleteDoc(D('lists',id,'items',x.id))));
    runde++;
    await FB.deleteDoc(D('lists',id));location.hash='';vis();toast(T('Bøtta er slettet.'));
  }catch{toast(T('Fikk ikke slettet alt. Prøv igjen.'));vis()}};

// ---- Flytt den gamle, felles listen inn som eierens første bøtte (én gang) ----
let flytter=false;
async function flytt(){
  if(flytter||!user)return;flytter=true;const uid=me,merke=D('users',uid);
  try{
    const m=await FB.getDoc(merke);if(m.exists()||m.metadata.fromCache)return;
    let red;try{red=await FB.getDocs(FB.collection(db,gammel('editors')))}catch(e){if(e?.code==='permission-denied')await FB.setDoc(merke,{flyttet:Date.now()});return}
    const [ting,sett]=await Promise.all([FB.getDocs(FB.collection(db,gammel('items'))),FB.getDoc(FB.doc(db,gammel('settings'),'list'))]);
    if([red,ting].some(x=>x.metadata.fromCache)||me!==uid)return;
    if(ting.docs.length){
      const id='forste-'+uid;
      await FB.setDoc(D('lists',id),{name:'Vår bucket list',owner:uid,ownerName:myName(),link:sett.exists()&&sett.data().open===true?'view':'none',at:Date.now()});
      for(const x of ting.docs){const d={...x.data()};delete d.img;await FB.setDoc(D('lists',id,'items',x.id),d)}
      for(const x of red.docs){if(x.id===mail())continue;await FB.setDoc(D('lists',id,'people',x.id),{role:'edit',at:Date.now()});await FB.setDoc(D('invites',x.id,'lists',id),{at:Date.now()})}
    }
    await FB.setDoc(merke,{flyttet:Date.now()});
  }finally{flytter=false}
}

if(typeof firebaseConfig==='undefined'||!firebaseConfig.projectId){$('count').textContent=T('Nesten klar');note(T('Lim inn oppsettet fra Firebase i config.js, og last opp mappen på nytt.'))}
else{
  const app=FB.initializeApp(firebaseConfig);auth=FB.getAuth(app);db=FB.getFirestore(app);
  const treg=setTimeout(()=>note(T('Får ikke kontakt med innloggingen. Sjekk nettet, og last siden på nytt.')),10000);
  FB.onAuthStateChanged(auth,u=>{clearTimeout(treg);user=u;me=u?.uid||null;konto();vis()});
  addEventListener('hashchange',()=>{if(auth)vis()});
}
}
