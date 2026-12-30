// Språk: norsk er grunnspråket. Engelsk (UK) slås opp her ut fra den norske teksten.
// Kategorier lagres alltid på norsk, så venner med ulikt språk ser samme bøtte.
const ENGELSK=(()=>{try{return localStorage.getItem('bucky-sprak')==='en'}catch{return false}})();
const EN={
// Toppen og konto
'Logg inn':'Log in','Bytt konto':'Switch account','Logg ut':'Log out','Konto: logget inn som {0}':'Account: logged in as {0}','Status':'Status',
'Testversjon med egne bøtter. Ingenting her påvirker den ekte siden.':'Test version with its own buckets. Nothing here affects the real site.',
'Ting vi har lyst til å gjøre sammen.':'Things we want to do together.',
// Velkommen
'Hei, jeg er Bucky!':"Hi, I'm Bucky!",'Hva har dere lyst til å gjøre sammen?':'What would you like to do together?',
'Lag en bucket list med vennene dine':'Make a bucket list with your friends',
'Samle alt dere har lyst til å gjøre i en bøtte. Inviter hvem du vil, kryss av når noe er gjort, og ta vare på minnene.':'Collect everything you want to do in a bucket. Invite whoever you like, tick things off when they’re done, and keep the memories.',
'Lag din første bøtte':'Make your first bucket','Det er gratis. Du logger inn med Google-kontoen din, og bøtta er privat til du deler den.':'It’s free. You log in with your Google account, and your bucket is private until you share it.',
'Slik kan den se ut':'Here’s how it can look','Sove i hengekøye':'Sleep in a hammock','Til sommeren':'This summer','Lage ramen fra bunnen':'Make ramen from scratch','Bade i sjøen i januar':'Swim in the sea in January','Gjort!':'Done!',
// Mine bøtter
'Hei, {0}!':'Hi, {0}!','Hvilken bøtte skal vi fylle?':'Which bucket shall we fill?','Mine bøtter':'My buckets','Lag en ny bøtte':'Make a new bucket','F.eks. Sommeren 2027':'E.g. Summer 2027','Lag bøtte':'Make bucket',
'Du har ingen bøtter ennå. Lag den første over.':'You have no buckets yet. Make your first one above.','Delt med meg':'Shared with me','Uten navn':'Untitled','Du eier den':'You own this','Du eier den · Delt med lenke':'You own this · Shared by link','Eies av {0}':'Owned by {0}','en venn':'a friend','En venn':'A friend',
'Fjern':'Remove','Fjern {0} fra oversikten':'Remove {0} from this page','Får ikke hentet bøttene. Er de nye reglene lagt inn i Firebase? Last siden på nytt etterpå.':'Couldn’t load your buckets. Reload the page and try again.','Bøtta ble ikke laget. Prøv igjen.':'The bucket wasn’t made. Please try again.',
// En bøtte
'Henter listen …':'Loading the list …','Henter bøtta …':'Loading the bucket …','Hva skal i bøtta?':'What’s going in the bucket?','Bøtta er full!':'The bucket is full!','Tom bøtte!':'Empty bucket!','{0} igjen i bøtta':'{0} left in the bucket',
'Fyll meg med ting dere har lyst til å gjøre.':'Fill me with things you want to do.','Hva gjør vi først?':'What shall we do first?','Dere har gjort alt. Fyll på med nye drømmer!':'You’ve done it all. Top me up with new dreams!','{0} av {1} er gjort. Hva blir det neste?':'{0} of {1} done. What’s next?',
'Del':'Share','Her nå':'Here now','Du eier denne bøtta':'You own this bucket',' · Du kan se':' · You can view',
'Du kan se denne bøtta. Be eieren om tilgang hvis du skal kunne redigere.':'You can view this bucket. Ask the owner if you need to edit it.','Logg inn for å legge til og krysse av.':'Log in to add things and tick them off.','Du ser på denne bøtta. Er du invitert til å redigere, kan du logge inn.':'You’re viewing this bucket. If you’ve been invited to edit, please log in.',
'Denne bøtta er privat':'This bucket is private','Du kan lage din egen!':'You can make your own!','Er du invitert? Logg inn med Google-kontoen du ble invitert med.':'Been invited? Log in with the Google account the invitation was sent to.',
'Bøtta er lukket':'This bucket is closed','Jeg slipper bare inn inviterte.':'I only let invited people in.','Du er logget inn som {0}, men har ikke tilgang. Be eieren invitere deg.':'You’re logged in as {0} but don’t have access. Ask the owner to invite you.',
'Fant ikke bøtta':'Bucket not found','Den kan være slettet.':'It may have been deleted.','Sjekk lenken, eller be eieren om en ny.':'Check the link, or ask the owner for a new one.',
'Hva har dere lyst til å gjøre?':'What would you like to do?','F.eks. sove i hengekøye':'E.g. sleep in a hammock','Kategori':'Category','forslag':'suggested','Opp i bøtta':'Into the bucket','Legg noe i bøtta':'Add to the bucket','Velg emoji':'Choose an emoji',
'Én ting mangler emoji.':'One thing has no emoji.','{0} ting mangler emoji.':'{0} things have no emoji.','Legg til forslag':'Add suggestions','Emojier lagt til. Trykk på en for å bytte.':'Emojis added. Tap one to change it.',
'Vis':'Show','Alle':'All','Gjenstår':'To do','Gjort':'Done','Søk':'Search','Søk i listen':'Search the list','Sorter':'Sort','Nyeste først':'Newest first','Flest påmeldte':'Most people in','Når':'When','Vis store kort':'Show large cards','Vis kompakt liste':'Show compact list',
'Ingen treff':'No matches','Hva skal vi finne på?':'What shall we get up to?','Prøv et annet søk eller filter.':'Try another search or filter.','Skriv inn det første dere vil gjøre sammen, eller start med en av disse:':'Type the first thing you want to do together, or start with one of these:','Ingen har lagt til noe ennå.':'Nobody has added anything yet.',
'Se nordlyset fra en hytte':'See the northern lights from a cabin','Spise oss gjennom en ny by':'Eat our way through a new city',
'Reise':'Travel','Natur':'Nature','Mat':'Food','Kultur':'Culture','Aktivitet':'Activity','Annet':'Other','Fest og annet':'Parties and more',
// Kortene
'Uten tittel':'Untitled','Gjort {0}':'Done {0}','Hvem er med':'Who’s in','Gjort: {0}':'Done: {0}','Marker som gjort: {0}':'Mark as done: {0}','Bytt emoji {0} for {1}':'Change emoji {0} for {1}','Legg til emoji på {0}':'Add an emoji to {0}','Rediger {0}':'Edit {0}','Jeg er med':'I’m in','Du er med':'You’re in','Skriv et minne':'Add a memory','Rediger minne':'Edit memory','Tilbake i bøtta':'Back in the bucket','Slettet':'Deleted','Angre':'Undo',
'Ble ikke lagret. Du har kanskje ikke redigeringstilgang.':'Not saved. You may not have permission to edit.','Ble ikke lagret. Prøv igjen.':'Not saved. Please try again.',
// Rediger
'Rediger aktivitet':'Edit activity','Lukk uten å lagre':'Close without saving','Ferdig':'Done','Hva dere skal gjøre':'What you’re going to do','Minne':'Memory','Hvordan var det?':'How was it?','Hvor nøyaktig':'How precise','Sted':'Place','F.eks. Finse':'E.g. Finse','Notat':'Note','Hva må dere huske?':'What do you need to remember?','Slett':'Delete',
'Legg til sted':'Add a place','Skriv et notat':'Add a note','Når som helst':'Any time','Dag':'Day','Uke':'Week','Måned':'Month','I dag':'Today','I går':'Yesterday','I helgen':'This weekend','Neste helg':'Next weekend','Denne uken':'This week','Neste uke':'Next week','Denne måneden':'This month','Neste måned':'Next month','Forrige måned':'Previous month','Forrige år':'Previous year','Neste år':'Next year','Uke {0}':'Week {0}','ma ti on to fr lø sø':'Mo Tu We Th Fr Sa Su',
'Marker som gjort':'Mark as done','Bytt emoji':'Change emoji','Legg til emoji':'Add an emoji','Forkaste endringene?':'Discard changes?','Det du har endret her, blir ikke lagret.':'The changes you made here won’t be saved.','Forkast':'Discard','Skriv hva dere skal gjøre.':'Write what you’re going to do.',
// Emoji
'Forslag':'Suggestions','Skriv inn en annen':'Type a different one','Bruk emoji-tastaturet':'Use your emoji keyboard','Ingen emoji':'No emoji','Avbryt':'Cancel','Flere':'More','Ingen':'None',
// Deling
'Del bøtta':'Share the bucket','Inviter med Google-adresse':'Invite by Google address','navn@gmail.com':'name@gmail.com','Tilgang':'Access','Kan redigere':'Can edit','Kan se':'Can view','Inviter':'Invite','Lenken til bøtta':'Link to the bucket','Bare inviterte kan åpne':'Only invited people can open it','Alle med lenken kan se':'Anyone with the link can view','Alle med lenken kan redigere':'Anyone with the link can edit','Kopier lenke':'Copy link','Navn på bøtta':'Bucket name','Lagre navn':'Save name','Slett bøtta':'Delete bucket',
'Bare du og de du inviterer, kan åpne bøtta.':'Only you and the people you invite can open the bucket.',
'Alle som får lenken, kan se bøtta og fornavnene til dem som er med. De trenger ikke logge inn. Innloggede ser også Google-bilde, fullt navn og hvem som er inne.':'Anyone with the link can see the bucket and the first names of the people taking part. They don’t need to log in. Logged-in people also see Google pictures, full names and who’s here now.',
'Alle som får lenken og logger inn med Google, kan endre og slette ting i bøtta, og ser hvem som er med og inne.':'Anyone who has the link and logs in with Google can change and delete things in the bucket, and can see who’s taking part and who’s here now.',
'Tilgang for {0}':'Access for {0}','Gjør til eier':'Make owner','Fjern tilgang':'Remove access','Gi bort bøtta?':'Hand over the bucket?','{0} blir eier og bestemmer hvem som har tilgang. Du kan fortsatt redigere.':'{0} becomes the owner and decides who has access. You can still edit.',
'Kopier invitasjon':'Copy invitation','Hei! Jeg har delt bøtta «{0}» med deg i Bucky. Logg inn med {1} her: {2}':'Hi! I’ve shared the bucket “{0}” with you in Bucky. Log in with {1} here: {2}','Invitasjonen er kopiert. Lim den inn i en melding.':'Invitation copied. Paste it into a message.',
'Bøtta har fått ny eier.':'The bucket has a new owner.','Du eier allerede bøtta.':'You already own this bucket.','Allerede invitert. Endre tilgangen i listen under.':'Already invited. Change their access in the list below.','Lenken er kopiert. Bare inviterte kan åpne den.':'Link copied. Only invited people can open it.','Lenken er kopiert.':'Link copied.','Navnet er lagret.':'Name saved.','Kopier selv':'Copy it yourself',
'Slette bøtta?':'Delete the bucket?','«{0}» og alt i den blir borte for alle. Det kan ikke angres.':'“{0}” and everything in it will be gone for everyone. This can’t be undone.','Slett for godt':'Delete for good','Bøtta er slettet.':'Bucket deleted.','Fikk ikke slettet alt. Prøv igjen.':'Couldn’t delete everything. Please try again.',
// Innlogging
'Nettadressen er ikke godkjent i Firebase ennå (Authentication > Settings > Authorized domains).':'This web address isn’t approved in Firebase yet (Authentication > Settings > Authorized domains).','Google-innlogging er ikke slått på i Firebase ennå.':'Google log-in isn’t switched on in Firebase yet.','Nettleseren stoppet innloggingsvinduet. Tillat vinduet og prøv igjen.':'Your browser blocked the log-in window. Allow it and try again.','Innloggingen virket ikke. Åpne siden i Safari eller Chrome og prøv igjen.':'Logging in didn’t work. Open the page in Safari or Chrome and try again.',
'Nesten klar':'Nearly ready','Lim inn oppsettet fra Firebase i config.js, og last opp mappen på nytt.':'Paste the Firebase settings into config.js, then upload the folder again.','Får ikke kontakt med innloggingen. Sjekk nettet, og last siden på nytt.':'Can’t reach the log-in service. Check your connection and reload the page.'
};
function T(s,...a){const t=ENGELSK&&Object.hasOwn(EN,s)?EN[s]:s;return a.length?t.replace(/\{(\d)\}/g,(_,i)=>a[i]):t}
if(ENGELSK){
  document.documentElement.lang='en-GB';
  const m=document.querySelector('meta[name=description]');m.content=T(m.content);
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,n=>/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT);
  while(w.nextNode()){const n=w.currentNode,s=n.data.trim();if(s)n.data=n.data.replace(s,()=>n.parentNode.dataset?.en||T(s))}
  for(const k of ['aria-label','placeholder','title'])for(const e of document.querySelectorAll(`[${k}]`))e.setAttribute(k,T(e.getAttribute(k)));
}
document.documentElement.classList.remove('bytter');
{
  const b=document.getElementById('sprak'),t=ENGELSK?'Bytt til norsk':'Switch to English';
  b.textContent=ENGELSK?'NO':'EN';b.title=t;b.setAttribute('aria-label',t);b.lang=ENGELSK?'nb':'en-GB';
  b.onclick=()=>{try{localStorage.setItem('bucky-sprak',ENGELSK?'nb':'en')}catch{}location.reload()};
}
