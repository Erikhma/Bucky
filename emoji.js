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
function treff(t){
  const w=t.toLowerCase().split(/[^a-zæøåéüöä0-9-]+/).filter(Boolean),h=w.join(' ');
  return ORD.filter(([k])=>k[0]==='='?w.includes(k.slice(1)):k.includes(' ')?h.includes(k):w.some(x=>x.startsWith(k)||(k.length>4&&x.includes(k)))).map(x=>x[1]);
}
// Første forslag fra hvert treff først, så resten, så noen fra kategorien
function forslag(tittel,kat,n=7){
  const t=treff(tittel),ut=[];for(let i=0;i<3;i++)for(const e of t)if(e[i])ut.push(e[i]);
  return [...new Set([...ut,...(KAT[kat]||KAT.Annet).split(' ')])].slice(0,n);
}
const deler=t=>typeof Intl.Segmenter==='function'?[...new Intl.Segmenter('nb',{granularity:'grapheme'}).segment(t)].map(x=>x.segment):[...t];
const finn=t=>deler(String(t)).find(x=>/\p{Extended_Pictographic}|\p{Regional_Indicator}/u.test(x)&&x.length<=20)||'';
return {forslag,finn,GRUPPER};
})();
