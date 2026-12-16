// The URL fragment is consumed by FOLIO. Fetch encrypted material only on demand.
const LEARN=(()=>{
 const titles=['祖成英語 · 場景','祖成英語 · 認知課','35 大高頻話題','100 個句子記完 7000 個雅思單詞'];
 const counts=[292,131,36,965], labels=['35 堂場景課','30 堂認知與方法課','35 組中英表達','100 個長句與詞彙單元'];
 const tag=['Everyday English','Learning strategies','Useful expressions','Sentence vocabulary'];
 const first=[7,5,2,14], prefix='learn',route=/^learn-([0-3])-(\d+)$/;
 const state=()=>S.bkc.learn||(S.bkc.learn={});
 const link=(i,n)=>'#lib-learn-'+i+(n?'-'+n:'');
 const control=(a,t,more='')=>'<button type="button" data-learn="'+a+'" '+more+'>'+t+'</button>';
 const origin=src=>{const m=route.exec(src);return m?'<a href="'+link(+m[1],+m[2])+'">'+titles[m[1]]+' · 第 '+m[2]+' 頁</a>':''};
 const escapeHTML=escText=>esc(String(escText??''));
 const shelf=()=>'<a class="card hs-entry" href="#lib-learn"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h6v24H5zM12 4h6v24h-6zM19 7l5-1 4 20-5 1zM6 9h4m3 12h4"/></svg><span><b>場景英語與詞彙精讀</b><small>祖成場景與認知 · 35 大話題 · 100 句詞彙</small></span><strong>›</strong></a>';
 const entry=()=>'<a class="sr-link" href="#lib-learn">場景英語與詞彙精讀 · 4 冊 <span>›</span></a>';
 let data=null,pending=null,url='',imgEpoch=0,mode='read',wide=false,larger=false,mask=false,current=null;
 let version=0;
 const searchNormalize=v=>String(v).toLowerCase().replace(/[\s’'‘]/g,'');
 const hasWord=w=>Object.hasOwn(data?.dict||{},w);
 const countFav=()=>favKeys().filter(k=>route.test(S.fav[k]?.src));
 const due=(today=dnum())=>countFav().filter(k=>wordReady(k,today));
 function find(w){
   if(!data)return;
   const key=w.toLowerCase().replace(/’/g,"'");
   if(!hasWord(key))return;
   const [zh,ipa]=data.dict[key];return {en:key,zh,ipa,exact:true};
 }
 function resolve(w){
   const match=find(w);
   if(match&&data.heads.has(w.toLowerCase()))return match;
   const result=lpwLookup(w);
   return result?.zh?result:match||result;
 }
 function reset(){
   ++version;release();data=pending=current=null;
   const root=$('sr-root');if(root)root.innerHTML=lockScreen();
 }
 function release(){++imgEpoch;if(url){URL.revokeObjectURL(url);url=''}}
 function lockScreen(){
   return '<section class="card sr-locked"><h2>私人教材</h2><p>首次使用時，請在這個瀏覽器打開私人教材連結。之後就能從資料庫繼續閱讀。</p><a class="btn" href="#lib">返回資料庫</a></section>';
 }
 async function init(){
   if(data)return data;
   if(pending)return pending;
   const id=version;
   pending=(async()=>{
    const blob=new Blob([await FOLIO.lesson('catalog')]);
    const d=JSON.parse(await new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).text());
    if(version!==id||!FOLIO.has())throw Error('closed');
    if(d.books.length!==4||d.books.some((b,i)=>b.pages.length!==counts[i]))throw Error('version');
    d.heads=new Set();d.byPage={};
    for(const [n,l,w,ipa,zh] of d.books[3].words){
     d.heads.add(w.toLowerCase());
     (d.byPage[n]||={})[l]={en:w,ipa,zh};
    }
    data=d;return data;
   })();
   try{return await pending}finally{if(id===version)pending=null}
 }
 function page(arg){
   return '<div class="sr-books"><div id="sr-root" data-route="'+esc(arg)+'"><p class="card" role="status">正在打開教材…</p></div></div>';
 }
 function savedPages(){
   return Object.keys(state()).filter(k=>/^p[0-3]-\d+$/.test(k)&&state()[k]).sort((a,b)=>state()[b]-state()[a]);
 }
 function review(){return '<span class="sr-practice">'+reviewButton()+'</span>'}
 function reviewButton(){
   return countFav().length?control('review','練習收藏詞 · '+due().length+' 到期'):'';
 }
 function unitNum(i,n){
   return data.books[i].units.reduce((a,r,j)=>r[0]<=n?j:a,0);
 }
 function row(i,n,head,sub){
   return '<a class="sr-row" href="'+link(i,n)+'"><span><b>'+escapeHTML(head)+'</b>'+(sub?'<small>'+escapeHTML(sub)+'</small>':'')+'</span><span>p. '+n+' ›</span></a>';
 }
 function tools(i){
  return '<input id="sr-filter" type="search" placeholder="'+(i==null?'搜尋四本教材':'在本書搜尋')+' · 單詞或句子" aria-label="搜尋教材"><div id="sr-matches" aria-live="polite"></div>';
 }
 function home(){
  const m=savedPages();
  return crumb([['場景英語與詞彙精讀']])+
   '<section class="card sr-home"><div class="sr-eyebrow">Personal library</div><h1>場景英語與詞彙精讀</h1>'+tools()+
   '<div id="sr-cards">'+titles.map((t,i)=>{
     const n=state()['last'+i];
     return '<div class="sr-book sr-'+i+'"><a href="'+link(i)+'"><em>0'+(i+1)+'</em><span><small>'+tag[i]+'</small><b>'+t+'</b><small>'+labels[i]+' · '+counts[i]+' 頁</small></span></a><div><a href="'+link(i)+'">目錄</a><a href="'+link(i,n||first[i])+'">'+(n?'續讀 p. '+n:'開始學習')+' →</a></div></div>';
   }).join('')+'</div><div class="sr-bar"><span>'+control('favorites','全部收藏詞 · '+favKeys().length)+'</span>'+review()+'</div>'+
   (m.length?'<details><summary>我的書籤 · '+m.length+'</summary>'+m.map(k=>{
    const [i,n]=k.slice(1).split('-').map(Number);return row(i,n,titles[i],data.books[i].units[unitNum(i,n)][1])
   }).join('')+'</details>':'')+
   '<div class="sr-end">'+control('lock','鎖上私人資料')+'</div></section>';
 }
 const heading=(i,n)=>crumb([['教材','lib-learn'],[titles[i],n?'lib-learn-'+i:null]]);
 function contents(i){
  const b=data.books[i],n=state()['last'+i]||first[i];
  return heading(i)+'<section class="card sr-index"><div class="sr-eyebrow">'+tag[i]+'</div><h1>'+titles[i]+'</h1>'+
   '<div class="sr-bar"><a class="btn pri" href="'+link(i,n)+'">'+(state()['last'+i]?'繼續閱讀':'開始學習')+' · 第 '+n+' 頁 →</a>'+review()+'</div>'+
   tools(i)+'<div id="sr-cards">'+b.units.map(([p,t],j)=>{
    const sub=j&&i===3?b.pages[p-1].slice(1,5).join(' ').split(/[一-龥]/)[0].slice(0,90):'';
    return row(i,p,(j&&i!==3?String(j).padStart(2,'0')+'　':'')+t,sub);
   }).join('')+'</div></section>';
 }
 function search(){
  const field=$('sr-filter');if(!data||!field)return;
  const q=searchNormalize(field.value),i=current.i,el=$('sr-matches');
  $('sr-cards').hidden=!!q;if(!q){el.replaceChildren();return}
  let results='',total=0;
  for(let j=0;j<4;j++){
   if(i!=null&&i!==j)continue;
   const b=data.books[j];
   b.pages.forEach((rows,k)=>{
    const n=k+1,h=b.units[unitNum(j,n)];
    const found=rows.find(t=>searchNormalize(t).includes(q));
    if(!found&&!(h[0]===n&&searchNormalize(h[1]).includes(q))&&!searchNormalize(rows.join('')).includes(q))return;
    if(++total<=80)results+=row(j,n,(i==null?titles[j]+' · ':'')+h[1],(found||'').slice(0,110));
   })
  }
  el.innerHTML='<p class="small">'+total+' 頁'+(total>80?' · 顯示首 80 頁，加入更多關鍵字縮小搜尋範圍':'')+'</p>'+results;
 }
 function fmt(t){return '<p class="bp">'+escapeHTML(t)+'</p>'}
 const han=t=>/[\u4e00-\u9fff]/.test(t);
 const en=t=>/^[“"‘'(\s•·—–-]*[a-zA-Z]/.test(t)&&!han(t);
 function wordUnit(w){
   return '<div class="sr-head"><span><b class="bp" lang="en">'+escapeHTML(w.en)+'</b> <small>/'+escapeHTML(w.ipa)+'/</small></span>'+sayBtn(w.en)+control('star',favOn(w.en)?'★':'☆','data-key="'+esc(favKey(w.en))+'" aria-label="收藏 '+esc(w.en)+'" aria-pressed="'+favOn(w.en)+'"')+'</div>';
 }
 const pretty=t=>t.replace(/([\u4e00-\u9fff])([A-Za-z])/g,'$1 $2').replace(/([A-Za-z])([\u4e00-\u9fff])/g,'$1 $2');
 const connect=(a,b)=>a+(/[a-z]$/i.test(a)&&/^[a-z]/i.test(b)?' ':'')+b;
 const speech=(t,tr)=>'<div class="sr-speech"><div><p class="bp" lang="en">'+esc(t)+'</p>'+sayBtn(t)+'</div>'+(tr?'<p class="bp sr-cn">'+esc(tr)+'</p>':'')+'</div>';
 // Pair dialogue only when both languages have the same sequence of speakers.
 function paired(rows,j){
  const speaker=/^([AB])\s*[:：]\s*/i;
  if(!speaker.test(rows[j])||!en(rows[j]))return;
  let english=[],chinese=[],k=j;
  while(k<rows.length&&k-j<48){
   const line=rows[k].trim();
   if(!line||/^场景|^实用/.test(line))break;
   const arr=han(line)?chinese:english;
   if(chinese.length&&arr===english)break;
   if(speaker.test(line))arr.push(line.replace(speaker,'$1: '));
   else if(arr.length&&!/[。！？”!?]$/.test(arr.at(-1)))arr[arr.length-1]=connect(arr.at(-1),line);
   else break;
   k++;
  }
  if(english.length<2||english.length!==chinese.length||english.some((t,k)=>t[0]!==chinese[k][0]))return;
  return [english.map((t,k)=>speech(t,chinese[k])).join(''),k-1];
 }
 function lines(i,n,rows){
  const words=i===3?data.byPage[n]:null;
  let h='',active=false;
  const photo=mode==='read'&&data.books[i].photos?.[n]?.[0];
  const illustration=()=>'<figure id="sr-photo" style="aspect-ratio:'+photo[5]+';--scale:'+(10000/photo[3])+'%;--x:'+(-100*photo[1]/photo[3])+'%;--y:'+(-100*photo[2]/photo[4])+'%"></figure>';
  let illustrated=false;
  const close=()=>{if(active)h+='</section>';active=false};
  const previous=i===3&&n>1?data.byPage[n-1]?.[data.books[i].pages[n-2].length-1]:null;
  if(previous&&mode==='read'){
    active=true;
    h+='<section class="sr-word"><a class="sr-link" href="'+link(i,n-1)+'">'+esc(previous.en)+'<span>接上頁 ↖</span></a>';
  }
  const note=t=>/^【[^】]+】/.test(t);
  const vocab=t=>/^([A-Za-z][A-Za-z' -]{0,36})\s+([\u4e00-\u9fff/、，（）]{1,24})$/.exec(t);
  for(let j=0;j<rows.length;j++){
    if(photo&&!illustrated&&j>=photo[0]){h+=illustration();illustrated=true}
    let t=rows[j].trim();if(!t)continue;
    if(i===0){
     const pair=paired(rows,j);
     if(pair){h+=pair[0];j=pair[1];continue}
    }
    if(i===3&&n>=3&&n<=6){
     const num=/^Sentence\s*(\d+)/.exec(t);
     const dest=num?data.books[3].units[+num[1]]?.[0]:t==='前言'?10:t==='使用说明'?12:t==='音频'?1:t.startsWith('《100')?7:0;
     if(dest){h+='<a class="sr-link" href="'+link(3,dest)+'">'+esc(t)+'<span>'+dest+' ↗</span></a>';continue}
    }
    if(i===3&&t==='语法笔记'){
     close();h+='<h3>'+esc(t)+'</h3>';let para='';
     while(rows[j+1]&&!words?.[j+1]&&!/^(核心词表|Review|Sentence\s*\d+|语法笔记)$/.test(rows[j+1])){
      para=connect(para,rows[++j]);
      if(/[。！？]$/.test(para)){h+=fmt(pretty(para));para=''}
     }
     if(para)h+=fmt(pretty(para));continue;
    }
    if(words?.[j]){
      close();active=true;h+='<section class="sr-word">'+wordUnit(words[j]);
      if(mode==='read'&&j===rows.length-1&&words[j].zh)h+='<p class="bp sr-meaning">'+esc(pretty(words[j].zh))+'</p>';
      continue
    }
    if(/^(语法笔记|核心词表|Review|实用表达|实用场景|实用词汇|学习痛点|Tips|(?:Level|Lesson|Sentence)\s*\d+.*)$/.test(t)){
     close();h+='<h3>'+esc(t)+'</h3>';continue
    }
    if(i===2&&n>1&&j===1&&t===data.books[i].units[n-1]?.[1])continue;
    if(/^_{3,}$/.test(t))continue;
    if(i===3&&active){
      while(rows[j+1]&&!words?.[j+1]&&!note(rows[j+1])&&!/^(核心词表|Review|Sentence\s*\d+|语法笔记)$/.test(rows[j+1])&&
       (/[，、；（→]$/.test(t)||(/^[一-龥→]/.test(rows[j+1])&&t.length>22&&!/[。！？”!?]$/.test(t))))t=connect(t,rows[++j]);
      t=pretty(t);
      const m=/^【([^】]+)】(.*)$/.exec(t);
      h+=(m?'<p class="bp sr-annotation"><span>'+esc(m[1])+'</span>'+esc(m[2])+'</p>':'<p class="bp sr-meaning">'+esc(t)+'</p>');continue
    }
    const v=i===0&&vocab(t);
    if(v){h+='<div class="sr-pair"><span class="bp" lang="en">'+esc(v[1].trim())+'</span><span class="bp sr-cn">'+esc(v[2])+'</span></div>';continue}
    if(en(t)){
      while(rows[j+1]&&en(rows[j+1])&&!words?.[j+1]&&!/[.!?。！？:]["’”']?$/.test(t)&&!/^Lesson|^Tips|^Review/.test(rows[j+1])&&(i===2||i===3&&n>=14||/^[a-z]/.test(rows[j+1])))t+=' '+rows[++j];
      let tr='';
      if(rows[j+1]&&han(rows[j+1])&&!words?.[j+1]&&!note(rows[j+1])&&!vocab(rows[j+1])&&!/^实用|^(核心词表|语法笔记)/.test(rows[j+1])){
       tr=rows[++j];while(rows[j+1]&&/^[一-龥]/.test(rows[j+1])&&!/[。！？”?.]$/.test(tr)&&!/^(核心词表|语法笔记)/.test(rows[j+1])&&(i===2||i===3||tr.length>16))tr+=rows[++j];
      }
      h+=speech(t,tr);continue;
    }
    h+=fmt(t);
  }
  close();if(photo&&!illustrated)h+=illustration();return h;
 }
 function pager(i,n){
  const last=counts[i];
  return '<div class="sr-nav">'+(n>1?'<a href="'+link(i,n-1)+'" aria-label="上一頁">← 上頁</a>':'<span></span>')+
  '<form class="sr-jump"><input type="number" min="1" max="'+last+'" inputmode="numeric" aria-label="頁碼" required value="'+n+'"><button type="submit" aria-label="跳頁"> / '+last+' ↗</button></form>'+
  (n<last?'<a href="'+link(i,n+1)+'" aria-label="下一頁">下頁 →</a>':'<a href="'+link(i)+'">目錄</a>')+'</div>'
 }
 function reader(i,n){
   const b=data.books[i],j=unitNum(i,n),start=b.units[j],key='p'+i+'-'+n;
   if(state()['last'+i]!==n){state()['last'+i]=n;save()}
   const alt=(i===0||i===2)&&j?'<a class="sr-paired" href="'+link(2-i,data.books[2-i].units[j][0])+'">'+(i===0?'練同一話題的精選表達':'回到完整場景')+' ↗</a>':'';
   return heading(i,n)+'<section class="card sr-reader"><div class="sr-eyebrow">'+tag[i]+(j?'　/　'+String(j).padStart(2,'0'):'')+'</div>'+
   '<h1>'+escapeHTML(start[1])+'</h1><div class="sr-select"><select aria-label="切換單元" id="sr-unit">'+b.units.map(([p,t],k)=>'<option value="'+p+'" '+(j===k?'selected':'')+'>'+(k?String(k).padStart(2,'0')+'　':'')+esc(t)+'</option>').join('')+'</select></div>'+
   pager(i,n)+'<div class="sr-actions">'+control('mode','精讀','aria-pressed="'+(mode==='read')+'"')+control('image','原頁','aria-pressed="'+(mode==='image')+'"')+control('textsize',mode==='image'?'放大':'Aa','aria-label="放大或復原" aria-pressed="'+(mode==='read'?larger:wide)+'"')+
   (mode==='read'&&i!==3?control('mask',mask?'顯示譯文':'遮譯文','aria-pressed="'+mask+'"'):'')+
   control('mark',state()[key]?'★':'☆','aria-label="收藏本頁" aria-pressed="'+!!state()[key]+'"')+'</div>'+
   '<article id="sr-copy" class="'+(larger?'sr-large ':'')+(mask&&i!==3?'sr-hide':'')+'" data-reading="learn-'+i+'-'+n+'">'+
   (mode==='image'?'<div id="sr-original" class="'+(wide?'sr-wide':'')+'">正在打開原頁…</div><details class="sr-transcript"><summary>展開文字查詞</summary>'+lines(i,n,b.pages[n-1])+'</details>':lines(i,n,b.pages[n-1])||'<p class="small">這頁以圖片為主，請查看原頁。</p>')+
   '</article>'+((i<3||n<=13)&&mode==='read'?'<p class="sr-foot">掃描辨識文字 · 可切換原頁核對圖文</p>':'')+pager(i,n)+
   '<div class="sr-bar">'+alt+'<a href="'+link(i)+'">本書目錄</a>'+review()+'</div></section>';
 }
 async function image(i,n){
  const token=++imgEpoch,slot=$('sr-original')||$('sr-photo');
  try{
   const bytes=await FOLIO.lesson(i+'-'+n);
   if(token!==imgEpoch||!slot.isConnected)return;
   const im=new Image();im.alt=titles[i]+' · 第 '+n+' 頁'+(slot.id==='sr-photo'?'插圖':'');im.src=url=URL.createObjectURL(new Blob([bytes],{type:'image/webp'}));slot.replaceChildren(im);
  }catch{if(slot?.isConnected)slot.innerHTML=control('image','重新載入原頁')}
 }
 function show(){
   const root=$('sr-root');if(!root||!data||!current)return;
   const {i,n}=current;release();
   root.innerHTML=i==null?home():!n?contents(i):reader(i,n);
   if(n&&(mode==='image'||$('sr-photo')))image(i,n);
   fwSchedule();
 }
 async function mount(){
   release();current=null;
   const root=$('sr-root');if(!root)return;
   if(!FOLIO.has()){root.innerHTML=lockScreen();return}
   const m=/^learn(?:-([0-3])(?:-(\d+))?)?$/.exec(root.dataset.route);
   const i=m?.[1]===undefined?null:+m[1],n=i===null?0:Math.min(counts[i],+(m[2]||0));
   try{
    await init();
    if(!root.isConnected||!FOLIO.has())return;
    if(!n)mode='read';
    if(n&&!data.books[i].pages[n-1].length)mode='image';
    current={i,n};show();
   }catch{
    if(root.isConnected)root.innerHTML='<section class="card"><p>教材暫時未能載入，請檢查網絡或重新打開私人入口。</p>'+control('retry','再試一次')+'</section>';
   }
 }
 function sync(){
   document.querySelectorAll('.sr-practice').forEach(el=>{el.innerHTML=reviewButton()});
   document.querySelectorAll('[data-learn=star]').forEach(el=>{
    const on=favOn(el.dataset.key);el.textContent=on?'★':'☆';el.setAttribute('aria-pressed',String(on))
   });
 }
 document.addEventListener('click',e=>{
  const el=e.target.closest?.('[data-learn]');if(!el)return;
  const a=el.dataset.learn;
  if(a==='retry'){mount();return}
  if(a==='lock'){FOLIO.act('folio-lock',{});return}
  if(!current||!data)return;
  const {i,n}=current;
  if(a==='favorites'){PR.tab='fav';UIM.d.pt='fav';UIM.save();go('practice');return}
  if(a==='review'){PR.tab='cards';PR.src='learn';PR.day=0;MEMORY.reset();FC=null;UIM.d.pt='cards';UIM.save();go('practice');return}
  if(a==='mark'){
   const key='p'+i+'-'+n;
   if(state()[key])delete state()[key];else state()[key]=Date.now();
   save();el.textContent=state()[key]?'★':'☆';el.setAttribute('aria-pressed',String(!!state()[key]));return
  }
  if(a==='star'){
   const k=el.dataset.key,meta=Object.values(data.byPage[n]||{}).find(w=>favKey(w.en)===k);
   if(!meta)return;
   if(favOn(k))favRemove(k);else{
    const sample=COURSE_LEXICON.find(k);
    favAdd({...meta,ex:sample?.ex||'',exId:sample?.exId,exAuthor:sample?.exAuthor,src:'learn-'+i+'-'+n});
   }
   sync();return
  }
  if(a==='mode'||a==='image'){mode=a==='image'?'image':'read';wide=false;show()}
  if(a==='mask'){mask=!mask;show()}
  if(a==='textsize'){
    if(mode==='image'){wide=!wide;$('sr-original').classList.toggle('sr-wide',wide);el.setAttribute('aria-pressed',String(wide))}
    else{larger=!larger;show()}
  }
 });
 document.addEventListener('submit',e=>{
  if(!e.target.matches('.sr-jump')||!current)return;
  e.preventDefault();const n=Number(e.target.querySelector('input').value);
  if(Number.isInteger(n)&&n>0&&n<=counts[current.i])go(link(current.i,n).slice(1))
 });
 document.addEventListener('change',e=>{if(e.target.id==='sr-unit'&&current)go(link(current.i,+e.target.value).slice(1))});
 let searchTimer;
 document.addEventListener('input',e=>{if(e.target.id==='sr-filter'){clearTimeout(searchTimer);searchTimer=setTimeout(search,140)}});
 return {due,shelf,entry,origin,match:s=>route.test(s),page,mount,reset,sync,resolve,find};
})();
