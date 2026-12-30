// Språk. Norsk er grunnspråket, og hvert av de andre ligger i sin egen fil (sprak-en.js).
// Kategorier lagres alltid på norsk, så venner med ulikt språk ser samme bøtte.
const SPRÅK={nb:{navn:'Norsk',lang:'nb',velg:'Språk: norsk. Bytt språk',
  flagg:'<svg xmlns="http://www.w3.org/2000/svg" width="22" height="16" viewBox="0 0 22 16"><path d="M0 0H22V16H0Z" fill="#ba0c2f"/><path d="M0 8H22M8 0V16" stroke="#fff" stroke-width="4"/><path d="M0 8H22M8 0V16" stroke="#00205b" stroke-width="2"/></svg>',
  mnd:['januar','februar','mars','april','mai','juni','juli','august','september','oktober','november','desember'],dagtegn:'.',uke:'uke',tekst:{},ord:''},...window.SPRAK};
const KODE=(()=>{try{const k=localStorage.getItem('bucky-sprak');return Object.hasOwn(SPRÅK,k)?k:'nb'}catch{return 'nb'}})();
const L=SPRÅK[KODE];
function T(s,...a){const t=Object.hasOwn(L.tekst,s)?L.tekst[s]:s;return a.length?t.replace(/\{(\d)\}/g,(_,i)=>a[i]):t}
if(KODE!=='nb'){
  document.documentElement.lang=L.lang;
  const m=document.querySelector('meta[name=description]');m.content=T(m.content);
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,n=>/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT);
  while(w.nextNode()){const n=w.currentNode,s=n.data.trim();if(s)n.data=n.data.replace(s,()=>n.parentNode.dataset?.[KODE]||T(s))}
  for(const k of ['aria-label','placeholder','title'])for(const e of document.querySelectorAll(`[${k}]`))e.setAttribute(k,T(e.getAttribute(k)));
}
document.documentElement.classList.remove('bytter');
{
  const $=i=>document.getElementById(i),flagg=k=>{const m=new Image();m.alt='';m.src='data:image/svg+xml,'+encodeURIComponent(SPRÅK[k].flagg);return m};
  const vis=på=>{$('sprakmeny').hidden=!på;$('sprak').setAttribute('aria-expanded',på)};
  $('sprak').append(flagg(KODE));$('sprak').title=L.velg;$('sprak').setAttribute('aria-label',L.velg);
  $('sprak').onclick=()=>vis($('sprakmeny').hidden);
  $('sprakmeny').append(...Object.entries(SPRÅK).map(([k,s])=>{const b=document.createElement('button');b.type='button';b.lang=s.lang;b.dataset.kode=k;b.append(flagg(k),s.navn);if(k===KODE)b.setAttribute('aria-current','true');
    b.onclick=()=>{vis(false);if(k===KODE)return;try{localStorage.setItem('bucky-sprak',k)}catch{}location.reload()};return b}));
  document.addEventListener('click',e=>{if(!$('sprakboks').contains(e.target))vis(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('sprakmeny').hidden){vis(false);$('sprak').focus()}});
}
