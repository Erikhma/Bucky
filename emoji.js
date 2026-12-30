// Emoji-forslag ut fra norske ord. Alt skjer i nettleseren, ingenting sendes noe sted.
// '=' betyr at hele ordet må være likt. Mest spesifikt først.
const EMOJI=(()=>{
const ORD=`nordlys|🌌 ✨ ❄️;polarlys|🌌 ✨ ❄️;midnattsol|🌅 ☀️ 🌄;hytt|🏡 🏔️ 🔥 🌲;seter|🐐 🏔️ 🏡;telt|🏕️ ⛺ 🌲;camping|🏕️ ⛺ 🔥;hengekøy|🌳 😴 🏕️;bobil|🚐 🛣️ 🏕️;topptur|🏔️ 🥾 🎿;fjell|⛰️ 🏔️ 🥾;=gåtur|🚶 🌳 🥾;gå tur|🚶 🌳 🥾;fottur|🥾 🎒 ⛰️;vandr|🥾 🎒 ⛰️;skog|🌲 🌳 🍄;foss|💦 🏞️ 🌊;isbre|🧊 🏔️ 🥾;=bre|🧊 🏔️ 🥾;bretur|🧊 🏔️ 🥾;strand|🏖️ ☀️ 🌊;
langrenn|⛷️ 🎿 ❄️;=ski|🎿 ⛷️ ❄️;skitur|🎿 ⛷️ ❄️;skiferie|⛷️ 🎿 🏔️;slalåm|⛷️ 🎿 🏔️;alpin|⛷️ 🎿 🏔️;snowboard|🏂 ❄️ 🏔️;skøyte|⛸️ ❄️ 🧣;=ake|🛷 ❄️ 😂;aking|🛷 ❄️ 😂;hundesle|🐕 🛷 ❄️;snø|❄️ ⛄ 🌨️;truge|🥾 ❄️ 🏔️;badstu|🧖 🔥 💦;sauna|🧖 🔥 💦;isbad|🥶 🧊 🌊;boblebad|🛁 🫧 🥂;bade|🏊 🌊 🩱;svømm|🏊 🥽 🌊;surf|🏄 🌊 🤙;dykk|🤿 🐠 🌊;snorkl|🤿 🐠 🐢;kajakk|🛶 🌊 🏞️;kano|🛶 🏞️ 🌲;padl|🛶 🌊 🏞️;raft|🚣 🌊 😱;seil|⛵ 🌊 ⚓;båt|🚤 ⛵ 🌊;cruise|🛳️ 🌊 🍹;ferge|⛴️ 🌊 🧇;fiske|🎣 🐟 🚤;
fallskjerm|🪂 😱 ☁️;strikkhopp|😱 🌉 🤸;paraglid|🪂 ⛰️ ☁️;luftballong|🎈 ☁️ 🌅;klatr|🧗 ⛰️ 💪;buldr|🧗 💪 🪨;zipline|🌲 😱 🤸;gokart|🏎️ 🏁 🏆;paintball|🎯 🎨 😈;escape|🔐 🕵️ 🧩;skytebane|🎯 👀 🏆;
sykkel|🚲 🚵 ⛑️;sykl|🚲 🚵 ⛑️;løpe|🏃 👟 🏅;maraton|🏃 🏅 👟;=ri|🐎 🏇 🌾;ridetur|🐎 🏇 🌾;ridning|🐎 🏇 🌾;hest|🐎 🏇 🌾;yoga|🧘 🌅 🙏;golf|⛳ 🏌️ 🌤️;tennis|🎾 🏆 ☀️;padel|🎾 🏆 💪;volleyball|🏐 🏖️ ☀️;fotball|⚽ 🏟️ 🏆;basket|🏀 🏆 👟;håndball|🤾 🏆 🥅;ishockey|🏒 🥅 ❄️;bowling|🎳 🏆 🍕;biljard|🎱 🍺 🏆;=dart|🎯 🍺 🏆;curling|🥌 🧊 🏆;skate|🛹 😎 🤙;danse|💃 🕺 🎶;dansekurs|💃 🕺 🎶;trene|💪 🏋️ 🏃;
bærtur|🫐 🍓 🧺;bær|🫐 🍓 🧺;sopp|🍄 🧺 🌲;bål|🔥 🪵 🌙;grill|🍖 🔥 🌭;piknik|🧺 🥪 ☀️;solnedgang|🌅 🌇 🥂;soloppgang|🌄 🌅 ☕;stjerne|🌠 🔭 ✨;måne|🌕 🌙 🔭;
sushi|🍣 🥢 🍱;ramen|🍜 🥢 🍥;nuddel|🍜 🥢 🌶️;pizza|🍕 🍅 🧀;taco|🌮 🌯 🌶️;pasta|🍝 🍅 🧀;burger|🍔 🍟 🥤;pølse|🌭 🔥 🍺;vaffel|🧇 🍓 ☕;vafler|🧇 🍓 ☕;pannekake|🥞 🍓 🍯;kake|🎂 🍰 🧁;brød|🍞 🥖 🥐;=bake|🧁 🍪 🎂;baking|🧁 🍪 🎂;matkurs|👩‍🍳 🍳 🥘;lage mat|👩‍🍳 🍳 🥘;matlag|👩‍🍳 🍳 🥘;kokk|👩‍🍳 🔪 🥘;restaurant|🍽️ 🍷 😋;middag|🍽️ 🍷 😋;frokost|🍳 🥐 ☕;brunch|🥞 🍳 🥂;lunsj|🥗 🥪 ☀️;spis|😋 🍽️ 🍴;reker|🦐 🍋 🥂;krabbe|🦀 🍋 🥂;=ost|🧀 🍷 🍇;=vin|🍷 🍇 🧀;vinsmak|🍷 🍇 🧀;vinkveld|🍷 🧀 🍇;vingård|🍇 🍷 🌄;=øl|🍺 🍻 🥨;ølsmak|🍺 🍻 🥨;brygg|🍺 🍻 🧪;cocktail|🍸 🍹 🍋;=drink|🍸 🍹 🍋;champagne|🍾 🥂 ✨;kaffe|☕ 🥐 📖;=kafé|☕ 🥐 📖;=te|🫖 🍵 📖;sjokolade|🍫 😋 ☕;=is|🍦 🍨 ☀️;iskrem|🍦 🍨 ☀️;gelato|🍨 🍦 ☀️;
festival|🎪 🎶 🎉;konsert|🎤 🎸 🎶;opera|🎭 🎼 👗;teater|🎭 👏 🍷;musikal|🎭 🎶 👏;standup|🎤 😂 🍺;stand-up|🎤 😂 🍺;kino|🍿 🎬 🎟️;film|🎬 🍿 📽️;serie|📺 🍿 🛋️;museum|🏛️ 🖼️ 🦕;galleri|🖼️ 🎨 🥂;kunst|🎨 🖼️ 🖌️;=male|🎨 🖌️ 🖼️;maling|🎨 🖌️ 🖼️;tegne|✏️ 🎨 📒;keramikk|🏺 🎨 👐;dreie|🏺 👐 🎨;strikk|🧶 🧣 ☕;=sy|🧵 🪡 👗;karaoke|🎤 🎶 😂;quiz|🧠 ❓ 🏆;brettspill|🎲 ♟️ 🧩;spillkveld|🎲 🎮 🍿;sjakk|♟️ 🧠 🏆;gaming|🎮 🕹️ 🍕;=spill|🎲 🎮 🃏;puslespill|🧩 ☕ 🛋️;bokklubb|📚 🍷 💬;=bok|📖 📚 ☕;lese|📖 📚 ☕;skrive|✍️ 📖 💡;foto|📷 🌅 🖼️;gitar|🎸 🎶 🔥;piano|🎹 🎶 🎼;synge|🎤 🎶 🎼;tatover|🖋️ 😬 💪;
fornøyelsespark|🎢 🎡 🍭;tivoli|🎡 🎢 🍭;tusenfryd|🎢 🎡 😱;berg-og-dal|🎢 😱 🎡;dyrehage|🦁 🦒 🐘;dyrepark|🦁 🦒 🐒;safari|🦁 🐘 🚙;hval|🐋 🐳 🚤;delfin|🐬 🌊 🚤;akvarium|🐠 🐧 🐙;skilpadd|🐢 🤿 🌊;elg|🫎 🌲 👀;hund|🐶 🐕 🐾;katt|🐱 🐈 🐾;sirkus|🎪 🤹 🤡;sjonglere|🤹 🎪 😂;
togtur|🚂 🛤️ 🎒;interrail|🚂 🎒 🌍;=tog|🚂 🛤️ 🎒;roadtrip|🚗 🛣️ 🎶;biltur|🚗 🛣️ 🎶;kjøretur|🚗 🛣️ 🎶;motorsykkel|🏍️ 🛣️ 😎;fly til|✈️ 🌍 🧳;helikopter|🚁 🏔️ 😱;jorda rundt|🌍 ✈️ 🎒;backpack|🎒 🌍 ✈️;
lofoten|🏔️ 🎣 🌊;svalbard|🐻‍❄️ ❄️ 🛷;tromsø|🌌 ❄️ 🏔️;roma|🏛️ 🍝 🛵;paris|🗼 🥐 🎨;london|🎡 ☕ 💂;københavn|🚲 🥐 🎡;hellas|🏛️ 🫒 🏖️;italia|🍝 🍕 🛵;spania|💃 🥘 ☀️;frankrike|🥐 🍷 🗼;=island|🌋 ♨️ 🐎;japan|🗾 🍣 🌸;thailand|🌴 🐘 🍜;=bali|🌴 🏄 🧘;new york|🗽 🏙️ 🥯;=usa|🗽 🍔 🛣️;egypt|🐪 🏜️ 🏺;afrika|🌍 🦁 🌅;
nyttår|🎆 🥂 🎉;fyrverkeri|🎆 🎇 ✨;julebord|🎄 🍽️ 🥂;julemarked|🎄 ⭐ 🍪;=jul|🎄 🎁 🎅;juletre|🎄 🪓 🌲;påske|🐣 🍊 ⛷️;halloween|🎃 👻 🕷️;bursdag|🎂 🎁 🎈;bryllup|💍 👰 🥂;=fest|🎉 🥳 🪩;hagefest|🎉 🌿 🍹;gatefest|🎉 🎶 🌭;nachspiel|🪩 🍕 😴;=spa|💆 🧖 🫧;massasje|💆 😌 🫧;shopp|🛍️ 👗 💸;loppemarked|🛍️ 🪑 💰;marked|🧺 🛍️ 🥕;dugnad|🧹 💪 🌭;=hage|🌷 🌿 🪴;blomst|🌸 🌷 💐;plante|🪴 🌱 🌿;storby|🏙️ 🌃 🧳;bytur|🏙️ 🍸 🌃;=by|🏙️ 🌃 🗺️;bygge|🔨 🪵 🧱;pusse opp|🔨 🎨 🏠;italiensk|🍝 🗣️ 🛵;spansk|💃 🗣️ ☀️;fransk|🥐 🗣️ 🗼;språk|🗣️ 📚 🌍;kurs|🎓 📚 💡;frivillig|🤝 ❤️ 🙌;
sommer|☀️ 🌻 🍦;vinter|❄️ ⛄ 🧣;høst|🍂 🍁 🎃;januar|❄️ 🥶 📅;ferie|🌴 🧳 ☀️;reise|✈️ 🧳 🗺️;=reis|✈️ 🧳 🗺️;helg|🎒 🥳 🛋️;=sjøen|🌊 ⛵ 🐚;=sjø|🌊 ⛵ 🐚;=havet|🌊 🐚 ⛵;innsjø|🏞️ 🛶 🌲;elv|🏞️ 🎣 🛶;=øy|🏝️ ⛴️ 🌊;=øya|🎶 🌳 🎪;fjord|🚤 🏞️ 🌊;venner|👯 🥂 ❤️;familie|👨‍👩‍👧 ❤️ 🏡;kveld|🌙 ✨ 🍷`
 .split(';').map(x=>{const [k,e]=x.trim().split('|');return [k,e.split(' ')]});
const KAT={Reise:'✈️ 🧳 🗺️ 🌍 🚂 🚗 🏝️ 🏙️',Natur:'🌲 ⛰️ 🏕️ 🌊 🌅 🦌 🥾 🔥',Mat:'😋 🍽️ 🍕 🍣 🍷 🧁 🍳 🌮',Kultur:'🎭 🎶 🎬 🎨 📚 🏛️ 🎤 🎟️',Aktivitet:'💪 🎯 🚲 ⚽ 🏊 🧗 🎳 🏆',Annet:'✨ 🎉 ❤️ 💡 🌟 🤝 😂 🎁'};
const GRUPPER={Reise:'✈️ 🧳 🗺️ 🌍 🚂 🚗 🚐 🏍️ 🚲 ⛵ 🛳️ 🚁 🏙️ 🏝️ 🏖️ 🗼 🗽 🏛️',Natur:'🏔️ ⛰️ 🏕️ 🛖 🌲 🌊 🌅 🌌 ❄️ ☀️ 🔥 🍄 🌸 🍂 🐋 🐎 🐶 🦌',Mat:'🍽️ 🍕 🍔 🌮 🍣 🍜 🍝 🍳 🥐 🧇 🍖 🧀 🍰 🍦 ☕ 🍺 🍷 🍹',Kultur:'🎤 🎸 🎶 🎭 🎬 🍿 🎨 🖼️ 📚 📷 🎲 ♟️ 🎮 🧩 🧶 🏺 🎪 🎡',Aktivitet:'🥾 🎿 🏂 ⛸️ 🛷 🏊 🏄 🤿 🛶 🎣 🧗 🪂 🏃 🧘 ⚽ 🎾 🎳 🧖','Fest og annet':'🎉 🥳 🥂 🎂 🎁 🎆 🎄 🎃 💃 🪩 💍 ❤️ ✨ 🌟 💡 😂 😱 🤝'};
// Engelske ord slås om til de norske over, så forslagene blir like på begge språk
const FRA_EN=`northern light>nordlys;aurora>nordlys;midnight sun>midnattsol;cabin>hytt;cottage>hytt;tent>telt;camp>camping;hammock>hengekøy;motorhome>bobil;campervan>bobil;summit>topptur;mountain>fjell;hike>fottur;hiking>fottur;trek>vandr;go for a walk>gå tur;=walk>gå tur;walking>gå tur;forest>skog;woods>skog;waterfall>foss;glacier>isbre;beach>strand;
cross-country>langrenn;=ski>ski;skiing>ski;snowboard>snowboard;ice skat>skøyte;sledg>aking;sled>aking;toboggan>aking;dog sled>hundesle;husky>hundesle;=snow>snø;snowman>snø;snowshoe>truge;sauna>sauna;ice bath>isbad;cold plunge>isbad;hot tub>boblebad;swim>bade;=dip>bade;surf>surf;scuba>dykk;=dive>dykk;diving>dykk;snorkel>snorkl;kayak>kajakk;canoe>kano;paddl>padl;raft>raft;sail>seil;boat>båt;cruise>cruise;ferry>ferge;fishing>fiske;
skydiv>fallskjerm;parachut>fallskjerm;bungee>strikkhopp;paraglid>paraglid;hot air balloon>luftballong;climb>klatr;boulder>buldr;zip line>zipline;zipline>zipline;go-kart>gokart;karting>gokart;paintball>paintball;escape room>escape;shooting range>skytebane;cycl>sykkel;=bike>sykkel;biking>sykkel;=run>løpe;running>løpe;marathon>maraton;horse>hest;yoga>yoga;golf>golf;tennis>tennis;padel>padel;volleyball>volleyball;football>fotball;soccer>fotball;basketball>basket;handball>håndball;ice hockey>ishockey;bowling>bowling;=pool>biljard;billiard>biljard;darts>dart;curling>curling;skateboard>skate;danc>danse;work out>trene;workout>trene;=gym>trene;
berr>bær;mushroom>sopp;campfire>bål;bonfire>bål;barbecue>grill;=bbq>grill;grill>grill;picnic>piknik;sunset>solnedgang;sunrise>soloppgang;=stars>stjerne;stargaz>stjerne;=moon>måne;
sushi>sushi;ramen>ramen;noodle>nuddel;pizza>pizza;taco>taco;pasta>pasta;burger>burger;hot dog>pølse;sausage>pølse;waffle>vaffel;pancake>pannekake;=cake>kake;cakes>kake;bread>brød;=bake>bake;baking>baking;cooking class>matkurs;cookery>matkurs;=cook>lage mat;cooking>lage mat;restaurant>restaurant;dinner>middag;breakfast>frokost;brunch>brunch;lunch>lunsj;=eat>spis;eating>spis;prawn>reker;shrimp>reker;=crab>krabbe;cheese>ost;=wine>vin;vineyard>vingård;winery>vingård;=beer>øl;brew>brygg;cocktail>cocktail;drinks>drink;champagne>champagne;coffee>kaffe;=café>kafé;=cafe>kafé;=tea>te;chocolate>sjokolade;ice cream>is;gelato>gelato;
festival>festival;concert>konsert;=gig>konsert;opera>opera;theatre>teater;theater>teater;musical>musikal;comedy>standup;stand-up>standup;cinema>kino;movie>kino;=film>film;tv series>serie;museum>museum;gallery>galleri;=art>kunst;=paint>male;painting>maling;=draw>tegne;drawing>tegne;pottery>keramikk;ceramic>keramikk;=knit>strikk;knitting>strikk;=sew>sy;sewing>sy;karaoke>karaoke;quiz>quiz;board game>brettspill;game night>spillkveld;games night>spillkveld;chess>sjakk;video game>gaming;=game>spill;=games>spill;jigsaw>puslespill;book club>bokklubb;=book>bok;=books>bok;=read>lese;reading>lese;=write>skrive;writing>skrive;photo>foto;guitar>gitar;piano>piano;=sing>synge;singing>synge;tattoo>tatover;
theme park>fornøyelsespark;amusement park>fornøyelsespark;funfair>tivoli;roller coaster>berg-og-dal;rollercoaster>berg-og-dal;=zoo>dyrehage;safari>safari;whale>hval;dolphin>delfin;aquarium>akvarium;turtle>skilpadd;moose>elg;=dog>hund;puppy>hund;=cat>katt;kitten>katt;circus>sirkus;juggl>sjonglere;
interrail>interrail;=train>togtur;road trip>roadtrip;roadtrip>roadtrip;=drive>biltur;motorbike>motorsykkel;motorcycle>motorsykkel;=fly>fly til;=flight>fly til;helicopter>helikopter;around the world>jorda rundt;backpacking>backpack;lofoten>lofoten;svalbard>svalbard;tromsø>tromsø;tromso>tromsø;=rome>roma;paris>paris;london>london;copenhagen>københavn;greece>hellas;italy>italia;spain>spania;france>frankrike;iceland>island;japan>japan;thailand>thailand;=bali>bali;new york>new york;=usa>usa;america>usa;egypt>egypt;africa>afrika;
new year>nyttår;firework>fyrverkeri;christmas party>julebord;christmas market>julemarked;christmas>jul;easter>påske;halloween>halloween;birthday>bursdag;wedding>bryllup;=party>fest;garden party>hagefest;street party>gatefest;=spa>spa;massage>massasje;shopping>shopp;flea market>loppemarked;car boot>loppemarked;market>marked;=garden>hage;flower>blomst;=plant>plante;city break>storby;night out>bytur;=city>by;=build>bygge;renovat>pusse opp;decorat>pusse opp;learn italian>italiensk;learn spanish>spansk;learn french>fransk;language>språk;=course>kurs;=class>kurs;volunteer>frivillig;
summer>sommer;winter>vinter;autumn>høst;january>januar;holiday>ferie;vacation>ferie;travel>reise;=visit>reise;=trip>reise;weekend>helg;=sea>sjøen;ocean>havet;=lake>innsjø;river>elv;island>øy;fjord>fjord;=friends>venner;family>familie;evening>kveld`.split(';').map(x=>x.trim().split('>'));
// Små engelske ord som betyr noe annet på norsk
const FALSKE=/(?<![\p{L}-])(is|by|male|bake|island|kano|te|fossil\p{L}*)(?![\p{L}-])/giu;
function norsk(t){
  if(!ENGELSK)return t;
  const w=t.toLowerCase().split(/[^\p{L}0-9-]+/u).filter(Boolean),h=' '+w.join(' ');
  const ut=FRA_EN.filter(([k])=>k[0]==='='?w.includes(k.slice(1)):h.includes(' '+k)).map(x=>x[1]);
  return ut.length?ut.join(' '):t.replace(FALSKE,'');
}
function treff(t){
  const w=t.toLowerCase().split(/[^a-zæøåéüöä0-9-]+/).filter(Boolean),h=w.join(' ');
  return ORD.filter(([k])=>k[0]==='='?w.includes(k.slice(1)):k.includes(' ')?h.includes(k):w.some(x=>x.startsWith(k)||(k.length>4&&x.includes(k)))).map(x=>x[1]);
}
// ---- Kategori ut fra de samme ordene ----
const KATORD={
Natur:'nordlys polarlys midnattsol hytt seter telt camping hengekøy topptur fjell =gåtur fottur vandr skog fjord foss isbre =bre bretur strand snø bærtur bær sopp bål solnedgang soloppgang stjerne måne hval delfin skilpadd elg =hage blomst plante =sjøen =sjø =havet innsjø elv =øy sommer vinter høst',
Aktivitet:'langrenn =ski skitur slalåm alpin snowboard skøyte =ake aking hundesle truge badstu sauna isbad boblebad bade svømm surf dykk snorkl kajakk kano padl raft seil båt fiske fallskjerm strikkhopp paraglid luftballong klatr buldr zipline gokart paintball escape skytebane sykkel sykl løpe maraton =ri ridetur ridning hest yoga golf tennis padel volleyball fotball basket håndball ishockey bowling biljard =dart curling skate danse dansekurs trene brettspill spillkveld sjakk gaming =spill puslespill quiz fornøyelsespark tivoli tusenfryd berg-og-dal dyrehage dyrepark akvarium sjonglere helikopter',
Mat:'grill piknik sushi ramen nuddel pizza taco pasta burger pølse vaffel vafler pannekake kake brød =bake baking matlag matkurs kokk restaurant middag frokost brunch lunsj spis reker krabbe =ost =vin vinsmak vinkveld vingård =øl ølsmak brygg cocktail =drink champagne kaffe =kafé =te sjokolade =is iskrem gelato julebord',
Kultur:'festival konsert opera teater musikal standup stand-up kino film serie museum galleri kunst =male maling tegne keramikk dreie strikk =sy karaoke bokklubb =bok lese skrive foto gitar piano synge sirkus =øya',
Reise:'bobil cruise ferge safari togtur interrail =tog roadtrip biltur kjøretur motorsykkel backpack lofoten svalbard tromsø roma paris london københavn hellas italia spania frankrike =island japan thailand =bali =usa egypt afrika storby =by ferie reise =reis'};
const KATLISTE=['Aktivitet','Mat','Kultur','Natur','Reise'].map(k=>[k,KATORD[k].split(' ')]);
const FAST=[['Reise',/interrail|roadtrip|backpack|storbyferie|jorda rundt|fly til|new york|\breise til|\bferie i/],['Mat',/lage mat|\bmatkurs/],['Natur',/gå tur/],['Annet',/pusse opp/]];
function kategori(t){
  t=norsk(t);
  const h=t.toLowerCase().trim(),w=h.split(/[^a-zæøåéüöä0-9-]+/).filter(Boolean);
  for(const [k,m] of FAST)if(m.test(h))return k;
  const har=o=>o[0]==='='?w.includes(o.slice(1)):w.some(x=>x.startsWith(o)||(o.length>4&&x.includes(o)));
  return KATLISTE.find(([,l])=>l.some(har))?.[0]||'Annet';
}
// Første forslag fra hvert treff først, så resten, så noen fra kategorien
function forslag(tittel,kat,n=7){
  const t=treff(norsk(tittel)),ut=[];for(let i=0;i<3;i++)for(const e of t)if(e[i])ut.push(e[i]);
  return [...new Set([...ut,...(KAT[kat]||KAT.Annet).split(' ')])].slice(0,n);
}
const deler=t=>typeof Intl.Segmenter==='function'?[...new Intl.Segmenter('nb',{granularity:'grapheme'}).segment(t)].map(x=>x.segment):[...t];
const finn=t=>deler(String(t)).find(x=>/\p{Extended_Pictographic}|\p{Regional_Indicator}/u.test(x)&&x.length<=20)||'';
return {forslag,finn,GRUPPER,kategori};
})();
