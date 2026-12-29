// Bildeforslag fra Openverse (fritt lisensierte bilder, ingen nøkkel nødvendig).
// ORD: norsk ord : engelsk bildesøk. Mest spesifikt først. '=' betyr at hele ordet må være likt.
const BILDER=(()=>{
const ORD=`vinkveld:wine glasses;sirkus:circus;jongler:juggling;skilpadd:sea turtle;matfestival:street food market;standup:comedy stage;stand-up:comedy stage;nordlys:northern lights;polarlys:northern lights;midnattsol:midnight sun norway;hytt:mountain cabin;seter:mountain cabin;telt:camping tent;camping:camping tent;hengekøy:hammock forest;bobil:campervan;
topptur:mountain summit hiking;fjelltur:mountain hiking;fjell:mountain landscape;=gåtur:forest path;gå tur:forest path;fottur:hiking trail;vandr:hiking trail;skogstur:forest path;skog:forest path;fjord:norway fjord;foss:waterfall;isbre:glacier;bretur:glacier hiking;=bre:glacier;strand:sandy beach;
langrenn:cross country skiing;=ski:skiing snow;skitur:cross country skiing;skiferie:ski resort;slalåm:alpine skiing;alpint:alpine skiing;snowboard:snowboarding;skøyte:ice skating;ake:sledding snow;aking:sledding snow;hundesle:dog sledding;snø:snow landscape;truge:snowshoes;
badstu:wooden sauna;sauna:wooden sauna;isbad:frozen lake winter;boblebad:hot tub;bade:beach sea;svømm:swimming pool;surf:surfing wave;dykk:scuba diving;snorkl:snorkeling reef;kajakk:kayak lake;kano:canoe lake;padl:kayak lake;raft:whitewater rafting;seil:sailing boat;båttur:boat fjord;båt:boat sea;cruise:cruise ship;fiske:fishing lake;
fallskjerm:skydiving;strikkhopp:bungee jumping;paraglid:paragliding;luftballong:hot air balloon;klatr:rock climbing;buldr:bouldering;zipline:zipline;gokart:go kart;paintball:paintball;escape:mystery room;
sykkel:cycling road;sykl:cycling road;løpe:running race;maraton:marathon runners;ridetur:horse riding;ridning:horse riding;hest:horse;yoga:yoga;golf:golf course;tennis:tennis court;padel:tennis court;volleyball:beach volleyball;fotball:football stadium;bowling:bowling alley;minigolf:miniature golf;curling:curling ice;dans:dancing;trene:gym;
bær:picking berries;sopp:mushrooms forest;bål:campfire;grill:barbecue grill;piknik:picnic park;solnedgang:sunset sea;soloppgang:sunrise mountain;stjerne:starry night sky;
sushi:sushi;ramen:ramen bowl;pizza:pizza;taco:tacos;pasta:pasta;burger:hamburger;vaffel:waffles;vafler:waffles;kake:cake;brød:bread baking;bake:baking;baking:baking;lage mat:cooking kitchen;matlag:cooking kitchen;kokk:cooking kitchen;restaurant:restaurant dinner;middag:dinner table;frokost:breakfast;brunch:brunch;lunsj:lunch;spis:food restaurant;=vin:wine glasses;vinsmak:wine tasting;vingård:vineyard;ølsmak:craft beer;=øl:craft beer;brygg:brewery;cocktail:cocktail;kaffe:coffee cup;=kafé:cafe;=te:tea cup;sjokolade:chocolate;=is:ice cream;iskrem:ice cream;
festival:music festival;konsert:concert crowd;opera:opera house;teater:theatre stage;musikal:theatre stage;kino:cinema;film:cinema;museum:museum;galleri:art gallery;kunst:art gallery;male:painting brushes;keramikk:pottery;dreie:pottery wheel;strikk:knitting;karaoke:karaoke microphone;quiz:quiz;brettspill:board game;spillkveld:board game;spill:board game;puslespill:jigsaw puzzle;bokklubb:books;=bok:books;lese:books;
fornøyelsespark:roller coaster;tivoli:amusement park;tusenfryd:roller coaster;berg-og-dal:roller coaster;dyrehage:zoo animals;dyrepark:zoo animals;safari:safari africa;hval:whale;akvarium:aquarium;
togtur:train landscape;interrail:train station europe;=tog:train landscape;roadtrip:road trip highway;biltur:road trip highway;kjøretur:road trip highway;motorsykkel:motorcycle road;fly til:airplane sky;
oslo:oslo;bergen:bergen norway;trondheim:trondheim;tromsø:tromso;lofoten:lofoten;svalbard:svalbard;roma:rome;paris:paris;london:london;københavn:copenhagen;stockholm:stockholm;hellas:greece island;italia:italy;spania:spain;frankrike:france;tyskland:germany;danmark:denmark;sverige:sweden;finland:finland;island:iceland;japan:japan;thailand:thailand beach;usa:united states landmark;new york:new york city;
nyttår:new year fireworks;fyrverkeri:fireworks;julebord:christmas dinner;=jul:christmas;julemarked:christmas market;påske:spring mountain snow;halloween:halloween pumpkin;bursdag:birthday cake;bryllup:wedding;fest:party lights;spa:spa stones;shopp:shopping street;marked:street market;dugnad:volunteers;hage:garden flowers;storby:city skyline;=by:city street`.split(';').map(x=>x.trim().split(':'));
const LITE=`sommer:summer landscape;vinter:winter landscape;høst:autumn forest;vår:spring flowers;januar:winter landscape;ferie:vacation travel;reise:travel landscape;=tur:hiking trail;helg:cabin lake;sjø:sea;hav:sea;innsjø:lake;elv:river`.split(';').map(x=>x.trim().split(':'));
const KAT={Reise:'travel landscape',Natur:'nature landscape',Mat:'food table',Kultur:'theatre stage',Aktivitet:'outdoor adventure',Annet:'friends together'};
const SMÅ=new Set('i på til fra med og en et ei den det de vi oss meg dere å av for om som gjennom ny nytt nye hele alle sammen skal vil gå dra se ta ha få lage prøve gjøre kjøre besøke lære være'.split(' '));
const ord=t=>t.toLowerCase().split(/[^a-zæøåéüöä0-9-]+/).filter(Boolean);
const treff=(liste,t)=>{const w=ord(t),h=w.join(' ');return liste.filter(([k])=>k[0]==='='?w.includes(k.slice(1)):k.includes(' ')?h.includes(k):w.some(x=>x.startsWith(k)||(k.length>4&&x.includes(k)))).map(x=>x[1])};
// Gir en liste med søk, beste først
function søk(tittel,kat){
  const t=[...new Set(treff(ORD,tittel))],l=treff(LITE,tittel),ut=[];
  const w=tittel.split(/[^\p{L}\p{N}-]+/u).filter(Boolean);
  // Egennavn midt i teksten er som regel steder. «med Kari» er en person.
  const navn=w.filter((x,i)=>i&&/^\p{Lu}/u.test(x)&&!/^(med|hos|og)$/i.test(w[i-1])&&!treff(ORD,x).length)[0];
  if(navn&&t[0])ut.push(navn+' '+t[0]);
  if(navn)ut.push(navn);
  ut.push(...t.slice(0,2));
  if(!ut.length)ut.push(...l.slice(0,1));
  if(!ut.length){const r=ord(tittel).filter(x=>!SMÅ.has(x)).slice(0,3).join(' ');if(r)ut.push(r)}
  if(KAT[kat])ut.push(KAT[kat]);
  return [...new Set(ut)].slice(0,3);
}
const minne=new Map();
function hent(q){
  if(!minne.has(q)){
    const u='https://api.openverse.org/v1/images/?'+new URLSearchParams({q,page_size:'12',license:'cc0,pdm,by,by-sa',category:'photograph',aspect_ratio:'wide'});
    const p=fetch(u,{signal:AbortSignal.timeout?.(12000)}).then(r=>{if(!r.ok)throw Object.assign(Error('bilde'),{status:r.status});return r.json()})
      .then(j=>(j.results||[]).map(x=>({src:String(x.thumbnail||''),by:String(x.creator||'Ukjent').slice(0,120),lic:(/^(cc0|pdm)$/.test(x.license)?(x.license==='cc0'?'CC0':'Fri bruk'):`CC ${String(x.license).toUpperCase()} ${x.license_version||''}`).trim(),url:String(x.foreign_landing_url||'')})).filter(ok));
    p.catch(()=>minne.delete(q));minne.set(q,p);
  }
  return minne.get(q);
}
// Lagrede bilder er delte data: vis bare adresser fra Openverse
const ok=b=>!!b&&typeof b.src==='string'&&b.src.startsWith('https://api.openverse.org/')&&typeof b.url==='string'&&(b.url===''||/^https?:\/\//.test(b.url));
async function forslag(tittel,kat){
  const ut=[],sett=new Set();
  for(const q of søk(tittel,kat)){
    for(const b of await hent(q))if(!sett.has(b.src)){sett.add(b.src);ut.push(b)}
    if(ut.length>=8)break;
  }
  return ut.slice(0,12);
}
function kreditt(el,b){
  el.replaceChildren();if(!b)return;
  const t=`Foto: ${b.by}, ${b.lic}`;
  if(b.url){const a=document.createElement('a');a.href=b.url;a.target='_blank';a.rel='noopener';a.textContent=t;el.append(a)}else el.textContent=t;
}
// Bildevelger: en rad med forslag der ett kan være valgt
function velger(rot){
  rot.innerHTML='<div class="rad" role="group" aria-label="Bildeforslag"></div><p class="kred"></p>';
  const rad=rot.querySelector('.rad'),kred=rot.querySelector('.kred');
  let liste=[],valgt=null,nr=0,rørt=false;
  function vis(){
    rad.replaceChildren(...liste.map((b,i)=>{const k=document.createElement('button'),m=document.createElement('img');k.type='button';k.setAttribute('aria-pressed',b===valgt);k.setAttribute('aria-label','Bilde '+(i+1)+' av '+b.by);m.alt='';m.src=b.src;m.onerror=()=>{liste=liste.filter(x=>x!==b);if(valgt===b&&!rørt)valgt=liste[0]||null;vis()};k.append(m);k.onclick=()=>{rørt=true;valgt=b;merk()};return k}),
      ...(liste.length?[Object.assign(document.createElement('button'),{type:'button',className:'uten',textContent:'Uten bilde',onclick:()=>{rørt=true;valgt=null;merk()}})]:[]));
    merk();
  }
  function merk(){[...rad.children].forEach((k,i)=>k.setAttribute('aria-pressed',i<liste.length?liste[i]===valgt:!valgt));kreditt(kred,valgt)}
  return {
    get valgt(){return valgt},get rørt(){return rørt},
    tøm(b){nr++;rørt=false;valgt=b||null;liste=b?[b]:[];vis()},
    async finn(tittel,kat,velgFørste){
      const min=++nr;kred.textContent='Finner bilder …';
      try{
        const r=await forslag(tittel,kat);if(min!==nr)return;
        const før=valgt;liste=før&&!velgFørste?[før,...r.filter(x=>x.src!==før.src)]:r;
        if(velgFørste){valgt=r[0]||null;rørt=false}
        rad.scrollLeft=0;vis();if(!r.length)kred.textContent='Fant ingen bilder. Prøv et annet ord.';
      }catch(e){if(min===nr){if(velgFørste){liste=[];valgt=null;vis()}kred.textContent=e.status===429?'Dagens bildesøk er brukt opp. Prøv igjen senere.':'Får ikke hentet bilder nå.'}}
    }
  };
}
return {søk,forslag,velger,kreditt,ok};
})();
