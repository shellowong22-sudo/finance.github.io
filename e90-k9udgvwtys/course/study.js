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
    const m=route.exec(src);
    return m?'<a href="#lib-'+m[0]+'">'+titles[m[1]]+' · 第 '+Number(m[2])+' 頁</a>':'';
  }
  const saved=()=>favKeys().filter(k=>route.test(S.fav[k]?.src));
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
    return crumb([['英語講義']])+pageHero('張俊傑英語講義','Study library · 3 books · 227 pages')+
      '<div class="hs-find"><input id="hs-search" aria-label="搜尋三份講義" type="search" placeholder="搜尋三份講義中的單詞、音標或中文…" maxlength="100"><div id="hs-results" aria-live="polite"></div></div>'+
      '<div class="hs-books">'+Object.entries(data.books).map(([id,b],i)=>{
        const p=Math.min(b.pages.length,Math.max(1,Number(read(progressPrefix+id))||1));
        return '<section class="card hs-book"><a class="hs-cover" href="'+jump(id,p)+'"><span>0'+(i+1)+'</span><div><h2>'+b.title+'</h2><small>'+b.pages.length+' 頁 · '+(p>1?'繼續第 '+p+' 頁':'開始閱讀')+'</small></div><b>›</b></a>'+contents(id,b)+'</section>';
      }).join('')+'</div><section class="card"><h2 class="sec-h">講義生詞</h2><p>點藍色單詞聽發音、查詞義，按「☆ 收藏」加入複習。收藏後可從詞卡回到原頁。</p>'+review()+'</section>'+
      '<div class="hs-actions"><button class="btn" data-act="hs-offline">離線保存全部原頁及 PDF</button></div>'+
      '<p class="small muted" id="hs-status" role="status">共約 24 MB，可在此瀏覽器離線閱讀。</p>';
  }
  function search(value){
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
    el.innerHTML='<div class="small muted">找到 '+found.length+' 頁</div>'+found.join('');
  }
  function pager(id,b,p){
    const link=(n,t)=>n<1||n>b.pages.length?'<span></span>':'<a class="btn" href="'+jump(id,n)+'">'+t+'</a>';
    return '<div class="hs-pager">'+link(p-1,'上一頁')+'<select aria-label="跳到指定頁" data-study="'+id+'">'+
      b.pages.map((_,i)=>'<option value="'+(i+1)+'"'+(i+1===p?' selected':'')+'>'+(i+1)+' / '+b.pages.length+'</option>').join('')+
      '</select>'+link(p+1,'下一頁')+'</div>';
  }
  // Keep phonetic transcriptions intact. Only English text gets word controls.
  function lineHTML(s,idx){
    let h='',start=0;
    for(const m of s.matchAll(/\[[^\]]*\]|(?<![A-Za-z])\/[a-zˈˌːɑʌɔɒʊæɪəʃʒɡθðŋ-]+\/(?![A-Za-z])|well-known|i-mutation|[A-Za-z]+(?:[’'][A-Za-z]+)*/g)){
      const w=m[0];
      h+=esc(s.slice(start,m.index));start=m.index+w.length;
      if(/^[\[/]/.test(w)){h+='<span class="hs-ipa">'+esc(w)+'</span>';continue}
      h+='<button class="hs-word" lang="en" data-act="hs-word" data-i="'+idx+'" data-at="'+m.index+'" aria-pressed="'+favOn(w.replace(/’/g,"'"))+'">'+esc(w)+'</button>';
    }
    return '<div class="hs-line'+(/^➤/.test(s)?' hs-section':'')+'">'+h+esc(s.slice(start))+'</div>';
  }
  function page(id,b,p){
    write(progressPrefix+id,String(p));
    const t=heading(b,p),nav=pager(id,b,p);
    const lines=b.pages[p-1].split('\n');
    const text=lines.map((s,i)=>{
      const m=s.match(/^(.+?)\s*\.{3,}\s*(\d+)$/);
      if(m)return '<a class="hs-index" href="'+jump(id,+m[2])+'">'+esc(m[1])+' <b>'+m[2]+'</b></a>';
      if(i===0&&s.replace(/\s/g,'')===t.replace(/\s/g,''))return '';
      return lineHTML(s,i);
    }).join('');
    return crumb([['英語講義','lib-study'],[b.title]])+
      '<section class="card hs-reader"><div class="hs-kicker">'+b.title+'　/　'+p+' · '+b.pages.length+'</div><h1>'+lineHTML(t,-1)+'</h1>'+
      contents(id,b)+nav+'<div class="hs-actions"><button class="btn" data-act="hs-mode">'+(original?'切換點詞版':'查看原頁')+'</button>'+
      '<button class="btn" data-act="hs-pdf">下載原 PDF</button></div>'+
      (original?'<p class="small muted">點圖放大，可左右滑動。切換點詞版可收藏單詞。</p><div class="hs-image" id="hs-image" role="status">正在載入原頁…</div>':
      '<p class="small muted">點英文聽發音，按 ☆ 收藏。表格及版面請看原頁。</p><article class="hs-text" lang="zh-Hans">'+text+'</article>')+
      nav+'</section>'+review();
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
      const names=['catalog.json'];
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
      status.textContent='已保存 227 頁及 3 份 PDF，可在此瀏覽器離線使用。';
    }catch{status.textContent='未能全部保存，請檢查網絡或儲存空間後重試。'}
    finally{el.disabled=false}
  }
  function act(a,el){
    switch(a){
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
  return {render:renderStudy,mount,act,source,saved,due,sync};
})();
