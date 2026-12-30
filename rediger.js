// Datoer kan være en dag (2027-01-16), en uke (2027-W02) eller en måned (2027-01)
const NÅR=(()=>{
  const MND=L.mnd;
  const P=L.dagtegn;
  const p=n=>String(n).padStart(2,'0'),iso=d=>`${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}`,pluss=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
  const mandag=d=>pluss(d,-((d.getDay()+6)%7));
  // Uken hører til året der torsdagen ligger
  function uke(d){const t=pluss(mandag(d),3),å=t.getFullYear(),m1=mandag(new Date(å,0,4));return `${å}-W${p(Math.round((mandag(d)-m1)/6048e5)+1)}`}
  const ukestart=(å,n)=>pluss(mandag(new Date(å,0,4)),(n-1)*7);
  // {type, d: første dag, slutt: siste dag}, eller null
  function les(s){
    let m;s=typeof s==='string'?s:'';
    if(m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(s)){const d=new Date(+m[1],m[2]-1,+m[3]);return iso(d)===s?{type:'dag',d,slutt:d}:null}
    if(m=/^(\d{4})-W(\d\d)$/.exec(s)){const d=ukestart(+m[1],+m[2]);return uke(d)===s?{type:'uke',d,slutt:pluss(d,6),år:+m[1],nr:+m[2]}:null}
    if(m=/^(\d{4})-(\d\d)$/.exec(s))return +m[2]>0&&+m[2]<13?{type:'mnd',d:new Date(+m[1],m[2]-1,1),slutt:new Date(+m[1],+m[2],0)}:null;
    return null;
  }
  function tekst(s){const v=les(s);if(!v)return '';const å=v.d.getFullYear(),m=MND[v.d.getMonth()];return v.type==='dag'?`${v.d.getDate()}${P} ${m} ${å}`:v.type==='uke'?`${L.uke} ${v.nr}, ${v.år}`:`${m} ${å}`}
  // Sorteres etter siste mulige dag. Er den lik, kommer det mest presise først
  const nøkkel=s=>{const v=les(s);return v?iso(v.slutt)+{dag:0,uke:1,mnd:2}[v.type]:'9'};
  const spenn=(a,b)=>a.getMonth()===b.getMonth()?`${a.getDate()}${P}–${b.getDate()}${P} ${MND[b.getMonth()]}`:`${a.getDate()}${P} ${MND[a.getMonth()]} – ${b.getDate()}${P} ${MND[b.getMonth()]}`;
  return {MND,iso,pluss,mandag,uke,les,tekst,nøkkel,spenn,mnd:d=>iso(d).slice(0,7)};
})();
// Tekstfelt som vokser med teksten. Rullefelt bare hvis det når største høyde
const VOKS=t=>{t.style.height='auto';t.style.height=t.scrollHeight+t.offsetHeight-t.clientHeight+'px';t.style.overflowY=t.scrollHeight>t.clientHeight+1?'auto':'hidden'};
for(const i of ['e-title','nytt-navn']){const t=document.getElementById(i);let b=0;new ResizeObserver(()=>{if(t.offsetWidth&&t.offsetWidth!==b){b=t.offsetWidth;VOKS(t)}}).observe(t);document.fonts?.ready.then(()=>{if(t.offsetWidth)VOKS(t)})}
// Menyen for å redigere en aktivitet. Kortet åpner seg, og én linje om gangen folder seg ut
const REDIGER=(()=>{
  const $=i=>document.getElementById(i),stor=t=>t&&t[0].toUpperCase()+t.slice(1),el=(tag,k,t)=>{const e=document.createElement(tag);if(k)e.className=k;if(t!==undefined)e.textContent=t;if(tag==='button')e.type='button';return e};
  const valg=(t,på,fn,k)=>{const b=el('button',k||'e-chip',t);b.setAttribute('aria-pressed',!!på);b.onclick=fn;return b};
  const FELT=['title','cat','place','when','done','note','mem'];
  let v={},start={},emoji,emojiStart,apen=null,måte='',husk={},vist=new Date(),K;
  const idag=()=>{const d=new Date();return new Date(d.getFullYear(),d.getMonth(),d.getDate())};
  const rader=[...document.querySelectorAll('#edit .e-rad')];
  const les=()=>({...v,title:$('e-title').value.replace(/\s+/g,' ').trim(),place:$('e-place').value.trim(),note:$('e-note').value.trim(),mem:$('e-mem').value.trim()});
  // Bare det som er endret, så dere ikke skriver over hverandre
  function endret(){const n=les(),ut={};for(const k of FELT)if(n[k]!==start[k])ut[k]=n[k];if(emoji!==emojiStart)ut.img={emoji};return ut}
  const høyde=()=>VOKS($('e-title'));
  function åpne(k){
    apen=apen===k?null:k;
    if(apen==='dato'){const x=NÅR.les(v.done||v.when);måte=v.done?'dag':x?.type||'';husk={};if(x)husk[x.type]=v.done||v.when;vist=x?.d||idag()}
    tegn();const r=rader.find(r=>r.dataset.k===apen);
    if(r){r.querySelector('input,textarea')?.focus({preventScroll:true});r.scrollIntoView({block:'nearest'})}
  }
  const nå=()=>v.done||v.when;
  function sett(s){if(v.done)v.done=s;else v.when=s;const x=NÅR.les(s);if(x)husk[x.type]=s;tegn()}
  function velgMåte(m){
    måte=m;if(!m){v.when='';tegn();return}
    // Fra dag til uke eller måned: ta med det du alt har valgt
    const x=NÅR.les(v.when),presis={dag:0,uke:1,mnd:2};
    if(husk[m])v.when=husk[m];else if(x&&presis[x.type]<presis[m])v.when=m==='uke'?NÅR.uke(x.d):NÅR.mnd(x.type==='uke'?NÅR.pluss(x.d,3):x.d);
    const y=NÅR.les(v.when);if(y)vist=y.type==='uke'&&m==='uke'?NÅR.pluss(y.d,3):y.d;tegn();
  }
  function kalender(){
    const b=$('e-kal'),d=idag(),ferdig=!!v.done;b.replaceChildren();$('e-mate').hidden=ferdig;
    $('e-mate').replaceChildren(...[['',T('Når som helst')],['dag',T('Dag')],['uke',T('Uke')],['mnd',T('Måned')]].map(([m,t])=>valg(t,måte===m,()=>velgMåte(m))));
    if(!måte)return;
    const lør=d.getDay()===0?d:NÅR.pluss(NÅR.mandag(d),5),snar=ferdig?[[T('I dag'),NÅR.iso(d)],[T('I går'),NÅR.iso(NÅR.pluss(d,-1))]]:måte==='dag'?[[T('I helgen'),NÅR.iso(lør)],[T('Neste helg'),NÅR.iso(NÅR.pluss(NÅR.mandag(d),12))]]:måte==='uke'?[[T('Denne uken'),NÅR.uke(d)],[T('Neste uke'),NÅR.uke(NÅR.pluss(d,7))]]:[[T('Denne måneden'),NÅR.mnd(d)],[T('Neste måned'),NÅR.mnd(new Date(d.getFullYear(),d.getMonth()+1,1))]];
    const s=el('div','e-snar');s.append(...snar.map(([t,x])=>valg(t,nå()===x,()=>{const y=NÅR.les(x);vist=y.type==='uke'?NÅR.pluss(y.d,3):y.d;sett(x)})));
    const å=vist.getFullYear(),m=vist.getMonth(),blaH=måte==='mnd'?12:1,hode=el('div','e-bla'),bla=(n,t,sti)=>{const k=el('button');k.setAttribute('aria-label',t);k.innerHTML=`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${sti}"/></svg>`;k.onclick=()=>{vist=new Date(å,m+n*blaH,1);tegn();b.querySelectorAll('.e-bla button')[n<0?0:1].focus({preventScroll:true})};return k},tt=el('strong','',måte==='mnd'?String(å):`${NÅR.MND[m]} ${å}`);
    tt.setAttribute('aria-live','polite');hode.append(bla(-1,måte==='mnd'?T('Forrige år'):T('Forrige måned'),'M15 5L8 12L15 19'),tt,bla(1,måte==='mnd'?T('Neste år'):T('Neste måned'),'M9 5L16 12L9 19'));b.append(s,hode);
    const g=el('div','e-'+måte);
    if(måte==='dag'){
      for(const u of T('ma ti on to fr lø sø').split(' '))g.append(el('span','',u));
      const antall=new Date(å,m+1,0).getDate(),før=(new Date(å,m,1).getDay()+6)%7;
      for(let n=1;n<=antall;n++){const x=new Date(å,m,n),i=NÅR.iso(x),k=valg('',nå()===i,()=>sett(i),'e-d'+(+x===+d?' idag':''));k.append(el('span','',n));k.setAttribute('aria-label',NÅR.tekst(i));if(n===1)k.style.gridColumnStart=før+1;g.append(k)}
    }else if(måte==='uke'){
      // Ukene der torsdagen ligger i denne måneden
      for(let x=NÅR.mandag(new Date(å,m,1));;x=NÅR.pluss(x,7)){const t=NÅR.pluss(x,3);if(t<new Date(å,m,1))continue;if(t>new Date(å,m+1,0))break;
        const u=NÅR.uke(x),k=valg('',nå()===u,()=>sett(u),'e-u');k.append(el('b','',T('Uke {0}',+u.slice(6))),el('span','',NÅR.spenn(x,NÅR.pluss(x,6))));g.append(k)}
    }else NÅR.MND.forEach((t,i)=>{const x=NÅR.mnd(new Date(å,i,1));g.append(valg(stor(t),nå()===x,()=>sett(x),'e-m'))});
    b.append(g);
  }
  function tegn(){
    const n=les(),ferdig=!!v.done,e=emoji||K.forslag(n.title,v.cat);
    $('edit').classList.toggle('apen',!!apen);$('e-topp').classList.toggle('done',ferdig);K.scene($('e-topp'),e,v.cat);
    $('e-emo').firstChild.textContent=e;$('e-emo').className=emoji?'':'tom';$('e-emo').setAttribute('aria-label',emoji?T('Bytt emoji'):T('Legg til emoji'));
    $('e-cat').replaceChildren(...K.kategorier.map(c=>valg(T(c),c===v.cat,()=>{v.cat=c;tegn();$('e-cat').querySelector('[aria-pressed=true]').focus({preventScroll:true})})));
    const verdi={mem:n.mem||T('Hvordan var det?'),dato:stor(NÅR.tekst(nå()))||T('Når som helst'),place:n.place||T('Legg til sted'),note:n.note||T('Skriv et notat')},har={mem:n.mem,dato:nå(),place:n.place,note:n.note};
    for(const r of rader){const k=r.dataset.k,på=k===apen,t=r.querySelector('b');r.querySelector('.e-linje').setAttribute('aria-expanded',på);r.querySelector('.e-inn').hidden=!på;t.textContent=verdi[k];t.classList.toggle('tomt',!har[k]);if(k==='mem')r.hidden=!ferdig}
    $('e-datonavn').textContent=ferdig?T('Gjort'):T('Når');
    $('e-gjort').setAttribute('aria-pressed',ferdig);$('e-gjort').lastChild.textContent=ferdig?T('Gjort!'):T('Marker som gjort');
    if(apen==='dato')kalender();
  }
  function lukk(){$('dlg').close()}
  async function avbryt(){if(!Object.keys(endret()).length||await K.spør(T('Forkaste endringene?'),T('Det du har endret her, blir ikke lagret.'),T('Forkast')))if($('dlg').open)lukk()}
  function vis(d,rad){
    start=Object.fromEntries(FELT.map(k=>[k,typeof d[k]==='string'?d[k]:'']));start.title=start.title.replace(/\s+/g,' ').trim();for(const k of ['place','note','mem'])start[k]=start[k].trim();
    v={...start};emoji=emojiStart=d.emoji;apen=null;$('e-feil').hidden=true;$('e-lagre').disabled=false;
    for(const k of ['title','place','note','mem'])$('e-'+k).value=start[k];
    tegn();if(!$('dlg').open)$('dlg').showModal();$('e-rull').scrollTop=0;høyde();if(rad)åpne(rad);
  }
  function init(k){
    K=k;
    for(const r of rader)r.querySelector('.e-linje').onclick=()=>åpne(r.dataset.k);
    $('e-title').oninput=()=>{$('e-feil').hidden=true;høyde();tegn()};$('e-place').oninput=$('e-note').oninput=$('e-mem').oninput=tegn;
    $('e-title').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();e.target.blur()}};
    $('e-place').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();e.target.blur();åpne('place')}};
    
    $('e-emo').onclick=()=>K.velgEmoji(les().title,v.cat,emoji||'',e=>{emoji=e;tegn()});
    $('e-gjort').onclick=()=>{const d=NÅR.iso(idag());v.done=v.done?'':start.done||d;apen=null;tegn()};
    $('cancel').onclick=avbryt;$('dlg').addEventListener('cancel',e=>{e.preventDefault();avbryt()});
    $('edit').onsubmit=async e=>{e.preventDefault();const n=endret(),f=$('e-feil');
      if(!les().title){f.textContent=T('Skriv hva dere skal gjøre.');f.hidden=false;$('e-title').focus();return}
      f.hidden=true;if(!Object.keys(n).length)return lukk();
      $('e-lagre').disabled=true;const ok=await K.lagre(n,!start.done&&!!n.done,()=>$('dlg').open&&lukk());$('e-lagre').disabled=false;
      if(!ok){f.textContent=T('Ble ikke lagret. Prøv igjen.');f.hidden=false}};
  }
  return {init,vis};
})();
