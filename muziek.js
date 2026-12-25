'use strict';
/* muziek.js: het deel van de muziekquiz dat Draaitafel (/hitster/, tv + telefoons) en Jukebox (/jukebox/, één gsm) delen:
   pakketten, festivals, de liedjes als lijst (SONGS, ESC_SONGS), gemelde nummers en het opzoeken van fragmenten bij Deezer.
   Laadt na songs.js en festivals.js. De pagina zelf levert: T (met T.settings en T.used), LANG, t(), pool(), GAIN, audio, songNorm, normOf() en setVol(). */
const CURY=new Date().getFullYear();
const GENRES=['p','r','P','d','x','h','s','i','n','b','q','l','c','m','f','v'];
const PACKS=[['W','🏰'],['f','🎬'],['v','📺'],['t','⭐'],['w','🎸'],['u','💿'],['y','💖'],['a','🌹'],['s','🕺'],['j','🍻'],['g','🧸'],['n','🧡'],['b','🍟'],['q','🥖'],['l','🌴'],['e','🏆'],['z','☀️'],['o','🦄'],['R','🎙️'],['T','📱'],['G','🎮'],['k','🎄'],['SS','👑'],['h','🎤'],['d','🎧'],['i','🎸'],['m','🤘'],['P','⚡'],['c','🤠'],['d50','🎙️'],['d60','✌️'],['d70','🕺'],['d80','📼'],['d90','💾'],['d00','📱'],['d10','🎶'],['d20','🆕']];
const PACK_GROUPS=[['pgTop',['t','SS','n','b','o','e']],['pgTime',['d50','d60','d70','d80','d90','d00','d10','d20']],['pgStyle',['w','s','h','d','u','i','m','P','c','l','q','y','a']],['pgOcc',['j','z','k','R','T']],['pgScreen',['W','f','v','g','G']]];
/* sommige pakketten zijn geen tag maar een regel: een decennium, of de supersterren (artiesten met minstens 9 nummers in de lijst) */
let STARS=null;const isStar=x=>{if(!STARS){const c=new Map();SONGS.forEach(q=>{const a=norm(firstArtist(q.artist));c.set(a,(c.get(a)||0)+1)});STARS=new Set([...c].filter(e=>e[1]>=9).map(e=>e[0]))}return STARS.has(norm(firstArtist(x.artist)))};
function packSongs(k){if(k==='SS')return SONGS.filter(isStar);if(/^d\d\d$/.test(k)){const y=+k.slice(1),d=(y>=50?1900:2000)+y;return SONGS.filter(x=>Math.max(1950,decade(x.year))===d)}return SONGS.filter(x=>[...k].some(c=>x.tags.includes(c)))}
const packN={};const packCount=k=>packN[k]||(packN[k]=packSongs(k).length);
const DECADES=[1950,1960,1970,1980,1990,2000,2010,2020];
const DEC_COL={1940:'#94a3b8',1950:'#cbd5e1',1960:'#f59e0b',1970:'#f97316',1980:'#ff3d9a',1990:'#a855f7',2000:'#3b82f6',2010:'#22d3ee',2020:'#3ee08f'};
/* ---------- helpers ---------- */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const now=()=>performance.now();
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ø/g,'o').replace(/\$/g,'s').replace(/&/g,' and ').replace(/\+/g,' and ').replace(/\(.*?\)|\[.*?\]/g,' ').replace(/[^a-z0-9]+/g,' ').trim();
const toks=s=>norm(s).split(' ').filter(Boolean);
const overlap=(a,b)=>{const A=toks(a),B=new Set(toks(b));return A.length?A.filter(x=>B.has(x)).length/A.length:0};
const firstArtist=a=>String(a||'').split(/ & | and | feat\.? | ft\.? | x |, /i)[0];
/* ---------- festivals (affiches in festivals.js) ---------- */
const FESTS=[['gmm','🤘','Graspop','Dessel','#c81e3a','#f59e0b'],['hf','😈','Hellfest','Clisson, Frankrijk','#7f1d1d','#ea580c'],['alc','⛓️','Alcatraz','Kortrijk','#475569','#c2410c'],['dour','🌀','Dour','Dour, Henegouwen','#a21caf','#65a30d'],['rw','🎸','Rock Werchter','Werchter','#0b7fb8','#eab308'],['pkp','🎪','Pukkelpop','Kiewit, Hasselt','#d6246e','#f97316'],['dl','🔥','Download','Donington, Engeland','#b91c1c','#6d28d9'],['woa','🐂','Wacken','Wacken, Duitsland','#a16207','#dc2626'],['pp','🌷','Pinkpop','Landgraaf, Nederland','#db2777','#7c3aed'],['tml','🦋','Tomorrowland','Boom','#7c3aed','#0891b2'],['gl','🎡','Glastonbury','Pilton, Engeland','#15803d','#ca8a04'],['ra','🏁','Rock am Ring','Eifel, Duitsland','#c2410c','#1d4ed8'],['ll','🌅','Lowlands','Biddinghuizen, Nederland','#0d9488','#ea580c']];
const FEST={};if(typeof FEST_RAW!=='undefined')FEST_RAW.trim().split('\n').forEach(l=>{const [id,y,...st]=l.split('|');(FEST[id]=FEST[id]||{})[+y]=st.map(x=>{const i=x.indexOf('=');return {name:x.slice(0,i),bands:x.slice(i+1).split(';').filter(Boolean).map(b=>{const [n,m]=b.split('~');return {n,m:actNorm(m||n)}})}})});
const FEST_OK=Object.keys(FEST).length>0;
function actNorm(a){return norm(a).replace(/^the /,'')}
const festMeta=id=>FESTS.find(f=>f[0]===id)||FESTS[0];
const festYears=id=>Object.keys(FEST[id]||{}).map(Number).sort((a,b)=>b-a);
const festName=s=>festMeta(s.fest)[2]+' '+s.festYear;
/* bestaat dat jaar niet op dit festival, neem dan het dichtstbijzijnde */
function festFix(s){if(!FEST[s.fest])s.fest='gmm';const ys=festYears(s.fest);if(ys.length&&!ys.includes(+s.festYear))s.festYear=ys.slice().sort((a,b)=>Math.abs(a-s.festYear)-Math.abs(b-s.festYear))[0];return s}
let ACTS=null;const FESTC={};
/* alles over één editie: podia, bands die meespelen en hun nummers (enkel wat toen al uit was) */
function festOf(id,y){const k=id+y;if(FESTC[k])return FESTC[k];
  if(!ACTS){ACTS=new Map();SONGS.forEach(q=>{new Set([q.artist,...q.artist.split(/ & | feat\.? | x |, /i),...(/Dimitri Vegas & Like Mike/.test(q.artist)?['Dimitri Vegas & Like Mike']:[])].map(actNorm)).forEach(a=>{if(!ACTS.has(a))ACTS.set(a,[]);ACTS.get(a).push(q)})})}
  const E={stages:[],songs:[],act:new Map(),bands:0,named:true};
  ((FEST[id]||{})[y]||[]).forEach((st,si)=>{if(!st.name&&!si)E.named=false;const o={name:st.name,bands:st.bands.map((b,bi)=>{const L=(ACTS.get(b.m)||[]).filter(q=>q.year<=y);let n=0;L.forEach(q=>{if(!E.act.has(q.key)){E.act.set(q.key,{band:b.n,stage:st.name,w:(bi<3?4:bi<7?3:2)*(si?1:1.3)});E.songs.push(q)}n++});if(n)E.bands++;return {n:b.n,on:n>0}})};E.stages.push(o)});
  return FESTC[k]=E}
/* eerst een band, dan pas een nummer: zo krijgt niet elke avond Iron Maiden de helft van de tijd. Headliners komen vaker. */
function festPick(c){const s=T.settings,E=festOf(s.fest,s.festYear),G=new Map();c.forEach(q=>{const a=E.act.get(q.key);if(!a)return;if(!G.has(a.band))G.set(a.band,{w:a.w,l:[]});G.get(a.band).l.push(q)});if(!G.size)return rnd(c);
  T.festLast=T.festLast||[];let L=[...G.entries()];const f=L.filter(([b])=>!T.festLast.includes(b));if(f.length)L=f;
  let x=Math.random()*L.reduce((a,e)=>a+e[1].w,0),pick=L[L.length-1];for(const e of L){x-=e[1].w;if(x<=0){pick=e;break}}
  T.festLast.push(pick[0]);while(T.festLast.length>Math.min(10,Math.floor(G.size/2)))T.festLast.shift();return rnd(pick[1].l)}
const songKey=(t,a)=>norm(t)+'|'+norm(firstArtist(a));
const decade=y=>Math.floor(y/10)*10;
const decLabel=d=>"'"+String(d).slice(2,4)+'s';
const decCol=y=>DEC_COL[decade(y)]||'#999';
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const ss={get(k){try{return sessionStorage.getItem(k)}catch(e){return null}},set(k,v){try{sessionStorage.setItem(k,v)}catch(e){}}};
const spot=s=>'https://open.spotify.com/search/'+encodeURIComponent(s.title+' '+s.artist);
const dzr=s=>'https://www.deezer.com/search/'+encodeURIComponent(s.title+' '+s.artist);
/* ---------- liedjes ----------
   Titel|Artiest|Jaar|tags
   genres: p pop, r rock, d dance, x feest, h hiphop/r&b, m metal, n nederlandstalig, b belgisch, f film, v tv
   pakketten: e eurovisie, z zomer, o one-hit wonders, t tijdloos, k kerst */
const hashKey=s=>{let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return h.toString(36)};
const SONGS=RAW.trim().split('\n').map(l=>{const [title,artist,year,tags,src]=l.split('|');const o={key:'k'+hashKey(norm(title)+'|'+norm(artist)),title:title.trim(),artist:artist.trim(),year:+year,tags:(tags||'p').trim()};if(src&&src.trim())o.src=src.trim();return o});
/* film & serie: bron van een nummer */
const srcName=s=>{if(!s||!s.src)return '';const p=s.src.split('~');return (LANG==='en'&&p[1])?p[1]:p[0]};
const srcKind=s=>s.tags.includes('W')?'d':s.tags.includes('f')?'f':s.tags.includes('v')?'s':'f';
const SRC_SONGS=SONGS.filter(s=>s.src);
/* ---------- songfestival: land, jaar en winnaar per inzending ---------- */
const ESC_C={CH:['🇨🇭','Zwitserland','Switzerland'],NL:['🇳🇱','Nederland','Netherlands'],FR:['🇫🇷','Frankrijk','France'],IT:['🇮🇹','Italië','Italy'],LU:['🇱🇺','Luxemburg','Luxembourg'],DK:['🇩🇰','Denemarken','Denmark'],AT:['🇦🇹','Oostenrijk','Austria'],
  GB:['🇬🇧','Verenigd Koninkrijk','United Kingdom'],ES:['🇪🇸','Spanje','Spain'],IE:['🇮🇪','Ierland','Ireland'],MC:['🇲🇨','Monaco','Monaco'],SE:['🇸🇪','Zweden','Sweden'],IL:['🇮🇱','Israël','Israel'],DE:['🇩🇪','Duitsland','Germany'],NO:['🇳🇴','Noorwegen','Norway'],
  BE:['🇧🇪','België','Belgium'],YU:['🏳️','Joegoslavië','Yugoslavia'],EE:['🇪🇪','Estland','Estonia'],LV:['🇱🇻','Letland','Latvia'],TR:['🇹🇷','Turkije','Turkey'],UA:['🇺🇦','Oekraïne','Ukraine'],GR:['🇬🇷','Griekenland','Greece'],FI:['🇫🇮','Finland','Finland'],
  RS:['🇷🇸','Servië','Serbia'],RU:['🇷🇺','Rusland','Russia'],MD:['🇲🇩','Moldavië','Moldova'],AZ:['🇦🇿','Azerbeidzjan','Azerbaijan'],PT:['🇵🇹','Portugal','Portugal'],CY:['🇨🇾','Cyprus','Cyprus'],IS:['🇮🇸','IJsland','Iceland'],LT:['🇱🇹','Litouwen','Lithuania'],HR:['🇭🇷','Kroatië','Croatia'],AM:['🇦🇲','Armenië','Armenia']};
const escCountry=cc=>{const c=ESC_C[cc];return c?c[0]+' '+(LANG==='en'?c[2]:c[1]):cc};
const ESC_SONGS=ESC_RAW.trim().split('\n').map(l=>{const [title,artist,year,cc,w]=l.split('|');return {key:'k'+hashKey(norm(title)+'|'+norm(artist)),title:title.trim(),artist:artist.trim(),year:+year,tags:'pe',cc:cc.trim(),win:(w||'').trim()==='W',esc:true}});
function escPool(){const L=ESC_SONGS.filter(s=>!T.used.has(s.key));return L.length>=8?L:ESC_SONGS}
function makeEscQ(sg){const r=Math.random();const ESC_YEARS=[...new Set(ESC_SONGS.map(x=>x.year))];
  if(r<.22){const opts=[t('escWinYes'),t('escWinNo')];return {type:'win',options:opts,answer:sg.win?opts[0]:opts[1]}}
  if(r<.47){const near=shuffle(ESC_YEARS.filter(y=>y!==sg.year&&Math.abs(y-sg.year)<=12)).slice(0,3);const ys=shuffle(near.concat([sg.year])).sort((a,b)=>a-b).map(String);return {type:'year',options:ys,answer:String(sg.year)}}
  const others=shuffle(Object.keys(ESC_C).filter(c=>c!==sg.cc&&c!=='YU')).slice(0,3);return {type:'country',options:shuffle(others.concat([sg.cc])).map(escCountry),answer:escCountry(sg.cc)}}
const ESC_PTS=[12,10,8,7,6,5,4,3,2,1];
function srcPool(){const p=pool().filter(s=>s.src);if(new Set(p.map(s=>s.src)).size>=6)return p;const ks=new Set(p.map(srcKind));const q=SRC_SONGS.filter(s=>!ks.size||ks.has(srcKind(s)));return new Set(q.map(s=>s.src)).size>=6?q:SRC_SONGS}
function makeSrcQ(song){const k=srcKind(song),me=srcName(song);const names=new Set([me]);const opts=[me];
  const same=shuffle(SRC_SONGS.filter(s=>srcKind(s)===k)),other=shuffle(SRC_SONGS.slice());
  for(const s of same.concat(other)){if(opts.length>=4)break;const n=srcName(s);if(!n||names.has(n))continue;if(me.startsWith('James Bond')!==n.startsWith('James Bond')&&opts.length<3&&same.length>20)continue;names.add(n);opts.push(n)}
  return {type:'src',options:shuffle(opts),answer:me}}
const SONG_IDX=new Map();SONGS.forEach(s=>{const k=songKey(s.title,s.artist);if(!SONG_IDX.has(k))SONG_IDX.set(k,s)});

/* =========================================================
   DEEZER (JSONP, geen sleutel nodig)
   ========================================================= */
let dzN=0;
function dz(path,prm={}){return new Promise((res,rej)=>{const cb='__dz'+(++dzN);const s=document.createElement('script');let done=false;
  const fin=()=>{done=true;clearTimeout(tm);window[cb]=function(){};s.remove()};
  const tm=setTimeout(()=>{if(!done){fin();rej(new Error('timeout'))}},9000);
  window[cb]=d=>{if(done)return;fin();if(d&&d.error)rej(new Error('deezer:'+(d.error.message||'fout')));else res(d)};
  const q=new URLSearchParams(Object.assign({},prm,{output:'jsonp',callback:cb}));
  s.src='https://api.deezer.com'+path+'?'+q.toString();
  s.onerror=()=>{if(!done){fin();rej(new Error('net'))}};
  document.head.appendChild(s)})}
const BAD=/\b(karaoke|instrumental|made famous|tribute|cover|live|remix|sped up|slowed|8-bit|8 bit|lullaby|piano version|acoustic|re-recorded|workout)\b/i;
const COMPIL=/(greatest|best of|hits|collection|anthology|essential|ultimate|gold|platinum|remaster|deluxe|anniversary|compilation|very best|now that|top 40|top 100|jaren|années|classics|edition|live|mix|vol\.|volume|playlist|party|anthems|radio 2|top 2000|tijdloze|christmas album)/i;
function scoreHit(r,song){
  const ht=r.title_short||r.title||'';
  const tm=norm(ht)===norm(song.title)?3:(overlap(song.title,ht)>=.75&&overlap(ht,song.title)>=.4)?2:0;
  const an=(r.artist&&r.artist.name)||'';
  const am=norm(an)===norm(song.artist)?3:(overlap(firstArtist(song.artist),an)>=.99||overlap(an,song.artist)>=.99)?2:0;
  const raw=(r.title||'')+' '+((r.album&&r.album.title)||'');
  const bad=(BAD.test(raw)&&!BAD.test(song.title))?1:0;
  return {s:tm*2+am*2-bad*5+(r.rank?Math.min(1,r.rank/1e6):0),tm,am};
}
const trackCache=new Map();
/* welk nummer hoort bij welke Deezer-link (om verlopen links te vernieuwen) */
const urlSong=new Map();const baseUrl=u=>String(u||'').split('#')[0];const songOfUrl=u=>urlSong.get(baseUrl(u))||null;
function urlExp(u){const m=/exp=(\d{9,11})/.exec(u||'');return m?+m[1]*1000:0}
async function refreshSong(s){trackCache.delete(s.key);let d=null;try{d=await resolveTrack(s)}catch(e){}if(d&&d.preview){if(d.preview!==s.preview){urlSong.set(baseUrl(d.preview),s);s.preview=d.preview}return d.preview}return null}
/* gemelde nummers: bewaard op de tv, nooit meer gekozen tot de lijst gewist wordt */
let REPS=null,repBlock=null;
function repList(){if(!REPS){REPS=store.get('dt_reports',[]);if(!Array.isArray(REPS))REPS=[]}return REPS}
function repBlocked(){if(!repBlock)repBlock=new Set(repList().map(r=>r.k));return repBlock}
function addReport(s,why,auto){if(!s||!s.key)return false;const L=repList();const ex=L.find(r=>r.k===s.key&&r.why===why);
  if(ex){ex.n=(ex.n||1)+1;ex.at=Date.now()}else L.unshift({k:s.key,ti:s.title,ar:s.artist,y:s.year||null,why,auto:!!auto,m:(typeof curMode==='function'&&curMode())||'',src:s.src||'',at:Date.now(),n:1});
  if(L.length>150)L.length=150;repBlock=null;store.set('dt_reports',L);return true}
async function resolveTrack(song){
  if(trackCache.has(song.key))return trackCache.get(song.key);
  let out=null;
  if(song.dzId){
    const tr=await dz('/track/'+song.dzId);
    if(tr&&tr.preview){const alb=(tr.album&&tr.album.title)||'';const rd=tr.release_date||'';let y=rd?+rd.slice(0,4):null;if(COMPIL.test(alb)||!(y>=1900&&y<=CURY))y=null;
      out={preview:tr.preview,cover:(tr.album&&(tr.album.cover_xl||tr.album.cover_big))||song.cover,link:tr.link,year:y,rank:tr.rank!=null?+tr.rank:null};if(tr.gain!=null)GAIN.set(song.key,+tr.gain)}
  }else{
    const cleanT=song.title.replace(/\(.*?\)/g,'').trim()||song.title;
    const fa=firstArtist(song.artist);
    const qs=[`artist:"${fa}" track:"${cleanT}"`,`${cleanT} ${fa}`];
    if(/[fv]/.test(song.tags))qs.push(cleanT);
    let netFails=0;
    for(const q of qs){
      let d;try{d=await dz('/search',{q,limit:15})}catch(e){if(e.message==='net'||e.message==='timeout')netFails++;continue}
      const hits=((d&&d.data)||[]).filter(r=>r.preview&&r.readable!==false);
      let best=null,bs=-99;
      for(const r of hits){const k=scoreHit(r,song);if(!k.tm)continue;if(!k.am&&!/[fv]/.test(song.tags))continue;if(k.s>bs){bs=k.s;best=r}}
      if(best){out={preview:best.preview,cover:best.album&&(best.album.cover_xl||best.album.cover_big),link:best.link,rank:best.rank!=null?+best.rank:null};
        if(best.gain!=null)GAIN.set(song.key,+best.gain);else if(best.id&&!GAIN.has(song.key)){const sk=song.key;dz('/track/'+best.id).then(tr=>{if(tr&&tr.gain!=null){GAIN.set(sk,+tr.gain);const cs=songOfUrl(audio.src);if(cs&&cs.key===sk){songNorm=normOf(sk);setVol(T.vol==null?1:T.vol)}}}).catch(()=>{})}break}
    }
    if(!out&&netFails===qs.length)throw new Error('net');
  }
  if(out)trackCache.set(song.key,out);
  return out;
}

