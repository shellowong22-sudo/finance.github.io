// Private source reader. Only ciphertext is requested from the static host.
// Read the URL fragment before routing. Keep the key out of sync, history and analytics.
const FOLIO = (()=>{
 const prefix='lib-book-atlas-',root='#'+prefix,storeKey='hkfe-folio-1';
 const get=k=>{try{return localStorage.getItem(storeKey+k)}catch{return null}};
 const put=(k,v)=>{try{localStorage.setItem(storeKey+k,v);return true}catch{return false}};
 let incoming=/^#lib-book-atlas-library~([A-Za-z0-9_-]{43})$/.exec(location.hash);
 let ticket=incoming?.[1]||'';
 if(incoming){history.replaceState(null,'',location.pathname+location.search+root+'library');incoming=null}
 let library=null,cryptoKey=null,loading=null,urls=[],run=0,filter='',scope='all',zoom=1,focus=-1,mode='read',current=null,metric=0,rank=false;
 const remember=()=>S.bkc.atlas||(S.bkc.atlas={});
 const info=id=>FOLIO_INFO.pages[id],has=()=>!!(ticket||cryptoKey||get('access'));
 const doc=(id,n=1)=>root+'page-'+id+'-'+n;
 const goLink=(url,text,filled=false)=>'<a class="btn'+(filled?' pri':'')+'" href="'+url+'">'+esc(text)+'</a>';
 const action=(name,text,active=false,more='')=>'<button type="button" class="btn" data-act="folio-'+name+'" '+more+(active?' aria-pressed="true"':'')+'>'+esc(text)+'</button>';
 const count=n=>n.toLocaleString('en-US'),bookmarks=()=>Object.keys(remember()).filter(k=>/^fp\d+-\d+$/.test(k)&&remember()[k]);
 const hasStar=(id,n)=>!!remember()['fp'+id+'-'+n];
 const term=id=>ATLAS.cases.get(+id).term;
 const caseLink=id=>ATLAS.link(+id);
 const openLink=c=>has()?'<a class="fo-read" href="'+doc(c.id)+'">Full reading · '+info(c.id)+' '+(info(c.id)===1?'page':'pages')+' →</a>':'';
 function entry(){
  return '<a class="fo-entry" href="'+root+'library"><span><b>Source library</b><small>'+Object.keys(FOLIO_INFO.pages).length+' readings · '+count(FOLIO_INFO.total)+' pages'+(has()?'':' · Private')+'</small></span><span aria-hidden="true">›</span></a>';
 }
 function shell(k){
  return '<div class="at fo" lang="en">'+crumb([['Bloomberg in Practice','lib-book-atlas'],['Source library',k==='library'?null:prefix+'library']])+
   '<div id="fo-root" data-k="'+esc(k)+'"><p class="card" role="status">Opening your reading…</p></div></div>';
 }
 function removeURLs(){
  urls.forEach(u=>URL.revokeObjectURL(u));urls=[];
 }
 function toURL(blob){const u=URL.createObjectURL(blob);urls.push(u);return u}
 async function unpack(name,key){
  const response=await fetch('course/folio-1/'+name+'.bin');
  if(!response.ok)throw Error('network');
  const data=new Uint8Array(await response.arrayBuffer());
  return crypto.subtle.decrypt({name:'AES-GCM',iv:data.subarray(0,12),additionalData:new TextEncoder().encode('reading-1/'+name)},key,data.subarray(12));
 }
 async function readLibrary(){
  if(library)return library;
  if(loading)return loading;
  loading=(async()=>{
    const raw=ticket||get('access');
    if(!raw)throw Error('locked');
    const key=await crypto.subtle.importKey('raw',Uint8Array.from(atob(raw.replace(/-/g,'+').replace(/_/g,'/')+'='),c=>c.charCodeAt(0)),'AES-GCM',false,['decrypt']);
    const bytes=await unpack('library',key);
    const data=JSON.parse(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text());
    if(Object.keys(data).length!==ATLAS.cases.size||!Array.from(ATLAS.cases.keys()).every(id=>data[id]?.pages.length===info(id)))throw Error('version');
    library=data;cryptoKey=key;
    put('access',raw);ticket='';
    return library;
  })();
  try{return await loading}finally{loading=null}
 }
 window.addEventListener('storage',e=>{
  if((e.key===storeKey+'access'||e.key===null)&&!get('access')){
   cryptoKey=library=null;ticket='';filter='';scope='all';lpwClose();mount();
  }
 });
 function restricted(reason){
  const locked=reason==='locked';
  return '<section class="card fo-access"><div class="mk-eyebrow">Private collection</div><h2>Source library</h2><p>'+
   (locked?'Open your personal reading link or scan your private QR code once in this browser. It unlocks all 2,058 pages here.':
    reason==='browser'?'Open the reading link in a current browser with secure storage, Web Crypto and gzip support.':
    'Could not open this collection. Check your connection or reopen the personal link.')+'</p><div class="at-actions">'+
   (!locked?action('retry','Try again'):'')+goLink('#lib-book-atlas','Back to chapters',true)+'</div></section>';
 }
 function row(id,n,label,subtitle){
  return '<a class="at-row" href="'+doc(id,n)+'"><span><b>'+esc(label)+'</b><small>'+esc(subtitle)+'</small></span><span>'+(hasStar(id,n)?'★ ':'')+'›</span></a>';
 }
 let showLimit=80;
 function browse(){
  const input=$('fo-query');if(!input||!library)return;
  const search=filter.trim().toLowerCase(),result=$('fo-found');
  let hits=0,cap=showLimit,h='';

  const matched=t=>t.toLowerCase().includes(search);
  for(const ch of ATLAS.chapters){
   let rows='';
   for(const c of ch.items){
    const id=c.id,item=library[id],label=item.name,byName=search&&matched(c.term+' '+label);
    if(scope==='all'&&(!search||byName)){
     if(hits++<cap||!search)rows+=row(id,1,c.term,label+' · '+item.pages.length+' pp.');
     if(!search)continue;
    }
    for(const [j,pg] of item.pages.entries()){
     if(scope==='marked'&&!hasStar(id,j+1)||scope==='charts'&&!pg.matrix||scope==='fig'&&!pg.g.length)continue;
     let text=pg.title;
     if(search&&!byName){
      const src=[pg.title,...pg.b.map(b=>b[1]),...pg.n,...pg.ocr,pg.raw].find(matched);
      if(!src)continue;
      const pos=src.toLowerCase().indexOf(search),start=Math.max(pos-30,0);
      text=(start?'…':'')+src.slice(start,start+120)+(src.length>start+120?'…':'');
     }else if(byName&&scope==='all')continue;
     if(hits++<cap)rows+=row(id,j+1,c.term+' · p. '+(j+1),pg.matrix?'Interactive table · '+pg.matrix[1].length+' rows':text);
    }
   }
   if(rows)h+='<details class="fo-group"'+(search||scope!=='all'?' open':'')+'><summary>'+esc(ch.lab[0])+(!search&&scope==='all'?'<small>'+ch.items.length+'</small>':'')+'</summary>'+rows+'</details>';
  }
  result.innerHTML=(!search&&scope==='all'?'':'<p class="small" role="status">'+(hits?count(hits)+' matches'+(hits>cap?' · Showing '+cap:''):'No matches. Try another term or filter.')+'</p>')+h+(hits>cap&&(search||scope!=='all')?'<div class="fo-more">'+action('more','Show more')+'</div>':'');
 }
 function index(el){
  const pos=remember().folioLast;
  const last=pos&&library[pos[0]]?.pages[pos[1]-1]?pos:null;
  el.innerHTML='<header class="at-head"><small>PRIVATE READING · '+count(FOLIO_INFO.total)+' PAGES</small><h1>Source library</h1></header>'+
   (last?'<a class="fo-entry" href="'+doc(...last)+'"><span><small>Continue on page '+last[1]+'</small><b>'+esc(term(last[0]))+'</b></span><span>›</span></a>':'')+
   '<section class="card at-directory"><input id="fo-query" aria-label="Search the full collection" placeholder="Search titles, text and captions…" type="search" value="'+esc(filter)+'">'+
   '<div class="at-actions fo-filters">'+[['all','All'],['marked','Saved · '+bookmarks().length],['charts','Data charts'],['fig','Figures']].map(([key,label])=>action('filter',label,scope===key,'data-scope="'+key+'"')).join('')+'</div>'+
   '<div id="fo-found"></div></section><div class="at-actions">'+action('lock','Lock on this device')+'</div>';
  browse();
 }
 const barLabels=['Annualised geometric return','Annualised volatility based on daily observations','Annualised volatility based on monthly observations','Information ratio','Monthly correlation with the estimation universe'];
 function chart(page){
  const [labels,rows]=page.matrix;
  const num=r=>parseFloat(r[metric+1]),vals=rows.map(num),low=Math.min(0,...vals),high=Math.max(0,...vals),range=high-low||1,zero=-low*100/range;
  const original=rows.slice();if(rank)original.sort((a,b)=>num(b)-num(a));
  const top=rows[vals.indexOf(Math.max(...vals))],bottom=rows[vals.indexOf(Math.min(...vals))];
  return '<div class="mk-eyebrow">From the source table · '+rows.length+' rows</div><h3>'+(labels.length===2?'Annualised 95% VaR':barLabels[metric])+'</h3>'+
    '<p class="small">31 Dec '+(labels.length===2?'1998':'1999')+' – 3 May 2021 · Historical sample</p>'+
    '<select aria-label="Compare a metric" id="fo-metric">'+labels.map((x,i)=>'<option value="'+i+'" '+(i===metric?'selected':'')+'>'+esc(x)+'</option>').join('')+'</select>'+
    '<div class="at-actions">'+action('order',rank?'Table order':'Sort by value')+'</div>'+
    original.map(r=>'<div class="fo-bar"><span>'+esc(r[0])+'</span><b>'+esc(r[metric+1])+'</b><div><i style="left:'+Math.min(zero,(num(r)-low)*100/range)+'%;width:'+Math.abs(num(r))*100/range+'%;background:'+(num(r)<0?'var(--accent-text)':'var(--jade)')+'"></i><u style="left:'+zero+'%"></u></div></div>').join('')+
    '<p class="small">Highest · '+esc(top[0])+' ('+esc(top[metric+1])+')<br>Lowest · '+esc(bottom[0])+' ('+esc(bottom[metric+1])+')</p>'+
    '<p class="small">Values and units follow this historical table. Open the original layout to check dates and footnotes.</p>';
 }
 function bar(id,n){
  const max=info(id);
  return '<div class="fo-pager">'+(n>1?goLink(doc(id,n-1),'← Prev'):'<span></span>')+
   '<select aria-label="Go to page" class="fo-turn">'+Array.from({length:max},(_,i)=>'<option value="'+(i+1)+'" '+(n===i+1?'selected':'')+'>Page '+(i+1)+' / '+max+'</option>').join('')+'</select>'+
   (n<max?goLink(doc(id,n+1),'Next →'):'<span></span>')+'</div>';
 }
 function star(id,n){return action('star',hasStar(id,n)?'★ Saved':'☆ Save page',hasStar(id,n))}
 function textHTML(pg){
  const line=(t,kind='p')=>kind==='h'?'<h3 class="bp fo-heading">'+esc(t)+'</h3>':'<p class="bp fo-'+kind+'">'+esc(t)+'</p>';
  return pg.b.map(([kind,t])=>line(t,kind)).join('')+
   (pg.ocr.length?'<details class="fo-notes" '+(pg.b.length<3?'open':'')+'><summary>Scan transcript · check against the image</summary>'+pg.ocr.map(x=>line(x)).join('')+'</details>':'')+
   (pg.n.length?'<details class="fo-notes"><summary>Notes and small print</summary>'+pg.n.map(x=>line(x)).join('')+'</details>':'')+
   (pg.raw?'<details class="fo-notes"><summary>Text with original line breaks</summary><div class="fo-raw bp">'+esc(pg.raw)+'</div></details>':'');
 }
 function modeBar(pg){
  const options=[['read','Read'],['layout','Original'],...(pg.g.length?[['fig','Figures · '+pg.g.length]]:[]),...(pg.matrix?[['data','Chart']]:[])];
  return options.map(([key,t])=>action('mode',t,mode===key,'data-mode="'+key+'"')).join('');
 }
 async function imageFor(id,n,el){
  const ident=id+'-'+n;
  try{
   const data=await unpack(ident,cryptoKey);
   if(!el.isConnected)return;
   const img=new Image();
   img.src=toURL(new Blob([data],{type:'image/webp'}));
   img.alt=term(id)+' · page '+n;
   await img.decode();if(!el.isConnected)return;
   const pg=library[id].pages[n-1];
   el.innerHTML='<div class="fo-zoom">'+action('minus','−',false,'aria-label="Zoom out"')+action('fit','Fit')+action('plus','+',false,'aria-label="Zoom in"')+'<small id="fo-percent"></small></div>'+
    '<div class="fo-pan" tabindex="0" aria-label="Scrollable page"><img alt=""></div>';
   const pic=el.querySelector('img');
   if(focus>=0&&pg.g[focus]){
    const [title,x,y,w,h]=pg.g[focus];
    const canvas=document.createElement('canvas');canvas.width=Math.ceil(w*img.naturalWidth);canvas.height=Math.ceil(h*img.naturalHeight);
    canvas.getContext('2d').drawImage(img,-Math.round(x*img.naturalWidth),-Math.round(y*img.naturalHeight));
    const blob=await new Promise(done=>canvas.toBlob(done,'image/png'));
    if(!el.isConnected)return;
    pic.alt=title||'Detail '+(focus+1);pic.src=toURL(blob);
   }else pic.replaceWith(img);
   scale();
  }catch{if(el.isConnected)el.innerHTML='<p>Could not load this image.</p>'+action('redraw','Try again')}
 }
 function scale(){
  const pic=document.querySelector('.fo-pan img');
  if(!pic)return;
  pic.style.width=(zoom*100)+'%';$('fo-percent').textContent=Math.round(100*zoom)+'%';
 }
 function draw(){
  const {id,n,pg}=current;
  const body=$('fo-body');removeURLs();zoom=1;
  $('fo-modes').innerHTML=modeBar(pg);
  if(mode==='data'){body.innerHTML=chart(pg);return}
  const fig=mode==='fig',auto=mode==='read'&&(pg.ocr.length||!pg.b.length);
  const box='<div id="fo-image"><p class="small" role="status">Loading original detail…</p></div>';
  let html='';
  if(mode==='read'){
   if(auto)html+=box;
   if(pg.matrix)html+='<div class="at-actions">'+action('mode','Explore the table →',false,'data-mode="data"')+'</div>';
   html+=textHTML(pg);
  }else{
   if(fig)html+='<select aria-label="Select a figure" id="fo-region">'+pg.g.map(([name],j)=>'<option value="'+j+'" '+(j===focus?'selected':'')+'>Detail '+(j+1)+' · '+esc(name||'Page '+n)+'</option>').join('')+'</select>';
   html+=box;
   if(fig)html+='<p class="small">Automatic crop · use Original to see all labels and surrounding notes.</p>';
  }
  body.innerHTML=html;
  if($('fo-image'))imageFor(id,n,$('fo-image'));
  fwSchedule();
 }
 function page(el,id,n){
  const item=library[id],pg=item?.pages[n-1];
  if(!pg){index(el);return}
  const c=ATLAS.cases.get(id),st=remember();
  if(String(st.folioLast)!==String([id,n])){st.folioLast=[id,n];save()}
  current={id,n,pg};focus=-1;metric=0;rank=false;
  mode=get('mode')==='layout'&&scope!=='charts'?'layout':pg.matrix?'data':'read';
  const title=term(id),headings=item.toc.length?item.toc:item.pages.map((p,i)=>[p.title,i+1]);
  el.innerHTML='<header class="at-head"><small>'+esc(ATLAS.chapters[c.g].lab[0])+'</small><h1>'+esc(title)+'</h1></header>'+
   '<article class="card fo-page"><details class="fo-toc"><summary>Contents · '+info(id)+' '+(info(id)===1?'page':'pages')+'</summary><div><p class="fo-name">'+esc(item.name)+'</p>'+headings.map(([t,j])=>'<a href="'+doc(id,j)+'"><b>'+j+'</b> '+esc(t)+'</a>').join('')+'</div></details>'+
   bar(id,n)+'<div class="at-actions" id="fo-modes"></div><div class="fo-links"><span id="fo-star">'+star(id,n)+'</span><a href="'+caseLink(id)+'">Study case →</a></div>'+
   '<section id="fo-body"></section>'+bar(id,n)+'</article>'+
   '<div class="at-actions">'+goLink(root+'library','All sources')+goLink(root+'ch'+(c.g+1)+'-'+(c.p+1),'Return to lesson')+'</div>';
  draw();
 }
 async function mount(){
  removeURLs();const el=$('fo-root'),epoch=++run;current=null;
  const arrival=/^#lib-book-atlas-library~([A-Za-z0-9_-]{43})$/.exec(location.hash);
  if(arrival){
   ticket=arrival[1];cryptoKey=library=null;
   history.replaceState(null,'',location.pathname+location.search+root+'library');
   go(prefix+'library');return;
  }
  if(!el)return;
  if(!has()){el.innerHTML=restricted('locked');return}
  if(!window.crypto?.subtle||!window.DecompressionStream){el.innerHTML=restricted('browser');return}
  try{
   await readLibrary();
   if(epoch!==run||!el.isConnected)return;
   const match=/^page-(\d+)-(\d+)$/.exec(el.dataset.k);
   if(match)page(el,+match[1],+match[2]);else index(el);
  }catch(error){if(el.isConnected)el.innerHTML=restricted(error.message)}
 }
 function act(a,ds){
  if(a==='folio-lock'){
   try{localStorage.removeItem(storeKey+'access')}catch{}
   library=cryptoKey=null;ticket='';filter='';scope='all';removeURLs();lpwClose();mount();return;
  }
  if(a==='folio-retry'){mount();return}
  if(a==='folio-more'){showLimit+=80;browse();return}
  if(a==='folio-filter'){showLimit=80;filter='';scope=ds.scope;index($('fo-root'));return}
  if(!current)return;
  const {id,n}=current;
  switch(a){
   case 'folio-mode':mode=ds.mode;if(['read','layout'].includes(mode))put('mode',mode);focus=mode==='fig'?0:-1;draw();break;
   case 'folio-star':{
    const key='fp'+id+'-'+n;
    if(hasStar(id,n))delete remember()[key];else remember()[key]=1;
    save();$('fo-star').innerHTML=star(id,n);break;
   }
   case 'folio-minus':zoom=Math.max(1,zoom-.5);scale();break;
   case 'folio-plus':zoom=Math.min(8,zoom+.5);scale();break;
   case 'folio-fit':zoom=1;scale();break;
   case 'folio-order':rank=!rank;draw();break;
   case 'folio-redraw':draw();break;
  }
 }
 let timer;
 document.addEventListener('input',e=>{
  if(e.target.id!=='fo-query')return;
  showLimit=80;filter=e.target.value;clearTimeout(timer);timer=setTimeout(browse,155);
 });
 document.addEventListener('change',e=>{
  if(!current)return;
  const t=e.target;
  if(t.matches('.fo-turn'))go(doc(current.id,+t.value).slice(1));
  if(t.id==='fo-region'){focus=+t.value;draw()}
  if(t.id==='fo-metric'){metric=+t.value;draw()}
 });
 function sectionSources(items){
  if(!has())return '';
  const pageMap={174:4,177:3,289:3,191:6,76:7,128:6,146:6,161:6,239:6,252:6,276:6,284:6,308:6};
  return '<details class="al-gloss"><summary>Source readings <small> · '+items.reduce((s,c)=>s+info(c.id),0)+' pages</small></summary><div class="al-source">'+items.map(c=>{
   const n=pageMap[c.id]||1;
   return '<a href="'+doc(c.id,n)+'">'+esc(c.term)+' · p. '+n+' ↗</a>';
  }).join('')+'</div></details>';
 }
 return {shell,mount,act,entry,openLink,doc,sectionSources};
})();
