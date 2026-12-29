// Den ekte siden har ingen '--' i adressen. Alle testversjoner har det, og bruker sin egen liste.
const TEST=location.hostname.includes('--');
const samling=navn=>TEST?'test/data/'+navn:navn;
if(TEST){
  const m=document.createElement('p');m.id='testmerke';m.textContent='Testversjon med egen liste. Ingenting her påvirker den ekte siden.';
  m.style.cssText='margin:0;padding:8px 20px;text-align:center;font-weight:700;background:#1a2140;color:#fff';
  document.body.prepend(m);
}
{
const $=i=>document.getElementById(i), CATS=['Reise','Natur','Mat','Kultur','Aktivitet','Annet'];
const IDEAS=['Se nordlyset fra en hytte','Bade i sjøen i januar','Spise oss gjennom en ny by'];
for(const s of ['new-cat','e-cat'])$(s).innerHTML=CATS.map(c=>`<option>${c}</option>`).join('');
const rows=new Map(), chain={};
let db,auth,user=null,me=null,isOwner=false,isOpen=null,canEdit=false,items=[],loaded=false,filter='alle',editing=null,undoFn=null,tt;
const pad=n=>String(n).padStart(2,'0'), today=()=>{const d=new Date();return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`};
const fmt=s=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(s||'');return m?new Date(+m[1],m[2]-1,+m[3]).toLocaleDateString('nb-NO',{day:'numeric',month:'long',year:'numeric'}):''};
const str=v=>typeof v==='string'?v:'';
const joined=d=>Object.keys(d.joined||{}).filter(k=>str(d.joined[k]));
const note=t=>{$('note').textContent=t;$('note').hidden=!t};
function toast(m,fn){$('t-m').textContent=m;undoFn=fn||null;$('undo').hidden=!fn;$('toast').hidden=false;clearTimeout(tt);tt=setTimeout(()=>$('toast').hidden=true,fn?8000:4500)}
// Én skriving om gangen per punkt
function save(id,fn){
  const p=(chain[id]||Promise.resolve()).then(()=>fn(FB.doc(db,samling('items'),id)));
  chain[id]=p.catch(()=>{});
  return p.then(()=>true,e=>{toast(e?.code==='permission-denied'?'Ble ikke lagret. Du har kanskje ikke redigeringstilgang.':'Ble ikke lagret. Prøv igjen.');return false});
}
function mk(id){
  const li=document.createElement('li');
  li.innerHTML=`<figure hidden><img alt="" loading="lazy"><figcaption></figcaption></figure><button class="tick" data-a="tick"><svg viewBox="0 0 24 24" fill="none" stroke="light-dark(#fff,#08222c)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l5 5L20 7"/></svg></button><h3></h3><button data-a="edit">Rediger</button><div class="body"><p class="meta"></p><p class="txt"></p><p class="mem"></p><div class="foot"><button class="join" data-a="join">Jeg er med</button><span class="who"></span></div></div>`;
  li.dataset.id=id;const m=li.querySelector('figure img');m.onerror=()=>{m.parentNode.hidden=true;li.classList.remove('has')};return li;
}
function fill(li,d){
  const s=c=>li.querySelector(c),set=(c,t)=>{const e=s(c);if(e.textContent!==t)e.textContent=t;e.hidden=!t};
  const done=!!str(d.done),j=joined(d),title=str(d.title)||'Uten tittel';
  li.className=done?'done':'';set('h3',title);
  const f=s('figure'),m=s('figure img'),b0=BILDER.ok(d.img)?d.img:null;
  if(b0&&m.getAttribute('src')!==b0.src){f.hidden=false;m.src=b0.src;BILDER.kreditt(s('figcaption'),b0)}
  if(!b0){f.hidden=true;m.removeAttribute('src')}
  li.classList.toggle('has',!f.hidden);
  set('.meta',[str(d.cat),str(d.place),done?'Gjort '+fmt(d.done):fmt(d.when)].filter(Boolean).join(' · '));
  set('.txt',str(d.note));set('.mem',str(d.mem));
  set('.who',j.length?j.map(i=>d.joined[i]).join(', ')+' er med':'');
  const t=s('.tick');t.disabled=!canEdit;t.setAttribute('aria-pressed',done);t.setAttribute('aria-label',(done?'Gjort: ':'Marker som gjort: ')+title);
  const e=s('[data-a=edit]');e.hidden=!canEdit;e.setAttribute('aria-label','Rediger '+title);
  const b=s('.join');b.hidden=!canEdit||!me;b.setAttribute('aria-pressed',j.includes(me));
}
function draw(){
  if(!loaded)return;
  const n=items.length,k=items.filter(x=>x.d.done).length;
  $('count').textContent=n?`${k} av ${n} gjort`:'Bøtta er tom ennå';
  $('water').style.transform=`translateY(${n?Math.round(150-150*k/n):160}px)`;
  $('add').hidden=!canEdit;$('tools').hidden=!n;
  for(const b of $('tabs').children)b.setAttribute('aria-pressed',b.dataset.f===filter);
  const q=$('q').value.trim().toLowerCase(),so=$('sort').value;
  const at=x=>+x.d.at||0;
  const vis=items.filter(({d})=>(filter==='alle'||(filter==='gjort')===!!d.done)&&(!q||[d.title,d.cat,d.place,d.note,d.mem].map(str).join(' ').toLowerCase().includes(q)))
   .sort((a,b)=>(so==='folk'?joined(b.d).length-joined(a.d).length:so==='dato'?(str(a.d.done||a.d.when)||'9').localeCompare(str(b.d.done||b.d.when)||'9'):0)||at(b)-at(a));
  const ids=new Set(vis.map(x=>x.id));
  for(const [id,li] of rows)if(!ids.has(id)){li.remove();rows.delete(id)}
  vis.forEach((x,i)=>{let li=rows.get(x.id);if(!li)rows.set(x.id,li=mk(x.id));fill(li,x.d);if($('list').children[i]!==li)$('list').insertBefore(li,$('list').children[i]||null)});
  $('empty').hidden=!!vis.length;
  if(!vis.length){
    $('e-h').textContent=n?'Ingen treff':'Hva skal vi finne på?';
    $('e-p').textContent=n?'Prøv et annet søk eller filter.':canEdit?'Skriv inn det første dere vil gjøre sammen, eller start med en av disse:':'Ingen har lagt til noe ennå.';
    $('ideas').innerHTML=!n&&canEdit?IDEAS.map(t=>`<button>${t}</button>`).join(''):'';
  }
}
function edit(id,v){
  const d=items.find(x=>x.id===id)?.d;if(!d&&!v)return;editing=id;
  const s=v||{title:d.title,cat:d.cat,place:d.place,when:d.when,done:d.done,note:d.note,mem:d.mem};
  for(const k of FIELDS)$('e-'+k).value=str(s[k]);
  const b=BILDER.ok(d?.img)?d.img:null;ePic.tøm(b);$('e-pic-q').value='';
  if(!b)ePic.finn(str(d.title),str(d.cat),false);
  if(!$('dlg').open)$('dlg').showModal();
}
const FIELDS=['title','cat','place','when','done','note','mem'];
const vals=()=>Object.fromEntries(FIELDS.map(k=>[k,$('e-'+k).value.trim()]));

// ---- Bilder ----
const nyPic=BILDER.velger($('new-pic')),ePic=BILDER.velger($('e-pic'));
let picT=0,picFor='';
const picKey=()=>$('new-title').value.trim()+'|'+$('new-cat').value;
function nyttBilde(){
  clearTimeout(picT);const t=$('new-title').value.trim();
  if(t.length<3){picFor='';nyPic.tøm();$('new-pic').hidden=true;return}
  picT=setTimeout(()=>{if(picKey()===picFor)return;picFor=picKey();$('new-pic').hidden=false;nyPic.finn(t,$('new-cat').value,true)},700);
}
$('new-title').addEventListener('input',nyttBilde);$('new-cat').addEventListener('change',nyttBilde);
const finnBilde=()=>{const d=items.find(x=>x.id===editing)?.d;ePic.finn($('e-pic-q').value.trim()||$('e-title').value.trim(),$('e-pic-q').value.trim()?'':str(d?.cat),false)};
$('e-pic-go').onclick=finnBilde;
$('e-pic-q').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();finnBilde()}};

$('add').onsubmit=async e=>{e.preventDefault();const title=$('new-title').value.trim();if(!title||!db)return;
  const doc={title,cat:$('new-cat').value,at:Date.now(),done:'',joined:{[me]:myName()}};
  const klar=picFor===picKey()&&(nyPic.valgt||nyPic.rørt),bilde=klar?nyPic.valgt:null;if(bilde)doc.img=bilde;
  $('new-title').value='';nyttBilde();const id=FB.doc(FB.collection(db,samling('items'))).id;
  filter=filter==='gjort'?'alle':filter;$('q').value='';
  if(!await save(id,r=>FB.setDoc(r,doc))){if(!$('new-title').value)$('new-title').value=title;return}
  // Rakk ikke forslagene å komme, legges det beste til når det er klart
  if(!klar)BILDER.forslag(title,doc.cat).then(r=>{if(r[0]&&items.some(x=>x.id===id&&!x.d.img))save(id,q=>FB.updateDoc(q,{img:r[0]}))},()=>{})};
$('ideas').onclick=e=>{if(e.target.tagName==='BUTTON'){$('new-title').value=e.target.textContent;$('new-title').focus();nyttBilde()}};
$('list').onclick=e=>{const b=e.target.closest('[data-a]');if(!b||!canEdit)return;const id=b.closest('li').dataset.id,d=items.find(x=>x.id===id)?.d;if(!d)return;
  if(b.dataset.a==='edit')edit(id);
  if(b.dataset.a==='join'&&me)save(id,r=>FB.updateDoc(r,{['joined.'+me]:joined(d).includes(me)?FB.deleteField():myName()}));
  if(b.dataset.a==='tick'){const old=str(d.done);save(id,r=>FB.updateDoc(r,{done:old?'':today()})).then(ok=>ok&&toast(old?'Satt tilbake til gjenstår':'Gjort! Bøtta fylles.',()=>save(id,r=>FB.updateDoc(r,{done:old}))))}};
$('edit').onsubmit=async e=>{e.preventDefault();const v=vals(),id=editing;if(!v.title)return;if(ePic.rørt)v.img=ePic.valgt||FB.deleteField();if(await save(id,r=>FB.updateDoc(r,v))){$('dlg').close()}};
$('cancel').onclick=()=>$('dlg').close();
$('dlg').onclose=()=>{editing=null};
$('del').onclick=async()=>{const id=editing,d=items.find(x=>x.id===id)?.d;if(!d){$('dlg').close();return}
  const copy=JSON.parse(JSON.stringify(d));if(await save(id,r=>FB.deleteDoc(r))){$('dlg').close();toast('Slettet',()=>save(id,r=>FB.setDoc(r,copy)))}};
$('undo').onclick=()=>{$('toast').hidden=true;undoFn?.()};
$('tabs').onclick=e=>{if(e.target.dataset.f){filter=e.target.dataset.f;draw()}};
$('q').oninput=$('sort').onchange=()=>draw();

// ---- Innlogging og tilgang ----
const mail=()=>(user?.email||'').toLowerCase();
const myName=()=>((user?.displayName||'').trim().split(/\s+/)[0]||mail().split('@')[0]||'En venn').slice(0,40);
let stopItems=null,stopPeople=null,round=0;
function hide(count,msg){loaded=false;items=[];for(const li of rows.values())li.remove();rows.clear();$('add').hidden=$('tools').hidden=$('empty').hidden=true;$('water').style.transform='translateY(160px)';$('count').textContent=count;note(msg)}
async function refresh(){
  const my=++round;stopItems?.();stopItems=null;stopPeople?.();stopPeople=null;canEdit=isOwner=false;
  $('login').hidden=!!user;$('logout').hidden=!user;$('share').hidden=true;$('whoami').textContent=user?'Logget inn som '+mail():'';
  me=user?.uid||null;
  if(user){
    // Bare eieren får lese hele oversikten over redaktører
    isOwner=await new Promise(ok=>{stopPeople=FB.onSnapshot(FB.collection(db,samling('editors')),s=>{if(my===round&&!s.metadata.fromCache){people(s.docs.map(d=>d.id));ok(true)}},()=>ok(false))});
    if(my!==round)return;
    canEdit=isOwner||await FB.getDoc(FB.doc(db,samling('editors'),mail())).then(s=>s.exists(),()=>false);
    if(my!==round)return;
    $('share').hidden=!isOwner;
  }
  if(!canEdit&&!isOpen){$('dlg').close();
    return hide('Listen er privat',user?'Du har ikke tilgang ennå. Be eieren av listen legge til '+mail()+'.':'Logg inn med Google-kontoen du er invitert med for å se listen.')}
  note(canEdit?'':user?'Du ser på listen. Be eieren legge til '+mail()+' hvis du skal kunne redigere.':'Du ser på listen. Er du invitert til å redigere, kan du logge inn.');
  stopItems=FB.onSnapshot(FB.collection(db,samling('items')),s=>{if(my!==round)return;loaded=true;items=s.docs.map(x=>({id:x.id,d:x.data()}));draw()},
    ()=>{if(my===round){canEdit=false;$('dlg').close();hide('Får ikke hentet listen','Du har kanskje ikke tilgang lenger. Last siden på nytt for å prøve igjen.')}});
}
function people(list){
  $('people').replaceChildren(...list.map(m=>{const li=document.createElement('li'),s=document.createElement('span'),b=document.createElement('button');s.textContent=m;b.textContent='Fjern';b.setAttribute('aria-label','Fjern '+m);
    b.onclick=()=>FB.deleteDoc(FB.doc(db,samling('editors'),m)).catch(fail);li.append(s,b);return li}));
}
const fail=()=>toast('Ble ikke lagret. Prøv igjen.');
const inBox=m=>{$('invite').querySelector('input').setCustomValidity(m);$('invite').reportValidity()};
$('mail').oninput=()=>$('mail').setCustomValidity('');
$('invite').onsubmit=async e=>{e.preventDefault();const m=$('mail').value.trim().toLowerCase();if(!m||m.includes('/'))return;
  try{await FB.setDoc(FB.doc(db,samling('editors'),m),{at:Date.now()});$('mail').value=''}catch{inBox('Ble ikke lagret. Prøv igjen.')}};
$('open').onchange=async()=>{const v=$('open').checked;try{await FB.setDoc(FB.doc(db,samling('settings'),'list'),{open:v})}catch{$('open').checked=!v;fail()}};
$('share').onclick=()=>{$('open').checked=!!isOpen;$('share-dlg').showModal()};
$('share-close').onclick=()=>$('share-dlg').close();
$('login').onclick=async()=>{try{const p=new FB.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});await FB.signInWithPopup(auth,p)}
  catch(e){const c=e?.code||'';if(/popup-closed|cancelled/.test(c))return;
    toast(c==='auth/unauthorized-domain'?'Nettadressen er ikke godkjent i Firebase ennå (Authentication > Settings > Authorized domains).':c==='auth/operation-not-allowed'||c==='auth/configuration-not-found'?'Google-innlogging er ikke slått på i Firebase ennå.':c==='auth/popup-blocked'?'Nettleseren stoppet innloggingsvinduet. Tillat vinduet og prøv igjen.':'Innloggingen virket ikke. Åpne siden i Safari eller Chrome og prøv igjen.')}};
$('logout').onclick=()=>FB.signOut(auth);

if(typeof firebaseConfig==='undefined'||!firebaseConfig.projectId){$('count').textContent='Nesten klar';note('Lim inn oppsettet fra Firebase i config.js, og last opp mappen på nytt.')}
else{
  const app=FB.initializeApp(firebaseConfig);auth=FB.getAuth(app);db=FB.getFirestore(app);
  let known=false;
  const slow=setTimeout(()=>note('Får ikke kontakt med databasen. Sjekk nettet, og at Firestore er opprettet i Firebase.'),10000);
  const go=()=>{if(known&&isOpen!==null){clearTimeout(slow);refresh()}};
  FB.onAuthStateChanged(auth,u=>{user=u;known=true;go()});
  FB.onSnapshot(FB.doc(db,samling('settings'),'list'),s=>{const v=s.exists()&&s.data().open===true;if(v===isOpen)return;isOpen=v;$('open').checked=v;
    // En redaktør beholder visningen sin når eieren bytter
    if(canEdit&&loaded)return;go()},
    ()=>{isOpen=false;go()});
}
}
