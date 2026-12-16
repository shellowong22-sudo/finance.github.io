// Private source reader. Only ciphertext is requested from the static host.
// Read the URL fragment before routing. Keep the key out of sync, history and analytics.
const FOLIO = (()=>{
 const prefix='lib-book-atlas-',root='#'+prefix,storeKey='hkfe-folio-1';
 const get=k=>{try{return localStorage.getItem(storeKey+k)}catch{return null}};
 const put=(k,v)=>{try{localStorage.setItem(storeKey+k,v);return true}catch{return false}};
 let incoming=/^#lib-(?:book-atlas-library|learn)~([A-Za-z0-9_-]{43})$/.exec(location.hash);
 let ticket=incoming?.[1]||'';
 if(incoming){history.replaceState(null,'',location.pathname+location.search+(location.hash.startsWith('#lib-learn~')?'#lib-learn':root+'library'));incoming=null}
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
  releaseFigures();urls.forEach(u=>URL.revokeObjectURL(u));urls=[];
 }
 function toURL(blob){const u=URL.createObjectURL(blob);urls.push(u);return u}
 async function unpack(name,key){
  const response=await fetch('course/folio-1/'+name+'.bin');
  if(!response.ok)throw Error('network');
  const data=new Uint8Array(await response.arrayBuffer());
  return crypto.subtle.decrypt({name:'AES-GCM',iv:data.subarray(0,12),additionalData:new TextEncoder().encode('reading-1/'+name)},key,data.subarray(12));
 }
 async function getKey(raw){
    if(!raw&&!cryptoKey)throw Error('locked');
    return cryptoKey||await crypto.subtle.importKey('raw',Uint8Array.from(atob(raw.replace(/-/g,'+').replace(/_/g,'/')+'='),c=>c.charCodeAt(0)),'AES-GCM',false,['decrypt']);
 }
 async function readLibrary(){
  if(library)return library;
  if(loading)return loading;
  loading=(async()=>{
    const sid=session,raw=ticket||get('access');
    const key=await getKey(raw);
    const [bytes,layout]=await Promise.all([unpack('library',key),unpack('typeset',key).then(async data=>
     JSON.parse(await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))).text())).catch(()=>({}))]);
    const data=JSON.parse(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text());
    if(Object.keys(data).length!==ATLAS.cases.size||!Array.from(ATLAS.cases.keys()).every(id=>data[id]?.pages.length===info(id)))throw Error('version');
    if(session!==sid)throw Error("locked");
    typography=layout;library=data;cryptoKey=key;
    if(raw)put('access',raw);ticket='';
    return library;
  })();
  const request=loading;try{return await request}finally{if(request===loading)loading=null}
 }
 window.addEventListener('storage',e=>{
  if((e.key===storeKey+'access'||e.key===null)&&!get('access')){
   clearPrivate();mount();
  }
 });
 function restricted(reason){
  const locked=reason==='locked';
  return '<section class="card fo-access"><div class="mk-eyebrow">Private collection</div><h2>Source library</h2><p>'+
   (locked?'Open your personal reading link once in this browser to read all 2,058 pages. You can then return here from the library.':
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
    const id=c.id,item=library[id],label=item.name,byName=search&&matched(c.term+' '+label+' '+(originals?.[id]?.files||[]).join(' '));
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
  el.innerHTML='<header class="at-head"><small>PRIVATE READING · '+count(FOLIO_INFO.total)+' PAGES</small><h1>Source library</h1><p>312 files · 291 distinct readings. Identical copies share a single entry.</p></header>'+
   (last?'<a class="fo-entry" href="'+doc(...last)+'"><span><small>Continue on page '+last[1]+'</small><b>'+esc(term(last[0]))+'</b></span><span>›</span></a>':'')+
   '<section class="card at-directory"><input id="fo-query" aria-label="Search the full collection" placeholder="Search titles, text and captions…" type="search" value="'+esc(filter)+'">'+
   '<div class="at-actions fo-filters">'+[['all','All'],['marked','Saved · '+bookmarks().length],['charts','Data charts'],['fig','Figures']].map(([key,label])=>action('filter',label,scope===key,'data-scope="'+key+'"')).join('')+'</div>'+
   '<div id="fo-found"></div></section><div class="at-actions">'+action('lock','Lock on this device')+'</div>';
  browse();
  if(!originals)indexOfFiles().then(()=>{if(el.isConnected&&filter)browse()}).catch(()=>{});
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
 // Keep page raster data off the critical path. Charts are decoded close
 // to the viewport and drawn at their recorded coordinates in reading order.
 let typography={},figureQueue=[],drawing=false;
 const observed=new IntersectionObserver(entries=>{
  for(const item of entries){
   const el=item.target;
   if(!item.isIntersecting||!el.isConnected||!el.getClientRects().length)continue;
   observed.unobserve(el);figureQueue.push(el);
  }
  paintFigures();
 },{rootMargin:'480px 0px'});
 const readyFigures=el=>el.querySelectorAll('.fo-crop').forEach(fig=>observed.observe(fig));
 function releaseFigures(){
  observed.disconnect();figureQueue=[];
 }
 async function paintFigures(){
  if(drawing)return;
  drawing=true;
  while(figureQueue.length){
   const el=figureQueue.shift();
   if(!el.isConnected)continue;
   let img;
   try{
    const {sheet,region}=el.dataset;
    const [,x,y,w,h]=typography[sheet].fig[+region];
    const bytes=await unpack(sheet,cryptoKey);
    if(!el.isConnected)continue;
    img=await createImageBitmap(new Blob([bytes],{type:'image/webp'}));
    if(!el.isConnected)continue;
    const canvas=document.createElement('canvas'),iw=img.width*w,ih=img.height*h;
    const ratio=Math.min(1,1350/iw,1400/ih);
    canvas.width=Math.round(iw*ratio);canvas.height=Math.round(ih*ratio);
    canvas.getContext('2d').drawImage(img,x*img.width,y*img.height,iw,ih,0,0,canvas.width,canvas.height);
    const blob=await new Promise(done=>canvas.toBlob(done,'image/png'));
    canvas.width=canvas.height=1;
    if(!el.isConnected)continue;
    const pic=new Image();pic.src=toURL(blob);pic.alt=el.getAttribute('aria-label');pic.loading='lazy';
    el.replaceChildren(pic);
   }catch{if(el.isConnected)el.textContent='See original layout for this figure.'}
   finally{img?.close()}
  }
  drawing=false;
 }
 document.addEventListener('click',e=>{
  const el=e.target.closest?.('.fo-crop');if(!el)return;
  const expanded=el.classList.toggle('fo-expanded');el.setAttribute('aria-pressed',String(expanded));
  if(!expanded)el.scrollLeft=0;
 });
 function composed(pg,id,n,line){
  const sheet=id+'-'+n,entry=typography[sheet]||{},parts=pg.b;
  function after(j){
   return (entry.fig||[]).map(([pos,x,y,w,h],i)=>{
    if(pos!==j)return '';
    const label=term(id)+' · page '+n+' · detail '+(i+1)+' · toggle zoom';
    return '<button type="button" class="fo-crop" data-sheet="'+sheet+'" data-region="'+i+'" aria-label="'+esc(label)+'" aria-pressed="false" style="aspect-ratio:'+pg.d[0]*w+'/'+pg.d[1]*h+'">Figure '+(i+1)+'</button>';
   }).join('');
  }
  const flow=entry.order||parts.map((_,j)=>j);
  return after(-1)+flow.map(j=>{
   const [kind,t]=parts[j],cuts=entry.cuts?.[j],fold=entry.fold?.find(([a,b])=>j>=a&&j<=b);
   const body=cuts?cuts.map(([at,bold],k)=>line(t.slice(at,cuts[k+1]?.[0]).trim(),bold?'h':kind==='l'?'l':'p')).join(''):line(t,kind);
   return (fold&&j===fold[0]?'<details class="fo-notes"><summary>Extracted figure text</summary>':'')+
    body+(fold&&j===fold[1]?'</details>':'')+after(j);
  }).join('');
 }

 function textHTML(pg,id,n){
  const line=(t,kind='p')=>kind==='h'?'<h3 class="bp fo-heading">'+esc(t)+'</h3>':'<p class="bp fo-'+kind+'">'+esc(t)+'</p>';
  return composed(pg,id,n,line)+
   (pg.ocr.length?'<details class="fo-notes" '+(pg.b.length<3?'open':'')+'><summary>Scan transcript · check against the image</summary>'+pg.ocr.map(x=>line(x)).join('')+'</details>':'')+
   (pg.n.length?'<details class="fo-notes"><summary>Notes and small print</summary>'+pg.n.map(x=>line(x)).join('')+'</details>':'')+
   (pg.raw?'<details class="fo-notes"><summary>Text with original line breaks</summary><div class="fo-raw bp">'+esc(pg.raw)+'</div></details>':'');
 }
 function modeBar(pg){
  const options=[['read','Read'],['layout','Original'],['detail','High detail'],...(pg.g.length?[['fig','Figures · '+pg.g.length]]:[]),...(pg.matrix?[['data','Chart']]:[])];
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
   el.innerHTML=zoomTools()+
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
   html+=textHTML(pg,id,n);
  }else{
   if(fig)html+='<select aria-label="Select a figure" id="fo-region">'+pg.g.map(([name],j)=>'<option value="'+j+'" '+(j===focus?'selected':'')+'>Detail '+(j+1)+' · '+esc(name||'Page '+n)+'</option>').join('')+'</select>';
   html+=box;
   if(fig)html+='<p class="small">Automatic crop · use Original to see all labels and surrounding notes.</p>';
  }
  body.innerHTML=html;readyFigures(body);
  if(mode==='detail')detail(id,n,$('fo-image'));
  else if($('fo-image'))imageFor(id,n,$('fo-image'));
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
   '<article class="card fo-page"><details class="fo-toc"><summary>Contents · '+info(id)+' '+(info(id)===1?'page':'pages')+'</summary><div><section id="fo-names"><p class="fo-name">'+esc(item.name)+'</p></section>'+headings.map(([t,j])=>'<a href="'+doc(id,j)+'"><b>'+j+'</b> '+esc(t)+'</a>').join('')+'</div></details>'+
   bar(id,n)+'<div class="at-actions" id="fo-modes"></div><div class="fo-links"><span id="fo-star">'+star(id,n)+'</span><a href="'+caseLink(id)+'">Study case →</a></div>'+
   '<section id="fo-body"></section>'+bar(id,n)+'<details class="an-review"><summary>Apply this reading</summary>'+SEMINAR.recall(pg,n)+ATLAS_NOTES.evidence(c,n)+'</details>'+'</article>'+
   '<div class="at-actions">'+goLink(root+'library','All sources')+goLink(root+'ch'+(c.g+1)+'-'+(c.p+1),'Return to lesson')+'</div>';
  identify($('fo-names'),id);draw();
 }
 async function mount(){
  removeURLs();const el=$('fo-root'),epoch=++run;current=null;
  const arrival=/^#lib-(?:book-atlas-library|learn)~([A-Za-z0-9_-]{43})$/.exec(location.hash);
  if(arrival){
   clearPrivate();ticket=arrival[1];
   const dest=location.hash.startsWith('#lib-learn~')?'lib-learn':prefix+'library';
   history.replaceState(null,'',location.pathname+location.search+'#'+dest);
   go(dest);return;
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
   clearPrivate();mount();return;
  }
  if(a==='folio-retry'){mount();return}
  if(a==='folio-more'){showLimit+=80;browse();return}
  if(a==='folio-filter'){showLimit=80;filter='';scope=ds.scope;index($('fo-root'));return}
  if(a==='folio-pin'&&library?.[ds.id]?.pages[+ds.page-1]){
   const id=+ds.id,n=+ds.page;pin(id,n);
   document.querySelectorAll('[data-act="folio-pin"][data-id="'+id+'"][data-page="'+n+'"]').forEach(b=>b.outerHTML=inlineStar(id,n));return;
  }
  if(!current)return;
  const {id,n}=current;
  switch(a){
   case 'folio-mode':mode=ds.mode;if(['read','layout'].includes(mode))put('mode',mode);focus=mode==='fig'?0:-1;draw();break;
   case 'folio-star':{
    pin(id,n);$('fo-star').innerHTML=star(id,n);break;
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
 // A single full-resolution source is held only during rendering. The file
 // index is optional so an older offline copy of the reading still opens.
 let originals,session=0;
 function clearPrivate(){
  if(typeof SENTENCE_ORDER!=='undefined')SENTENCE_ORDER.clear();
  if(typeof LEARN!=='undefined')LEARN.reset();
  ++session;guides=null;typography={};originals=library=loading=cryptoKey=null;ticket='';filter='';scope='all';
  removeURLs();lpwClose();
  document.querySelectorAll('.fo-bindery,.al-source-note,.an-source,.fo-read,.an-guide,.an-excerpt').forEach(el=>el.remove());
 }
 async function indexOfFiles(){
  if(originals)return originals;
  const key=cryptoKey,bytes=await unpack('source-index',key);
  if(key!==cryptoKey)throw Error('locked');
  return originals=JSON.parse(new TextDecoder().decode(bytes));
 }
 async function identify(slot,id){
  try{
   const rec=(await indexOfFiles())[id];
   if(!slot.isConnected||!rec)return;
   slot.innerHTML=rec.files.map(name=>'<p>'+esc(name)+'</p>').join('')+
    '<small>'+count(rec.size)+' bytes · '+(rec.files.length>1?'Identical editions · ':'')+'SHA-256 '+esc(rec.sha)+'</small>';
  }catch{/* Keep native text available if the additional index is offline. */}
 }
 async function detail(id,n,el){
  let task;
  try{
   const key=cryptoKey;
   const [engine,idx,bytes]=await Promise.all([
    import(new URL('./course/pdfjs/pdf.js',document.baseURI).href),indexOfFiles(),unpack('source-'+id,key)
   ]);
   if(!el.isConnected||key!==cryptoKey)return;
   const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
   if(idx[id].sha!==digest||idx[id].size!==bytes.byteLength)throw Error('integrity');
   engine.GlobalWorkerOptions.workerSrc=new URL('./course/pdfjs/pdf.worker.js',document.baseURI).href;
   task=engine.getDocument({data:new Uint8Array(bytes),isEvalSupported:false,enableXfa:false,useSystemFonts:true,disableAutoFetch:true});
   const source=await task.promise;
   if(source.numPages!==info(id))throw Error('pages');
   if(!el.isConnected||cryptoKey!==key)return;
   const sheet=await source.getPage(n),base=sheet.getViewport({scale:1});
   const canvas=document.createElement('canvas');
   const scaleFactor=Math.min(3950/Math.max(base.width,base.height),Math.sqrt(10400000/(base.width*base.height)));
   const viewport=sheet.getViewport({scale:scaleFactor});
   canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);
   await sheet.render({canvasContext:canvas.getContext('2d'),viewport}).promise;
   const blob=await new Promise(done=>canvas.toBlob(done,'image/png'));
   canvas.width=canvas.height=1;
   if(!el.isConnected||cryptoKey!==key)return;
   if(!blob)throw Error('image');
   el.innerHTML=zoomTools()+'<div class="fo-pan" tabindex="0" aria-label="Scrollable detail"><img alt=""></div>'+
    '<p class="small">Verified against the complete file · SHA-256 matched. Use Original for a comparison with the printed layout.</p>';
   const pic=el.querySelector('img');pic.alt=term(id)+' · page '+n;pic.src=toURL(blob);scale();
  }catch(e){
   if(el.isConnected)el.innerHTML='<p role="alert">'+(e.message==='integrity'?'The file failed verification.':'High detail is unavailable on this device or connection.')+'</p>'+action('mode','Original',false,'data-mode="layout"');
  }finally{if(task)await task.destroy().catch(()=>{})}
 }
 function zoomTools(){
  return '<div class="fo-zoom">'+action('minus','−',false,'aria-label="Zoom out"')+action('fit','Fit')+action('plus','+',false,'aria-label="Zoom in"')+'<small id="fo-percent"></small></div>';
 }
 // Read a whole work in chapter order, with its own footnotes, image and
 // bookmark per page. Do not prefetch any facsimiles on lesson load.
 function inlineStar(id,n){
  return action('pin',hasStar(id,n)?'★ Saved':'☆ Save page',hasStar(id,n),'data-id="'+id+'" data-page="'+n+'"');
 }
 function pin(id,n){
  const k='fp'+id+'-'+n;
  if(hasStar(id,n))delete remember()[k];else remember()[k]=1;
  save();
 }
 function sourcePage(id,n,pg,short=false){
  const ref=(short?'excerpt-':'folio-')+id+'-'+n;
  const needImage=pg.ocr.length||!pg.b.length;
  return '<section id="'+ref+'" data-reading="atlas-page-'+id+'-'+n+'" class="fo-leaf">'+
   '<header><a href="'+doc(id,n)+'">Page '+n+' / '+info(id)+' ↗</a><span id="'+(short?'excerpt-pin-':'pin-')+id+'-'+n+'">'+inlineStar(id,n)+'</span></header>'+
   '<details class="fo-proof"'+(needImage?' open':'')+'><summary>'+(pg.g.length?'View figures & layout':'View original layout')+(pg.matrix?' · interactive table on page ↗':'')+'</summary><div></div></details>'+
   textHTML(pg,id,n)+'</section>';
 }
 const proofs=new WeakMap();
 async function preview(panel){
  const el=panel.querySelector('div'),leaf=panel.closest('[data-reading]');
  const prior=proofs.get(panel);
  if(prior){URL.revokeObjectURL(prior);urls=urls.filter(u=>u!==prior);proofs.delete(panel)}
  el.replaceChildren();
  if(!panel.open||!leaf?.isConnected)return;
  const token=document.createElement('span');
  token.textContent='Loading…';el.append(token);
  try{
   const [id,n]=leaf.dataset.reading.split('-').slice(-2).map(Number);
   const data=await unpack(id+'-'+n,cryptoKey);
   if(!token.isConnected||!panel.open)return;
   const img=new Image();img.alt=term(id)+' · page '+n;img.src=toURL(new Blob([data],{type:'image/webp'}));proofs.set(panel,img.src);
   const a=document.createElement('a');a.href=doc(id,n);a.append(img);token.replaceWith(a);
  }catch{if(token.isConnected)token.textContent='Image unavailable. Open the page to try again.'}
 }
 function disposePanel(panel){
   const slot=panel.querySelector('.fo-pages');
   panel.querySelectorAll('.fo-proof[open]').forEach(p=>{p.open=false;preview(p)});
   slot.querySelectorAll('.fo-crop').forEach(el=>{
    observed.unobserve(el);const u=el.querySelector('img')?.src;
    if(u){URL.revokeObjectURL(u);urls=urls.filter(v=>u!==v)}
   });
   slot.replaceChildren();
 }
 function excerpt(id,n){
  if(!has())return '';
  return '<details class="an-excerpt fo" data-file="'+id+'" data-n="'+n+'"><summary>Source · p. '+n+'</summary><div class="fo-pages"></div></details>';
 }
 async function showExcerpt(panel){
  disposePanel(panel);
  if(!panel.open||!has())return;
  const id=+panel.dataset.file,n=+panel.dataset.n,slot=panel.querySelector('.fo-pages');
  const pending=document.createElement('small');
  pending.textContent='Opening page…';slot.append(pending);
  try{
   const index=await readLibrary(),page=index[id]?.pages[n-1];
   if(!pending.isConnected||!panel.open||index!==library)return;
   if(!page)throw Error('page');
   slot.innerHTML=sourcePage(id,n,page,true);
   readyFigures(slot);fwSchedule();
  }catch{if(pending.isConnected)slot.innerHTML=goLink(root+'library','Reopen the private collection')}
 }
 function closeExcerpt(root){
  root.querySelectorAll('.an-excerpt').forEach(disposePanel);
 }
 async function bind(panel){
  const id=+panel.dataset.file,slot=panel.querySelector('.fo-pages');
  if(!panel.open){disposePanel(panel);return}
  const token=document.createElement('p');token.textContent='Opening the reading…';slot.replaceChildren(token);
  try{
   const index=await readLibrary(),file=index[id];
   if(!token.isConnected||!panel.open)return;
   slot.innerHTML='<div class="fo-running"><select aria-label="Jump within this reading" data-jump="'+id+'">'+
     '<option value="">Go to page…</option>'+file.pages.map((pg,i)=>'<option value="'+(i+1)+'">'+(i+1)+' · '+esc(pg.title.slice(0,60))+'</option>').join('')+
     '</select>'+goLink(doc(id),'Page view ↗')+'</div>'+file.pages.map((pg,i)=>sourcePage(id,i+1,pg)).join('')+
     '<a class="fo-read" href="'+doc(id,file.pages.length)+'">Open last page ↗</a>';
   readyFigures(slot);fwSchedule();
  }catch{if(token.isConnected)slot.innerHTML=goLink(root+'library','Reopen the private collection')}
 }
 document.addEventListener('toggle',e=>{
  if(e.target.matches?.('.an-excerpt')&&e.target.isConnected)showExcerpt(e.target);
  if(e.target.matches?.('.fo-work'))bind(e.target);
  if(e.target.matches?.('.fo-proof')&&e.target.isConnected)preview(e.target);
 },true);
 document.addEventListener('change',e=>{
  if(!e.target.matches?.('[data-jump]')||!e.target.value)return;
  $('folio-'+e.target.dataset.jump+'-'+e.target.value)?.scrollIntoView({block:'start'});e.target.value='';
 });
 // Keep edition-specific walkthroughs under the same encryption as the source.
 let guides=null;
 function guide(g){
  return has()?'<details class="an-guide" data-guide="'+g+'"><summary>Read the source with a worked explanation</summary><div class="an-guided"></div></details>':'';
 }
 async function guidePage(el){
  const slot=el.querySelector('.an-guided');
  slot.replaceChildren();
  if(!el.open||!has())return;
  const pending=document.createElement('small');
  pending.textContent='Opening the annotated reading…';slot.append(pending);
  try{
   await readLibrary();
   const key=cryptoKey;
   if(!guides){
    const bytes=await unpack('guides',key);
    if(cryptoKey!==key||!key)return;
    guides=JSON.parse(new TextDecoder().decode(bytes));
   }
   if(!pending.isConnected||!el.open||key!==cryptoKey)return;
   const g=+el.dataset.guide,[k,title,setup,...steps]=guides[g];
   const [id,n]=k.split('.').map(Number),c=ATLAS.cases.get(id);
   if(c?.g!==g||!library[id]?.pages[n-1])throw Error('source');
   const end=steps.pop();
   slot.dataset.reading='atlas-page-'+id+'-'+n;
   slot.innerHTML='<h4>'+esc(title)+'</h4><p class="bp">'+esc(setup)+'</p>'+
    '<a class="an-source" href="'+doc(id,n)+'">'+esc(term(id))+' · p. '+n+' ↗</a>'+
    '<details class="fo-proof"><summary>Inspect the source page</summary><div></div></details>'+
    '<dl>'+steps.map(row=>{const [label,t]=row.split('~');return '<dt>'+esc(label)+'</dt><dd class="bp">'+esc(t)+'</dd>'}).join('')+'</dl>'+
    '<p class="bp">'+esc(end)+'</p>';
   fwSchedule();
  }catch{if(pending.isConnected)slot.innerHTML=goLink(root+'library','Reopen the private collection')}
 }
 document.addEventListener('toggle',e=>{
  if(!e.target.matches?.('.an-guide')||!e.target.isConnected)return;
  const prior=e.target.querySelector('.fo-proof[open]');
  if(prior){prior.open=false;preview(prior)}
  guidePage(e.target);
 },true);

 function sectionSources(items){
  if(!has())return '';
  return '<details class="al-gloss fo-bindery fo"><summary>Read the full sources <small> · '+items.reduce((s,c)=>s+info(c.id),0)+' pages</small></summary>'+
    items.map(c=>'<details class="fo-work" data-file="'+c.id+'"><summary>'+esc(c.term)+' <small> · '+info(c.id)+(info(c.id)===1?' page':' pages')+'</small></summary><div class="fo-pages"></div></details>').join('')+'</details>';
 }

 // Only the user-selected entry file or pasted link is read. Never execute
 // the HTML or request its URL. Verify the embedded fragment against the
 // encrypted catalogue before saving anything in this app's local storage.
 async function importEntry(text,stillHere){
  if(!text||text.length>32768)throw Error('entry');
  const match=/#lib-(?:learn|book-atlas-library)~([A-Za-z0-9_-]{43})(?=$|[\s"'<>])/.exec(text.trim());
  if(!match)throw Error('entry');
  const sid=session,raw=match[1];
  const key=await crypto.subtle.importKey('raw',Uint8Array.from(atob(raw.replace(/-/g,'+').replace(/_/g,'/')+'='),c=>c.charCodeAt(0)),'AES-GCM',false,['decrypt']);
  const bytes=await unpack('learn-catalog',key);
  if(sid!==session||!stillHere())throw Error('closed');
  cryptoKey=key;ticket='';
  return {bytes,stored:put('access',raw)};
 }
 async function lesson(name){
  if(!/^(catalog|role-lessons|role-bloom|[0-3]-[1-9]\d{0,2})$/.test(name))throw Error('unknown reading');
  const token=session,raw=ticket||get('access');
  const key=await getKey(raw);
  if(token!==session)throw Error('locked');
  const bytes=await unpack('learn-'+name,key);
  if(token!==session)throw Error('locked');
  if(!cryptoKey){cryptoKey=key;if(raw)put('access',raw);ticket=''}
  return bytes;
 }
 return {importEntry,lesson,guide,has,shell,mount,act,entry,openLink,doc,sectionSources,excerpt,closeExcerpt};
})();
