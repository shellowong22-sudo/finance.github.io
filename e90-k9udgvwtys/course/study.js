const STUDY = (() => {
  const progressPrefix='hkfe90.handouts.v1', path='./course/handouts/';
  const titles={grammar:'英語全語法',ipa:'國際音標',speech:'口語語音'};
  const read=k=>{try{return localStorage.getItem(k)}catch{return null}};
  const write=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
  const route=/^study-(grammar|ipa|speech)-(\d+)$/;
  const inStudy=()=>view==='lib' && /^study(?:-|$)/.test(viewArg);
  let data=null,busy=false,error='',imageUrl='',original=false;

  // Keep old bookmarks and QR codes working without reading their obsolete codes.
  function normalizeLink(){
    if(location.hash.startsWith('#lib-study!'))history.replaceState(null,'','#lib-study');
  }
  normalizeLink();
  window.addEventListener('hashchange',normalizeLink);
  try{localStorage.removeItem(progressPrefix)}catch{}

  async function resource(file){
    const response=await fetch(path+file);
    if(!response.ok)throw Error('network');
    return response;
  }
  async function loadCatalog(){
    busy=true;
    try{
      data=await (await resource('catalog.json')).json();
    }catch{
      error='未能載入講義，請檢查網絡後重試。';
    }finally{
      busy=false;
      if(inStudy()){render();UIM.restoreScroll()}
    }
  }
  function source(src){
    if(typeof LEARN!=='undefined'&&LEARN.match(src))return LEARN.origin(src);
    if(typeof COMPANION!=='undefined'&&COMPANION.matches(src))return COMPANION.origin(src);
    const m=route.exec(src);
    return m?'<a href="#lib-'+m[0]+'">'+titles[m[1]]+' · 第 '+Number(m[2])+' 頁</a>':'';
  }
  const saved=()=>favKeys().filter(k=>route.test(S.fav[k]?.src)||(typeof LEARN!=='undefined'&&LEARN.match(S.fav[k]?.src))||(typeof COMPANION!=='undefined'&&COMPANION.matches(S.fav[k]?.src)));
  const due=(today=dnum())=>saved().filter(k=>wordReady(k,today));
  function review(){
    const n=due().length;
    return '<div class="hs-actions"><button class="btn pri" data-act="hs-review">講義閃卡 · '+n+' 到期</button>'+
      '<button class="btn" data-act="hs-fav">我的收藏</button></div>';
  }
  function loading(){
    if(!busy&&!error)loadCatalog();
    return crumb([['英語講義']])+pageHero('英語講義','Study library')+
      '<section class="card">'+(error?'<p role="alert">'+error+'</p><button class="btn" data-act="hs-retry">重試</button>':
      '<p role="status">正在打開講義…</p>')+'</section>';
  }
  function jump(id,p){return '#lib-study-'+id+'-'+p}
  function heading(b,p){
    const row=b.toc.filter(x=>x[1]<=p).pop();
    return row?row[0]:'目錄';
  }
  function contents(id,b){
    return '<details class="hs-toc"><summary>章節目錄 · '+b.toc.length+'</summary>'+
      [['原書目錄',1],...b.toc].map(([t,p])=>'<a href="'+jump(id,p)+'"><span>'+esc(t)+'</span><small>'+p+'</small></a>').join('')+'</details>';
  }
  function home(){
    return crumb([['英語講義']])+pageHero('英語講義','Study library · 4 books · 1,109 pages')+LEARN.entry()+
      '<div class="hs-find"><input id="hs-search" aria-label="搜尋四本講義" type="search" placeholder="搜尋四本講義中的單詞、音標或中文…" maxlength="100"><div id="hs-results" aria-live="polite"></div></div>'+
      '<a class="card xr-entry" href="#lib-workbook"><span><b>英語全語法練習冊</b><small>47 章 · 線上答題、查看解析與重練錯題</small></span><span aria-hidden="true">›</span></a>'+
      '<div class="hs-books">'+Object.entries(data.books).map(([id,b],i)=>{
        const p=Math.min(b.pages.length,Math.max(1,Number(read(progressPrefix+id))||1));
        return '<section class="card hs-book"><a class="hs-cover" href="'+jump(id,p)+'"><span>0'+(i+1)+'</span><div><h2>'+b.title+'</h2><small>'+b.pages.length+' 頁 · '+(p>1?'繼續第 '+p+' 頁':'開始閱讀')+'</small></div><b>›</b></a>'+contents(id,b)+'</section>';
      }).join('')+COMPANION.studyCard()+'</div><section class="card"><h2 class="sec-h">講義生詞</h2><p>點英文單詞聽發音、查詞義，按「☆ 收藏」加入複習。收藏後可從詞卡回到原頁。</p>'+review()+'</section>'+
      '<div class="hs-actions"><button class="btn" data-act="hs-offline">離線保存以上 4 冊原頁及 PDF</button></div>'+
      '<p class="small muted" id="hs-status" role="status">共約 39 MB，可在此瀏覽器離線閱讀。</p>';
  }
  async function search(value){
    const q=value.trim().toLowerCase(),el=$('hs-results');
    if(!q){el.innerHTML='';return}
    let found=[];
    for(const [id,b] of Object.entries(data.books)){
      b.pages.forEach((s,i)=>{
        const at=s.toLowerCase().indexOf(q);
        if(at<0)return;
        found.push('<a href="'+jump(id,i+1)+'"><b>'+b.title+' · '+(i+1)+'</b><span>'+
          esc(s.slice(Math.max(0,at-18),at))+'<mark>'+esc(s.slice(at,at+q.length))+'</mark>'+esc(s.slice(at+q.length,at+q.length+28))+'</span></a>');
      });
    }
    el.innerHTML=found.join('');
    try{
      const pages=await COMPANION.getReading();
      if(!el.isConnected||$('hs-search').value.trim().toLowerCase()!==q)return;
      pages.forEach((blocks,i)=>{
        const line=blocks.find(t=>t.toLowerCase().includes(q));
        if(!line)return;
        const at=line.toLowerCase().indexOf(q);
        found.push('<a href="#lib-book-hull-'+(i+1)+'"><b>Hull · p. '+(i+1)+'</b><span>'+
          esc(line.slice(Math.max(0,at-18),at))+'<mark>'+esc(line.slice(at,at+q.length))+'</mark>'+esc(line.slice(at+q.length,at+q.length+28))+'</span></a>');
      });
    }catch{ /* The three local handouts remain searchable offline. */ }
    el.innerHTML='<div class="small muted">找到 '+found.length+' 頁</div>'+found.join('');
  }
  function pager(id,b,p){
    const link=(n,t)=>n<1||n>b.pages.length?'<span></span>':'<a class="btn" href="'+jump(id,n)+'">'+t+'</a>';
    return '<div class="hs-pager">'+link(p-1,'上一頁')+'<select aria-label="跳到指定頁" data-study="'+id+'">'+
      b.pages.map((_,i)=>'<option value="'+(i+1)+'"'+(i+1===p?' selected':'')+'>'+(i+1)+' / '+b.pages.length+'</option>').join('')+
      '</select>'+link(p+1,'下一頁')+'</div>';
  }
  // Keep phonetic transcriptions intact. Only English text gets word controls.
  function lineHTML(s,idx,offset=0){
    let h='',start=0;
    for(const m of s.matchAll(/\[[^\]]*\]|(?<![A-Za-z])\/[a-zˈˌːɑʌɔɒʊæɪəʃʒɡθðŋ-]+\/(?![A-Za-z])|well-known|i-mutation|[A-Za-z]+(?:[’'][A-Za-z]+)*/g)){
      const w=m[0];
      h+=esc(s.slice(start,m.index));start=m.index+w.length;
      if(/^[\[/]/.test(w)){h+='<span class="hs-ipa">'+esc(w)+'</span>';continue}
      h+='<button class="hs-word" lang="en" data-act="hs-word" data-i="'+idx+'" data-at="'+(m.index+offset)+'" aria-pressed="'+favOn(w.replace(/’/g,"'"))+'">'+esc(w)+'</button>';
    }
    return h+esc(s.slice(start));
  }
  const glyphs={
    prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',
    list:'M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12',
    scan:'M5 3h14v18H5z M8 7h8M8 11h8M8 15h5',
    text:'M4 5h16M4 10h16M4 15h16M4 20h10',
    back:'M19 12H4m6-6-6 6 6 6'
  };
  const icon=id=>'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+glyphs[id]+'"/></svg>';
  const prefs='hkfe90.reading.';
  const size=()=>['small','large'].includes(read(prefs+'size'))?read(prefs+'size'):'medium';
  const hideZh=()=>read(prefs+'zh')==='hide';
  function settings(){
    return '<h2 class="sec-h">閱讀設定</h2><div class="hs-prefs"><b>字體大小</b><div class="seg">'+
      [['small','小'],['medium','標準'],['large','大']].map(([k,t])=>'<button data-act="hs-size" data-size="'+k+'" aria-pressed="'+(size()===k)+'">'+t+'</button>').join('')+
      '</div><b>例句與單詞釋義</b><div class="seg">'+['中英對照','隱藏譯文'].map((t,i)=>'<button data-act="hs-zh" data-hide="'+i+'" aria-pressed="'+(hideZh()===!!i)+'">'+t+'</button>').join('')+
      '</div><p class="small muted">點英文單詞可聽發音、查詞義、收藏。按喇叭可聽整句。</p><button class="btn pri" data-act="sheet-close">完成</button></div>';
  }
  function toolbar(id,b,p){
    const nav=(d,name)=>p+d<1||p+d>b.pages.length?'<span></span>':'<a href="'+jump(id,p+d)+'" aria-label="'+name+'" title="'+name+'">'+icon(d<0?'prev':'next')+'</a>';
    return '<nav class="hs-tools" aria-label="講義工具"><a href="#lib-study" aria-label="返回英語講義">'+icon('back')+'<span>講義</span></a>'+
      '<button data-act="hs-toc" aria-label="章節目錄" title="章節目錄">'+icon('list')+'<span>目錄</span></button>'+
      '<div class="hs-pick">'+nav(-1,'上一頁')+'<select aria-label="跳到指定頁" data-study="'+id+'">'+
      b.pages.map((_,i)=>'<option value="'+(i+1)+'"'+(i+1===p?' selected':'')+'>'+(i+1)+' / '+b.pages.length+'</option>').join('')+
      '</select>'+nav(1,'下一頁')+'</div><button data-act="hs-mode" title="'+(original?'切換點詞版':'查看原頁')+'" aria-label="'+(original?'切換點詞版':'查看原頁')+'">'+
      icon(original?'text':'scan')+'<span>'+(original?'點詞':'原頁')+'</span></button>'+
      '<button class="hs-aa" data-act="hs-settings" aria-label="閱讀設定" title="閱讀設定">Aa</button></nav>';
  }
  function page(id,b,p){
    write(progressPrefix+id,String(p));
    const t=heading(b,p),lines=b.pages[p-1].split('\n');
    const section=id==='grammar'&&t.match(/^(\d+(?:\.\d+)?)\s+(.+)$/);
    const label=section?section[2]:t;
    const body=original?'<p class="small muted">點圖放大，可左右滑動。切換點詞版可收藏單詞。</p><div class="hs-image" id="hs-image" role="status">正在載入原頁…</div>':
      '<article class="hs-text" lang="zh-Hans" data-size="'+size()+'" data-hide="'+hideZh()+'">'+STUDY_LAYOUT.render(id,p,lines,t,lineHTML)+'</article>';
    return toolbar(id,b,p)+'<section class="card hs-reader hs-'+id+'">'+
      '<header class="hs-heading"><div class="hs-kicker">'+b.title+(section?'　/　'+section[1]:'')+'</div>'+
      '<h1 lang="zh-Hans">'+lineHTML(label,-1,t.indexOf(label)).replace(/([\u3400-\u9fff])-(?=<button)/,'$1 · ')+'</h1>'+
      '<svg class="hs-illustration" viewBox="0 0 116 76" aria-hidden="true" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.9">'+
      '<circle cx="62" cy="37" r="32" stroke="none" fill="var(--hs-wash)"/><path d="M9 57h96M27 64h43m5 0h9" opacity=".38"/>'+
      '<path d="M13 26h79v27l-41 4-38-4z" fill="var(--hs-color)"/><path fill="var(--surface)" d="M51 56Q35 47 17 50V19Q34 16 51 26Q70 15 87 19v31Q70 47 51 56Z"/>'+
      '<path d="M51 26v29M24 27q10-1 20 4m-20 3q10-1 20 4m-20 3q8-1 15 2m19-12 12-4m-12 11 8-3" opacity=".62"/>'+
      '<path d="M68 42 91 8q2-3 5-1l3 2q2 2 0 5L77 47 66 53Z" fill="#ebc474"/><path d="m69 42 8 5M88 13l8 6M66 53l4-3"/><path d="M27 3v10m-5-5h10m65 29v6m-3-3h6" stroke="#c99940"/></svg></header>'+
      (id==='grammar'?'<div class="xr-inline"><a href="#lib-workbook">練習冊目錄</a>'+(section?'<a href="#lib-workbook-'+parseInt(section[1],10)+'-1">第 '+parseInt(section[1],10)+' 章練習 ›</a>':'')+'</div>':'')+
        (!original&&id==='grammar'&&p===4?'<aside class="be-examples"><b>自我介紹 · I am</b>'+
          '<div class="rows">'+rowSent({en:'I am a new analyst.',zh:'我是新來的分析員。用 a 加職位說明身份。'})+
          rowSent({en:'I am here for an interview.',zh:'我是來面試的。用 here for 加上到訪目的。'})+'</div></aside>':'')+
      body+pager(id,b,p)+'</section><div class="hs-end">'+review()+'<button class="btn ghost" data-act="hs-pdf">下載原 PDF</button></div>';
  }
  function renderStudy(arg){
    if(!data)return loading();
    const m=route.exec(arg);
    if(!m||+m[2]<1||+m[2]>data.books[m[1]].pages.length)return home();
    return page(m[1],data.books[m[1]],+m[2]);
  }
  function current(){
    const m=route.exec(viewArg);
    if(data&&m)return [m[1],data.books[m[1]],+m[2]];
  }
  async function mount(){
    if(imageUrl){URL.revokeObjectURL(imageUrl);imageUrl=''}
    const el=$('hs-image');
    if(!inStudy()||viewArg==='study')original=false;
    if(!el)return;
    const [id,b,p]=current();
    try{
      const pack=await (await resource(id+'-'+Math.floor((p-1)/12)+'.bin')).arrayBuffer();
      if(!el.isConnected)return;
      const dv=new DataView(pack);
      let pos=0;
      for(let i=0;i<(p-1)%12;i++)pos+=4+dv.getUint32(pos);
      const bytes=new Uint8Array(pack,pos+4,dv.getUint32(pos));
      imageUrl=URL.createObjectURL(new Blob([bytes],{type:'image/webp'}));
      el.innerHTML='<button data-act="hs-zoom" aria-label="縮放原頁"><img alt="'+b.title+' 第 '+p+' 頁" src="'+imageUrl+'"></button>';
    }catch{el.innerHTML='<button class="btn" data-act="hs-reload">讀取原頁失敗，重新載入</button>'}
  }
  function tap(el){
    const [,b,p]=current(),s=+el.dataset.i===-1?heading(b,p):b.pages[p-1].split('\n')[+el.dataset.i];
    const w=el.textContent.replace(/’/g,"'"),k=w.toLowerCase(),f=S.fav?.[k],at=+el.dataset.at;
    const entry=data.lex[k],known=lpwLookup(w),full=lpwFull(w);
    const native=s.match(/^([A-Za-z'’-]+)\s+\[([^\]]+)\]\s*([\u3400-\u9fff].*)$/);
    const local=native&&native[1]===el.textContent;
    const en=f?.en||(k==='i'?'I':k);
    let ex=lpwSentence(s,at,w.length).replace(/\[.*?\]/g,'').replace(/^[\s➤•：:，、0-9.（）“”]+|[\s：:，、（）“”]+$/g,'').trim();
    if(!/\w\s+[A-Za-z]/.test(ex)||/（错）|（错误）/.test(s)||s.startsWith('➤'))ex='';
    // When the source lists an isolated word, keep the course example's attribution.
    const sample=(!ex&&full?.ex&&full.k===k)?full:null;
    if(sample)ex=sample.ex;
    const zh=f?.zh||(local&&native[3])||full?.zh||entry?.[0]||known?.zh||'';
    LPW.rect=el.getBoundingClientRect();
    lpwShow({en,w,zh,ex,exId:sample?.exId,exAuthor:sample?.exAuthor,ipa:f?.ipa||(local&&native[2])||entry?.[1]||'',src:viewArg,ph:lpwPhrase(s,at),note:f?.note||''});
    TTS.speak(w,{quiet:true});
  }
  function sync(){
    if(!inStudy())return;
    document.querySelectorAll('.hs-word').forEach(el=>el.setAttribute('aria-pressed',favOn(el.textContent.replace(/’/g,"'"))));
    const el=document.querySelector('[data-act="hs-review"]');
    if(el)el.textContent='講義閃卡 · '+due().length+' 到期';
  }
  async function offline(el){
    const status=$('hs-status');
    el.disabled=true;
    try{
      const names=['catalog.json','hull-index.json','hull-text.json','hull-reader.json','derivatives.pdf'];
      for(const [id,b] of Object.entries(data.books)){
        names.push(id+'.pdf');
        for(let i=0;i<b.pages.length;i+=12)names.push(id+'-'+Math.floor(i/12)+'.bin');
      }
      const cache=await caches.open('study-handouts-v2');
      for(const [i,name] of names.entries()){
        status.textContent='儲存中 '+(i+1)+' / '+names.length;
        const url=path+name;
        if(!await cache.match(url)){
          const response=await caches.match(url)||await fetch(url);
          if(!response.ok)throw Error('network');
          await cache.put(url,response);
        }
      }
      if(!navigator.serviceWorker?.controller)throw Error('offline worker');
      status.textContent='已保存 1,109 頁及 4 份 PDF，可在此瀏覽器離線使用。';
    }catch{status.textContent='未能全部保存，請檢查網絡或儲存空間後重試。'}
    finally{el.disabled=false}
  }
  function act(a,el){
    switch(a){
      case 'hs-toc':{
        const [id,b,p]=current();
        openSheet(()=>'<h2 class="sec-h">'+b.title+'</h2>'+contents(id,b).replace('<details','<details open'));
        const toc=document.querySelector('#sheetRoot .hs-toc');
        const active=Array.from(toc.querySelectorAll('a')).filter(a=>Number(a.hash.split('-').pop())<=p).pop();
        if(active){active.setAttribute('aria-current','page');toc.scrollTop=active.offsetTop-toc.offsetTop-54}
        toc.addEventListener('click',e=>{if(e.target.closest('a'))closeSheet()});
        break;
      }
      case 'hs-settings':openSheet(settings);break;
      case 'hs-size':case 'hs-zh':{
        const body=document.querySelector('.hs-text');
        if(a==='hs-size')write(prefs+'size',el.dataset.size);
        else write(prefs+'zh',el.dataset.hide==='1'?'hide':'show');
        if(body){body.dataset.size=size();body.dataset.hide=hideZh()}
        refreshSheet();break;
      }
      case 'hs-word':tap(el);break;
      case 'hs-zoom':el.classList.toggle('zoom');break;
      case 'hs-mode':original=!original;renderKeep();break;
      case 'hs-reload':mount();break;
      case 'hs-retry':error='';render();break;
      case 'hs-pdf':{
        const [id,b]=current();el.disabled=true;
        resource(id+'.pdf').then(r=>r.blob()).then(pdf=>directDownload(b.title+'.pdf',pdf,'application/pdf'))
          .catch(()=>toast('下載失敗，請重新連線。')).finally(()=>el.disabled=false);break;
      }
      case 'hs-offline':offline(el);break;
      case 'hs-review':case 'hs-fav':
        PR.tab=a==='hs-review'?'cards':'fav';PR.src=a==='hs-review'?'study':'fav';FC=null;
        UIM.d.pt=PR.tab;UIM.save();go('practice');break;
    }
  }
  document.addEventListener('input',e=>{if(e.target.id==='hs-search')search(e.target.value)});
  document.addEventListener('change',e=>{if(e.target.matches('select[data-study]'))location.hash=jump(e.target.dataset.study,e.target.value)});
  return {icon,size,render:renderStudy,mount,act,source,saved,due,sync};
})();
