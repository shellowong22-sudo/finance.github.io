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
 let data=null,pending=null,urls=[],imgEpoch=0,mode='read',wide=false,larger=false,mask=false,current=null;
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
 function release(){++imgEpoch;closeArt();urls.forEach(u=>URL.revokeObjectURL(u));urls=[]}
 function lockScreen(message=''){
   return '<section class="card sr-locked so-protect"><div class="sr-eyebrow">私人教材 · 4 冊</div><h1>場景英語與詞彙精讀</h1>'+
    '<p>每部裝置只需開啟一次。從 iPhone 主畫面進入時，請在這裡匯入原有的私人入口。</p>'+
    '<div class="sr-open"><label for="sr-entry-file">選取「打开四本教材.html」</label>'+
    '<input type="file" id="sr-entry-file" accept=".html,.htm,text/html" aria-label="選取私人入口檔案"></div>'+
    '<details><summary>已有私人連結？貼上開啟</summary>'+
    '<form id="sr-unlock" autocomplete="off"><input type="password" id="sr-link-input" aria-label="私人教材連結" placeholder="貼上完整私人連結" autocapitalize="none" spellcheck="false" autocomplete="off" maxlength="2048" required>'+
    '<button type="submit">開啟教材</button></form></details>'+
    '<p id="sr-unlock-status" role="status">'+escapeHTML(message)+'</p>'+
    '<p class="small muted">檔案只在本機讀取。此入口也能開啟彭博原資料，請勿轉發。</p><a href="#lib">返回資料庫</a></section>';
 }
 async function unlock(field,file){
   const root=field.closest('#sr-root'),card=field.closest('.sr-locked');
   if(!card||card.hasAttribute('aria-busy'))return;
   const out=card.querySelector('#sr-unlock-status');
   card.setAttribute('aria-busy','true');
   const active=()=>root?.isConnected&&card.isConnected;
   out.textContent='正在開啟教材…';
   const pasted=file?'':field.value;
   field.value='';
   try{
    if(!window.crypto?.subtle||!window.DecompressionStream)throw Error('browser');
    if(file&&file.size>32768)throw Error('entry');
    const text=file?await file.text():pasted;
    if(!active())return;
    const result=await FOLIO.importEntry(text,active);
    if(!active())return;
    await init(result.bytes);
    if(!active())return;
    await mount();
    if(!result.stored)toast('這部裝置未能儲存授權，關閉後需重新匯入。');
   }catch(err){
    if(active())out.textContent=err.message==='browser'?'請更新系統後再開啟教材。':
     err.message==='entry'||err.name==='OperationError'||err.name==='DataError'?'未能驗證入口。請選取原有的 HTML 檔案，或貼上完整私人連結。':'暫時未能讀取教材，請連上網絡再試。';
   }finally{card.removeAttribute('aria-busy')}
 }
 document.addEventListener('submit',e=>{
  if(e.target.id!=='sr-unlock')return;
  e.preventDefault();unlock(e.target.querySelector('#sr-link-input'));
 });
 document.addEventListener('change',e=>{
  if(e.target.id==='sr-entry-file'&&e.target.files?.[0])unlock(e.target,e.target.files[0]);
 });
 async function init(catalog){
   if(data)return data;
   if(pending)return pending;
   const id=version;
   pending=(async()=>{
    const blob=new Blob([catalog||await FOLIO.lesson('catalog')]);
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
 const plates=[
  {
   2:[[0,45,229,958,441]],
   3:[[0,45,229,958,441]],
   4:[[0,45,229,958,441]],
   5:[[0,45,229,958,441]],
   6:[[0,0,0,1000,1000]],
   7:[[0,37,0,940,409]],
   8:[[26,0,412,1000,1000]],
   9:[[29,45,507,944,1000]],
   10:[[1000,515,498,940,963]],
   11:[[1,0,20,1000,513]],
   12:[[14,0,304,1000,1000]],
   13:[[27,45,475,944,1000]],
   14:[[1000,0,551,1000,1000]],
   15:[[0,37,0,940,372]],
   16:[[2,0,16,1000,490]],
   17:[[1,0,10,1000,478]],
   18:[[13,45,308,944,1000]],
   19:[[23,45,491,944,1000]],
   21:[[15,0,261,1000,1000]],
   22:[[1000,495,515,932,973]],
   23:[[1,0,36,1000,1000]],
   24:[[1000,0,562,1000,1000]],
   25:[[0,0,116,593,392]],
   26:[[10,0,433,1000,1000]],
   27:[[20,45,480,944,1000]],
   28:[[25,45,479,944,1000]],
   29:[[23,45,455,944,1000]],
   30:[[27,45,482,944,1000]],
   31:[[28,45,466,944,1000]],
   32:[[1000,0,580,1000,1000]],
   33:[[0,37,0,940,381]],
   34:[[1,0,21,1000,492]],
   35:[[1,0,140,1000,1000]],
   36:[[27,45,444,944,1000]],
   37:[[29,45,443,944,1000]],
   38:[[14,45,462,944,1000]],
   39:[[13,45,424,944,1000]],
   40:[[1000,0,550,1000,1000]],
   41:[[0,37,0,940,375]],
   42:[[10,0,440,1000,1000]],
   43:[[22,45,457,944,1000]],
   44:[[26,45,461,944,1000]],
   45:[[23,45,456,944,1000]],
   46:[[28,45,474,944,1000]],
   47:[[1000,0,610,1000,1000]],
   48:[[0,0,0,1000,1000]],
   49:[[0,37,0,940,376]],
   50:[[1,0,23,1000,478]],
   51:[[25,0,433,1000,1000]],
   52:[[1000,586,523,928,960]],
   53:[[1,0,19,1000,479]],
   54:[[10,0,446,1000,1000]],
   55:[[13,0,429,1000,1000]],
   56:[[1000,0,548,1000,1000]],
   57:[[0,37,0,940,375]],
   58:[[1,0,13,1000,488]],
   59:[[1,0,19,1000,483]],
   60:[[1,0,10,1000,488]],
   61:[[10,0,452,1000,1000]],
   62:[[13,0,452,1000,1000]],
   63:[[15,0,481,1000,1000]],
   64:[[1000,0,530,1000,1000]],
   65:[[0,37,0,940,377]],
   66:[[8,0,275,1000,1000]],
   67:[[1000,594,469,952,962]],
   68:[[2,0,15,1000,485]],
   69:[[1000,389,270,941,970]],
   70:[[1,0,16,1000,1000]],
   71:[[15,0,466,1000,1000]],
   72:[[1000,0,641,1000,1000]],
   73:[[0,37,0,940,371]],
   74:[[2,0,22,1000,486]],
   75:[[9,0,362,1000,1000]],
   76:[[10,0,321,1000,1000]],
   77:[[25,0,501,1000,1000]],
   78:[[1000,0,610,1000,1000]],
   79:[[0,37,0,940,368]],
   80:[[13,0,431,1000,1000]],
   81:[[1000,525,470,944,986]],
   82:[[1,0,16,1000,510]],
   83:[[16,0,373,1000,1000]],
   84:[[26,0,433,1000,1000]],
   85:[[25,0,462,1000,1000]],
   86:[[1000,0,582,1000,1000]],
   87:[[0,0,0,1000,1000]],
   88:[[0,37,0,940,370]],
   89:[[13,0,419,1000,1000]],
   90:[[1000,518,442,968,930]],
   91:[[1,0,16,1000,510]],
   92:[[14,0,463,1000,1000]],
   93:[[34,0,509,1000,1000]],
   94:[[26,0,472,1000,1000]],
   95:[[1000,0,635,1000,1000]],
   96:[[0,37,0,940,393]],
   97:[[1,0,12,1000,505]],
   98:[[13,0,390,1000,1000]],
   99:[[26,0,475,1000,1000]],
   100:[[19,0,399,1000,1000]],
   101:[[21,0,401,1000,1000]],
   102:[[18,0,399,1000,1000]],
   103:[[1000,0,604,1000,1000]],
   104:[[0,37,0,940,378]],
   105:[[1,0,16,1000,437]],
   106:[[9,0,311,1000,1000]],
   107:[[24,0,415,1000,1000]],
   108:[[26,0,475,1000,1000]],
   109:[[31,0,483,1000,1000]],
   110:[[1000,0,656,1000,1000]],
   111:[[0,37,0,940,375]],
   112:[[1,0,16,1000,506]],
   113:[[2,0,19,1000,510]],
   114:[[1,0,15,1000,491]],
   115:[[6,0,255,1000,1000]],
   116:[[21,0,465,1000,1000]],
   117:[[22,0,467,1000,1000]],
   118:[[1000,0,596,1000,1000]],
   119:[[0,37,0,940,383]],
   120:[[1,0,20,1000,530]],
   121:[[10,0,419,1000,1000]],
   122:[[29,0,480,1000,1000]],
   123:[[1000,513,545,935,965]],
   124:[[1,0,16,1000,530]],
   125:[[8,0,337,1000,1000]],
   127:[[0,0,0,1000,1000]],
   128:[[0,37,0,940,382]],
   129:[[8,0,376,1000,1000]],
   131:[[14,0,302,1000,1000]],
   132:[[25,0,458,1000,1000]],
   133:[[24,0,453,1000,1000]],
   134:[[25,0,457,1000,1000]],
   135:[[27,0,495,1000,1000]],
   136:[[1000,0,563,1000,1000]],
   137:[[0,37,0,940,377]],
   138:[[1,0,12,1000,484]],
   139:[[1,0,20,1000,493]],
   140:[[1,0,81,1000,1000]],
   141:[[13,0,416,1000,1000]],
   142:[[13,0,431,1000,1000]],
   143:[[23,0,430,1000,1000]],
   144:[[1000,0,573,1000,1000]],
   145:[[0,37,0,940,373]],
   146:[[1,0,130,1000,1000]],
   147:[[21,0,435,1000,1000]],
   148:[[25,0,489,1000,1000]],
   149:[[25,0,449,1000,1000]],
   150:[[20,0,440,1000,1000]],
   151:[[1000,0,561,1000,1000]],
   152:[[0,37,0,940,386]],
   153:[[1,0,136,1000,1000]],
   154:[[26,0,474,1000,1000]],
   155:[[28,0,486,1000,1000]],
   157:[[1,0,133,1000,1000]],
   158:[[13,0,399,1000,1000]],
   159:[[1000,0,555,1000,1000]],
   160:[[0,37,0,940,382]],
   161:[[24,0,499,1000,1000]],
   162:[[20,0,454,1000,1000]],
   163:[[20,0,450,1000,1000]],
   164:[[27,0,475,1000,1000]],
   165:[[27,0,482,1000,1000]],
   166:[[22,0,453,1000,1000]],
   167:[[1000,0,641,1000,1000]],
   168:[[0,0,0,1000,1000]],
   169:[[0,37,0,940,365]],
   170:[[7,0,338,1000,1000]],
   171:[[22,0,449,1000,1000]],
   172:[[1000,515,520,960,953]],
   173:[[1,0,82,1000,1000]],
   174:[[25,0,491,1000,1000]],
   175:[[25,0,474,1000,1000]],
   176:[[1000,0,555,1000,1000]],
   177:[[0,37,0,940,378]],
   178:[[11,0,373,1000,1000]],
   179:[[1000,553,523,943,950]],
   180:[[1,0,127,1000,1000]],
   181:[[1000,568,444,967,984]],
   182:[[2,0,23,1000,517]],
   183:[[17,0,398,1000,1000]],
   184:[[26,0,473,1000,1000]],
   185:[[19,0,438,1000,1000]],
   186:[[1000,0,608,1000,1000]],
   187:[[0,37,0,940,384]],
   188:[[10,0,397,1000,1000]],
   189:[[20,0,468,1000,1000]],
   190:[[25,0,473,1000,1000]],
   191:[[1000,538,550,967,965]],
   192:[[1,0,20,1000,519]],
   193:[[10,0,362,1000,1000]],
   194:[[29,0,490,1000,1000]],
   195:[[1000,0,638,1000,1000]],
   196:[[0,37,0,940,357]],
   197:[[12,0,411,1000,1000]],
   198:[[22,0,429,1000,1000]],
   199:[[27,0,500,1000,1000]],
   200:[[22,0,468,1000,1000]],
   201:[[1000,549,470,972,980]],
   202:[[1,0,9,1000,521]],
   203:[[12,0,388,1000,1000]],
   204:[[1000,0,623,1000,1000]],
   205:[[0,37,0,940,366]],
   206:[[20,0,431,1000,1000]],
   207:[[23,0,447,1000,1000]],
   208:[[20,0,451,1000,1000]],
   209:[[24,0,458,1000,1000]],
   210:[[23,0,462,1000,1000]],
   211:[[1000,557,434,978,977]],
   212:[[0,0,0,1000,1000]],
   213:[[1000,0,602,1000,1000]],
   214:[[0,0,0,1000,1000]],
   215:[[0,37,0,940,351]],
   216:[[1,0,18,1000,467]],
   217:[[1,0,27,1000,490]],
   218:[[11,0,394,1000,1000]],
   219:[[1000,552,464,957,971]],
   220:[[1,0,14,1000,496]],
   221:[[1,0,9,1000,505]],
   222:[[15,0,490,1000,1000]],
   223:[[1000,0,690,1000,1000]],
   224:[[0,37,0,940,368]],
   225:[[1,0,20,1000,458]],
   226:[[1,0,16,1000,1000]],
   227:[[25,0,485,1000,1000]],
   228:[[24,0,497,1000,1000]],
   229:[[31,0,500,1000,1000]],
   230:[[24,0,467,1000,1000]],
   231:[[1000,0,587,1000,1000]],
   232:[[0,37,0,940,361]],
   233:[[2,0,30,1000,458]],
   234:[[1,0,19,1000,470]],
   235:[[1,0,24,1000,1000]],
   236:[[30,0,496,1000,1000]],
   237:[[1000,514,440,943,987]],
   238:[[17,0,401,1000,1000]],
   239:[[23,0,456,1000,1000]],
   241:[[0,37,0,940,367]],
   242:[[11,0,397,1000,1000]],
   243:[[1000,538,492,970,963]],
   244:[[1,0,15,1000,458]],
   245:[[11,0,402,1000,1000]],
   246:[[22,0,405,1000,1000]],
   247:[[23,0,480,1000,1000]],
   248:[[27,0,488,1000,1000]],
   249:[[1000,0,624,1000,1000]],
   250:[[0,37,0,940,393]],
   251:[[8,0,410,1000,1000]],
   252:[[21,0,440,1000,1000]],
   253:[[24,0,432,1000,1000]],
   254:[[1000,540,428,973,958]],
   255:[[1,0,20,1000,1000]],
   256:[[13,0,430,1000,1000]],
   257:[[24,0,477,1000,1000]],
   258:[[1000,0,588,1000,1000]],
   259:[[0,0,0,1000,1000]],
   260:[[0,37,0,940,363]],
   261:[[2,0,13,1000,415]],
   262:[[11,0,421,1000,1000]],
   263:[[24,0,513,1000,1000]],
   264:[[27,0,479,1000,1000]],
   265:[[23,0,489,1000,1000]],
   266:[[1000,0,600,1000,1000]],
   267:[[0,37,0,940,360]],
   268:[[1,0,53,1000,1000]],
   269:[[27,0,490,1000,1000]],
   270:[[26,0,525,1000,1000]],
   271:[[13,0,418,1000,1000]],
   272:[[29,0,511,1000,1000]],
   274:[[0,37,0,940,352]],
   275:[[10,0,346,1000,1000]],
   276:[[33,0,517,1000,1000]],
   277:[[14,0,456,1000,1000]],
   278:[[31,0,505,1000,1000]],
   279:[[1000,0,625,1000,1000]],
   280:[[0,37,0,940,364]],
   281:[[1,0,15,1000,510]],
   282:[[11,0,451,1000,1000]],
   283:[[25,0,474,1000,1000]],
   284:[[28,0,491,1000,1000]],
   285:[[1000,0,536,1000,1000]],
   286:[[0,37,0,940,357]],
   287:[[13,0,437,1000,1000]],
   288:[[1000,526,205,905,432]],
   289:[[0,0,0,1000,1000]],
   290:[[30,0,521,1000,1000]],
   291:[[23,0,491,1000,1000]],
   292:[[1000,0,624,1000,1000]],
   20:[[1000,531,575,893,955]],
   130:[[1000,154,449,877,932]],
   156:[[1000,148,507,863,915]],
   126:[[1000,3,499,498,885]],
   240:[[1000,261,613,804,935]],
   273:[[1000,585,688,952,949]],
   1:[[0,73,446,910,875,[0,6]]]
  },
  {
   1:[[0,0,0,1000,1000]],
   5:[[6,65,674,909,933]],
   7:[[1,212,76,716,327]],
   8:[[2,462,135,948,370,[0,205]],[23,623,649,923,949]],
   12:[[1000,642,619,942,948]],
   17:[[1000,545,660,913,957]],
   22:[[1000,709,614,920,955]],
   26:[[1000,621,590,938,955]],
   29:[[1000,542,598,885,906]],
   33:[[1000,530,592,855,957]],
   49:[[1000,553,690,863,947]],
   59:[[1000,549,559,876,959]],
   77:[[1000,536,618,873,926]],
   82:[[1000,590,607,936,958]],
   95:[[1000,561,635,857,940]],
   98:[[1000,539,610,944,956]],
   101:[[1000,522,665,844,951]],
   109:[[1000,546,578,866,956]],
   114:[[1,116,83,930,287],[1000,590,606,924,940]],
   118:[[1000,548,629,855,944]],
   14:[[3,600,78,988,261],[12,583,354,983,525]],
   19:[[6,560,231,890,380],[13,533,473,959,651],[21,155,749,780,941]],
   20:[[3,252,220,813,507],[15,358,743,725,957]],
   21:[[1,705,70,928,234]],
   23:[[10,564,460,942,590]],
   24:[[4,601,236,953,393],[15,520,654,940,887]],
   25:[[5,554,133,940,339],[17,514,451,871,632]],
   31:[[6,500,326,955,510]],
   32:[[3,589,205,974,421]],
   45:[[5,287,423,823,727]],
   46:[[12,305,620,757,820]],
   50:[[16,549,688,960,879]],
   51:[[3,459,97,880,279],[14,391,359,886,575],[23,456,628,875,809]],
   52:[[1,407,51,957,263]],
   53:[[7,428,212,898,393],[23,507,615,913,777]],
   55:[[11,565,432,887,593],[17,565,630,896,785]],
   56:[[5,644,169,959,324]],
   57:[[4,592,158,888,308],[11,591,391,889,534],[17,596,672,885,815]],
   58:[[3,158,363,956,546]],
   60:[[18,550,769,888,960]],
   61:[[3,443,87,841,238],[9,449,257,817,449],[21,475,769,831,953]],
   62:[[3,542,87,898,241],[9,566,260,905,445],[21,608,762,914,957]],
   63:[[4,534,80,874,270],[11,525,279,871,467]],
   64:[[4,658,185,990,388],[16,543,580,967,748]],
   65:[[3,481,73,940,282]],
   67:[[6,336,350,809,522]],
   75:[[5,595,161,869,317],[17,571,518,899,663],[28,598,819,859,948]],
   78:[[10,326,738,732,952]],
   79:[[2,425,101,843,246],[13,267,330,655,507],[22,430,515,869,669],[33,254,741,672,958]],
   80:[[1,515,92,896,258]],
   83:[[9,600,444,882,586],[14,648,608,888,747],[19,597,746,885,884]],
   84:[[5,201,311,871,514],[10,231,721,800,927]],
   85:[[3,502,102,873,231],[12,663,431,955,591]],
   86:[[5,111,259,831,438],[10,541,457,936,629],[15,232,736,786,923]],
   88:[[10,234,654,804,839]],
   89:[[6,188,140,726,319],[11,185,494,724,673],[17,607,753,881,950]],
   104:[[23,117,689,967,813]],
   113:[[26,220,763,717,962]],
   120:[[3,108,197,942,366],[27,107,596,945,773]],
   131:[[0,42,166,928,512]],
   9:[[0,0,0,1000,334]],
   13:[[0,0,0,1000,334]],
   18:[[0,0,0,1000,334]],
   27:[[0,0,0,1000,334]],
   30:[[0,0,0,1000,334]],
   34:[[0,0,0,1000,334]],
   38:[[0,0,0,1000,334]],
   41:[[0,0,0,1000,334]],
   70:[[0,0,0,1000,334]],
   74:[[0,0,0,1000,334]],
   92:[[0,0,0,1000,334]],
   96:[[0,0,0,1000,334]],
   99:[[0,0,0,1000,334]],
   102:[[0,0,0,1000,334]],
   106:[[0,0,0,1000,334]],
   110:[[0,0,0,1000,334]],
   115:[[0,0,0,1000,334]],
   119:[[0,0,0,1000,334]],
   123:[[0,0,0,1000,334]],
   126:[[0,0,0,1000,334]]
  },
  {
   1:[[0,0,0,1000,1000]],
   2:[[1,493,35,925,400,[0,7]]],
   3:[[1,520,65,924,354,[0,15]]],
   4:[[1,0,117,315,387,[0,25]]],
   5:[[1,436,0,925,377,[0,33]]],
   6:[[1,462,0,925,374,[0,41]]],
   7:[[1,491,106,919,391,[0,49]]],
   8:[[1,507,0,925,370,[0,57]]],
   9:[[1,438,0,925,372,[0,65]]],
   10:[[1,442,0,925,369,[0,73]]],
   11:[[1,511,12,923,368,[0,79]]],
   12:[[1,423,0,925,368,[0,88]]],
   13:[[1,440,0,925,379,[0,96]]],
   14:[[1,434,0,925,373,[0,104]]],
   15:[[1,39,0,549,381,[0,111]]],
   16:[[1,435,0,925,380,[0,119]]],
   17:[[1,482,59,920,389,[0,128]]],
   18:[[1,47,25,527,366,[0,137]]],
   19:[[1,412,0,925,373,[0,145]]],
   20:[[1,445,0,925,372,[0,152]]],
   21:[[1,427,0,925,371,[0,160]]],
   22:[[1,445,0,925,365,[0,169]]],
   23:[[1,436,0,925,374,[0,177]]],
   24:[[1,445,0,925,377,[0,187]]],
   25:[[1,550,21,925,375,[0,196]]],
   26:[[1,462,72,948,370,[0,205]]],
   27:[[1,451,0,925,346,[0,215]]],
   28:[[1,476,0,925,365,[0,224]]],
   29:[[1,444,0,925,355,[0,232]]],
   30:[[1,466,59,925,359,[0,241]]],
   31:[[1,434,0,925,377,[0,250]]],
   32:[[1,505,0,925,361,[0,260]]],
   33:[[1,0,0,502,360,[0,267]]],
   34:[[1,435,0,925,350,[0,274]]],
   35:[[1,460,0,925,356,[0,280]]],
   36:[[1,427,0,925,351,[0,286]]]
  },
  {
   1:[[0,0,0,1000,1000]],
   12:[[0,0,0,1000,1000]],
   13:[[0,0,0,1000,1000]]
  }
 ];
 // Source windows are in thousandths of the page. The photograph stays encrypted
 // until the user opens this lesson. One object URL serves all its illustrations.
 function figures(i,n){
  if(mode!=='read')return [];
  const list=plates[i][n]||[];
  return list.map(([j,x,y,right,bottom,origin])=>{
   const [a,b]=origin||[i,n];
   return [j,a,b,x,y,right-x,bottom-y,a===2?1540/1089:a===3?612/792:1640/2321]
  }).concat((data.books[i].photos?.[n]||[]).map(([j,x,y,w,h,r])=>[j,i,n,10*x,10*y,10*w,10*h,r*h/w]));
 }
 function plate(p,index){
  const [,a,b,x,y,w,h,ratio]=p,aspect=w*ratio/h;
  const src=a+'-'+b,meta=data.books[a],label=meta.units[unitNum(a,b)][1]+' · 第 '+b+' 頁';
  let style='aspect-ratio:'+aspect+';--crop-ratio:'+(w/h)+';--scale:'+(100000/w)+'%;--left:'+(-100*x/w)+'%;--top:'+(-100*y/h)+'%';
  // The scan wraps text around these speech bubbles. Keep the whole map visible.
  if(a===1&&b===51&&index===0)style+=';--clip:polygon(14% 0,100% 0,100% 100%,33% 100%,33% 79%,0 79%,0 43%,14% 43%)';
  if(a===1&&b===51&&index===2)style+=';--clip:polygon(15% 0,100% 0,100% 100%,32% 100%,32% 79%,0 79%,0 39%,15% 39%)';
  if(a===1&&b===50)style+=';--clip:polygon(19% 0,100% 0,100% 100%,35% 100%,35% 81%,0 81%,0 42%,19% 42%)';
  const cls=aspect<0.68&&w<520?'portrait':aspect<.94?'vertical':aspect>=1.85?'wide':'landscape';
  return '<figure class="sr-plate sr-'+cls+(current?.i===1&&a===0?' sr-inline-scene':'')+'" '+(!index?' id="sr-photo"':'')+'><button type="button" class="sr-frame" data-plate="'+src+'" aria-label="放大插圖 · '+esc(label)+'" style="'+style+'" disabled><span class="sr-load">載入插圖…</span></button></figure>';
 }
 function closeArt(){
  const dialog=$('sr-view');if(!dialog)return;
  if(dialog.open)dialog.close();
  dialog.remove()
 }
 function enlarge(frame){
  closeArt();
  const dialog=document.createElement('dialog');dialog.id='sr-view';
  dialog.setAttribute('aria-label','教材插圖');
  const view=document.createElement('div'),windowEl=document.createElement('div');
  view.className='sr-view-body';windowEl.className='sr-enlarged';
  windowEl.style.cssText=frame.style.cssText;
  const img=frame.querySelector('img').cloneNode();
  const cap=img.alt;
  const layer=document.createElement('span');layer.className='sr-window';layer.append(img);windowEl.append(layer);view.append(windowEl);
  dialog.innerHTML='<header><span>'+esc(cap)+'</span><button type="button" data-scale aria-label="放大插圖" aria-pressed="false">＋</button><button type="button" aria-label="關閉插圖" data-close>×</button></header>';
  dialog.append(view);document.body.append(dialog);
  const fit=()=>windowEl.style.width=Math.min(dialog.clientWidth,innerHeight*.72*parseFloat(frame.style.aspectRatio))+'px';
  dialog.addEventListener('click',e=>{
   if(e.target===dialog||e.target.closest('[data-close]'))closeArt();
   if(e.target.closest('[data-scale],.sr-enlarged')){
    const b=dialog.querySelector('[data-scale]'),large=b.getAttribute('aria-pressed')==='true';
    b.setAttribute('aria-pressed',String(!large));b.textContent=large?'＋':'−';b.setAttribute('aria-label',large?'放大插圖':'縮小插圖');
    if(large)fit();else windowEl.style.width=Math.max(view.clientWidth*1.8,800)+'px';
   }
  });
  dialog.onclose=()=>dialog.remove();dialog.showModal();fit()
 }
 document.addEventListener('click',e=>{
  const frame=e.target.closest?.('#sr-copy [data-plate]');
  if(!frame)return;
  if(frame.querySelector('img'))enlarge(frame);
  else loadArt(frame.dataset.plate,[frame],imgEpoch)
 });
 async function loadArt(source,slots,token){
  const [a,b]=source.split('-').map(Number);
  try{
   const bytes=await FOLIO.lesson(source);
   if(token!==imgEpoch||!slots.some(slot=>slot.isConnected))return;
   const obj=URL.createObjectURL(new Blob([bytes],{type:'image/webp'}));urls.push(obj);
   const im=new Image();im.src=obj;await im.decode();
   if(token!==imgEpoch)return;
   for(const slot of slots){
    if(!slot.isConnected)continue;
    const img=im.cloneNode();img.alt=titles[a]+' · 第 '+b+' 頁'+(slot.dataset.plate?'插圖':'');
    if(slot.dataset.plate){
     slot.disabled=false;slot.classList.remove('sr-retry');
     slot.setAttribute('aria-label','放大插圖 · '+img.alt);
     slot.style.aspectRatio=String(im.naturalWidth/im.naturalHeight*parseFloat(slot.style.getPropertyValue('--crop-ratio')||'1'));
    }
    if(slot.dataset.plate){
     const layer=document.createElement('span');layer.className='sr-window';layer.append(img);slot.replaceChildren(layer)
    }else slot.replaceChildren(img)
   }
  }catch{
   if(token!==imgEpoch)return;
   for(const slot of slots)if(slot.isConnected){
    if(!slot.dataset.plate){slot.innerHTML=control('image','重新載入原頁');continue}
    slot.disabled=false;slot.classList.add('sr-retry');slot.textContent='重試載入插圖';slot.setAttribute('aria-label',slot.textContent);
   }
  }
 }
 function showArt(i,n){
   const sets=new Map(),add=(src,slot)=>{if(!sets.has(src))sets.set(src,[]);sets.get(src).push(slot)};
   if(mode==='image')add(i+'-'+n,$('sr-original'));
   else $('sr-copy').querySelectorAll('[data-plate]').forEach(el=>add(el.dataset.plate,el));
   for(const [source,slots] of sets)loadArt(source,slots,imgEpoch)
 }

 // One reusable expression and one topic phrase at most per sentence.
 const themeTerms=[
 'wife|daughter|father|mother|parents|siblings|engineer|from the USA|enjoys|brother|sister',
 'family dinners|barbecue|vacation|visited|movie night|family time',
 'named|long walk|feed|twice a day|vet|pet|regularly',
 'hosting|planning|engage in|join us|celebrating|birthday party',
 'foundation|strong relationship|compromise|quality time|focusing on|distractions',
 'book a flight|baggage allowance|flight booking|reschedule|flight reservation',
 'hotel reservation|double room|higher floor|non-smoking room|nice view',
 'entrance fee|opening hours|in advance|must-see|hire a guide',
 'safety precautions|travel insurance|emergency contact number',
 'get around|subway ticket|single-use ticket|schedule|bus fare',
 'nutritious breakfast|oatmeal|vegetables|salad|sugary drinks',
 'lose one pound|realistic goals|motivated|discouragement|calories',
 'stretching|muscles|strength training|martial arts',
 'great time|dog leash|safety|exercise',
 'more tired|see a doctor|family doctor|appointment',
 'groceries|shopping list|basket|cart|supermarket',
 'return policy|return|refund|exchange|replacement|defect',
 'negotiate|lowest price|better deal|fair price|discount',
 'promotions|sale|coupon|sale items|save|discount',
 'outfit|colors|medium|larger size|fitting room',
 'reservation|menu|recommend|appetizer|dessert',
 'ingredients|olive oil|boil|fry|mix|pasta',
 'dietary preferences|vegetarian|dairy|specific foods|fresh',
 'international cuisine|flavors|traditional|delicious|regional spices',
 'cup of coffee|tea|pastry|pastries|to go',
 'movie genre|recommend|film|plot|actor',
 'concert|unforgettable|performing|attending|stress reliever',
 'reading|authors|summary|intrigued|book',
 'board games|board game|strategy|werewolf|game',
 'sport|basketball|table tennis|team|game',
 'career plan|gain experience|leadership role|public speaking|team leader',
 'interview|experience|work under pressure|public speaking|weaknesses',
 'role|responsibilities|tasks|deliverables|overseeing',
 'workload|deadlines|challenging|stress|challenges',
 'skills|objectives|target|milestones|progress'
 ].map(list=>new RegExp('\\b(?:'+list+')\\b','i'));
 const frames=/\b(?:can I have|could I have|I(?:’|')d like(?: to)?|I would like(?: to)?|I(?:’|')m happy because|I catch up with|when I(?:’|')m happy|how do you|I really like|I like|you(?:’|')re|can I get|can I|could you|could I|can you|do you have|how much|what(?:'s| is)|is it possible to|how long|I need to|I have|have you ever|have you|there (?:are|is)|we need to|I usually|I often|my (?:main )?goal is to|in my family|I(?:’|')m looking for|I want to|I think|let(?:’|')s|I prefer|we often|I always|I make sure|I avoid|I've been|we usually|I set|I take|I track|do you|what do you|what are|how about|where can I|are there|do we need to|are you|would you|it(?:’|')s|my favorite|one of my|this is|this helps to|my career plan is to|in the long term|my greatest strength|I love|we will|you should|I find|I wear|I use)\b/i;
 const daily=/\b(?:sweet milk tea|less sugar|americano|medium-well|black pepper steak|fresh start|catch up with|handle pressure|very much|apples|incredibly bright|birthday|return|refund|appointment|reservation|train station|platform|shirt|color|size|fit|time to|breakfast|grocery|membership card|pressure|conversation|English|happy|family|coffee|work|hotel|learn|question|practice|meeting|shopping|receipt|problem|project|friend|experience|morning|important|idea|understand|mistake|confidence|answer|decision|customer|restaurant|airport|tomorrow|yesterday|weekend|remember)\b/i;
 function decorate(i,n){
   const root=$('sr-copy');if(!root||mode!=='read')return;
   const topic=i===0||i===2?themeTerms[unitNum(i,n)-1]:null;
   root.querySelectorAll('.sr-speech [lang=en]').forEach(el=>{
    const t=el.textContent,ranges=[];
    const add=(m,cls)=>{
      if(!m)return;
      const st=m.index,end=st+m[0].length;
      if(ranges.some(r=>r.st<end&&r.end>st))return;
      ranges.push({st,end,cls})
    };
    if(i===3){
     for(const m of t.matchAll(/\b[A-Za-z]+(?:-[A-Za-z]+)*\b/g)){
      if(m[0].length>=5&&data.heads.has(m[0].toLowerCase()))add(m,'focus');
      if(ranges.length===3)break;
     }
    }else{
     const key=topic?.exec(t)||daily.exec(t),use=frames.exec(t);
     add(use,'frame');
     add(key,'focus');
     if(use&&key&&ranges.length===1){const m=daily.exec(t.slice(use.index+use[0].length));if(m){m.index+=use.index+use[0].length;add(m,'focus')}}
    }
    if(!ranges.length)return;
    let k=0;el.replaceChildren();
    for(const m of ranges.sort((a,b)=>a.st-b.st)){
     if(m.st>k)el.append(t.slice(k,m.st));
     const b=document.createElement('span');b.className='sr-'+m.cls+'-text';b.textContent=t.slice(m.st,m.end);el.append(b);k=m.end;
    }
    if(k<t.length)el.append(t.slice(k));
   });
 }
 const titleLine=t=>/^(?:点餐|描述心情|聊天话题|表达喜好|夸奖他人|聊聊日常|生活口语|工作英语|相互问候|常用短语|常用表达|解决方法|场景总操练|表达情感|学习痛点|核心家庭|大家庭|学习方法|常用句型|标准对话|实用词汇|实用场景|实用表达|语法笔记|核心词表|Tips|Review|(?:场景|痛点|问题|雷区|步骤|方法|原则|误区|案例|误区|技巧)[零一二三四五六七八九十\d]*)$/.test(t);
 function accentRow(i,t,j,rows){
   if(i===1&&/双师口语小课堂/.test(t)&&t.length<20)return '<div class="sr-ribbon">'+esc(t)+'</div>';
   if(i===1&&j===0&&t.length>11&&/[？?!！]$/.test(t))return '<p class="bp sr-kicker">'+esc(t)+'</p>';
   if(i===1&&/^(?:结果|后果|方案|总结|结论|建议|核心目标|正确答案)[：:]/.test(t)){
    const [key,...rest]=t.split(/[:：]/);
    return '<p class="bp sr-takeaway '+(/结果|后果/.test(key)?'sr-caution':'')+'"><b>'+esc(key)+'</b>'+esc(rest.join('：'))+'</p>'
   }
   if(i===1&&/^(?:你|问|Daniel|Snow|A|B)[:：]\s*/.test(t)){
    const m=/^([^:：]+)[:：]\s*(.+)$/.exec(t);if(!m)return '';
    const answer=m[2],model=/^(Daniel|Snow)$/.test(m[1]);
    return '<div class="sr-role'+(model?' sr-model':'')+'"><b>'+esc(m[1])+'</b>'+(en(answer)?speech(answer,''):fmt(answer))+'</div>'
   }
   if(i===1&&/^[一-龥]{2,9}$/.test(t)&&/^[A-Z]/.test(rows[j+1]||'')&&!/^(认知篇|方法篇)$/.test(t))return '<h3>'+esc(t)+'</h3>';
   if(i===1&&/^[A-Za-z'“"‘ -]/.test(t)){
    const parts=/^(.{5,}?[!.?？。！])\s*([一-龥].*)$/.exec(t);
    if(parts&&en(parts[1]))return speech(parts[1].replace(/？/g,'?').replace(/！/g,'!'),parts[2])
   }
   if(i===0&&/^\d\d$/.test(t)&&han(rows[j+1]||''))return '<span class="sr-seq">'+esc(t)+'</span>';
   if(i<2&&titleLine(t))return '<h3'+(t==='Tips'?' class="sr-tips"':'')+'>'+esc(t)+'</h3>';
   return '';
 }


 function lines(i,n,rows){
  const words=i===3?data.byPage[n]:null;
  let h='',active=false;
  const art=figures(i,n);let next=0;
  const through=j=>{while(next<art.length&&art[next][0]<=j){h+=plate(art[next],next);next++}};
  const close=()=>{if(active)h+='</section>';active=false};
  const previous=i===3&&n>1?data.byPage[n-1]?.[data.books[i].pages[n-2].length-1]:null;
  if(previous&&mode==='read'){
    active=true;
    h+='<section class="sr-word"><a class="sr-link" href="'+link(i,n-1)+'">'+esc(previous.en)+'<span>接上頁 ↖</span></a>';
  }
  const note=t=>/^【[^】]+】/.test(t);
  const vocab=t=>/^([A-Za-z][A-Za-z' -]{0,36})\s+([\u4e00-\u9fff/、，（）]{1,24})$/.exec(t);
  for(let j=0;j<rows.length;j++){
    through(j);
    let t=rows[j].trim();if(!t)continue;
    if(i<2&&mode==='read'&&(/^(?:认知篇|方法篇|实用场景英语口语|\d{3}(?:实用场景英语口语)?)$/.test(t)))continue;
    if(i===0&&n>5&&mode==='read'&&j===0&&/^Less[o0]n\s*\d+/i.test(t)){
      let k=1;while(k<6&&rows[k]&&!han(rows[k]))k++;
      if(k<6&&rows[k]?.length<16){h+='<h3 class="bp" lang="en">'+esc(rows.slice(1,k).join(' '))+'</h3>';j=k;continue}
    }
    if(i===0&&n>5&&mode==='read'&&j===0&&/^Chapter /.test(t)&&rows.length<5){h+='<h3 class="bp">'+esc(rows.join(' '))+'</h3>';break}
    if(i===1&&n>=5&&mode==='read'&&/^Level\s*\d+$/.test(t))continue;

    if(i===0&&mode==='read'&&n>5&&/^[一-龥]/.test(t)&&t.length>=25){
      while(rows[j+1]&&/^[一-龥]/.test(rows[j+1])&&!/[。？！”]$/.test(t)&&!titleLine(rows[j+1])&&j<12)t+=rows[++j];
    }
    if(i===1&&n===8&&j===0&&mode==='read')t=t.replace('1万','1 万');
    if(i===1&&mode==='read'){
      if([7,14,50,51,52,53,78,79,80].includes(n)){
        // Keep isolated map labels tappable without merging them into a sentence.
        if(/^[A-Za-z]{2,18}$/.test(t)||n===7&&[1,3,4,5,7,8].includes(j)){
          h+='<span lang="en" class="bp sr-node">'+esc(t)+'</span>';continue
        }
        if(/^[A-Za-z]+\s*\+\s*[A-Za-z]+/.test(t)){
          h+='<p class="bp sr-equation">'+esc(t.replace(/\s*\+\s*/g,' + '))+'</p>';continue
        }
        if(/^[）·]?(?:核心词|语出成句|关键词积累成功|Daniel 语出成句)$/.test(t)){
          h+='<h3>'+esc(t.replace(/^[）·]/,''))+'</h3>';continue
        }
      }
      if(n===51)t=t.replace(/\bandI\b/g,'and I');
      if(n===83||n===87)t=t.replace(/\bgoto\b/g,'go to');
    }
    const block=accentRow(i,t,j,rows);
    if(block){h+=block;continue}

    if(i===0){
     const pair=paired(rows,j);
     if(pair){h+=pair[0];j=pair[1];continue}
    }
    if(i===0&&n===289&&mode==='read'&&j===1){
      h+=speech(t.replace(/^Is et /,'I set '),rows[2])+speech(rows[3],rows[4])+
       speech(rows[6].replace(/sold on't$/,'so I don’t')+' '+rows[7],rows[9]+rows[11])+speech(rows[8]+' '+rows[10],rows[12]);j=12;continue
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
      h+=(m?'<p class="bp sr-annotation" data-kind="'+esc(m[1])+'"><span>'+esc(m[1])+'</span>'+esc(m[2])+'</p>':'<p class="bp sr-meaning">'+esc(t)+'</p>');continue
    }
    const v=i===0&&vocab(t);
    if(v){h+='<div class="sr-pair"><span class="bp" lang="en">'+esc(v[1].trim())+'</span><span class="bp sr-cn">'+esc(v[2])+'</span></div>';continue}
    if(en(t)){
      while(rows[j+1]&&en(rows[j+1])&&!(i===1&&/^[a-z]{2,18}$/i.test(rows[j+1])&&[7,14,50,51,52,53,78,79,80].includes(n))&&!words?.[j+1]&&!/[.!?。！？:]["’”']?$/.test(t)&&!/^Lesson|^Tips|^Review/.test(rows[j+1])&&(i===2||i===3&&n>=14||/^[a-z]/.test(rows[j+1])))t+=' '+rows[++j];
      let tr='';
      if(rows[j+1]&&han(rows[j+1])&&!words?.[j+1]&&!note(rows[j+1])&&!(i===0&&vocab(rows[j+1]))&&!titleLine(rows[j+1])&&!/^实用|^(核心词表|语法笔记)/.test(rows[j+1])){
       tr=rows[++j];while(rows[j+1]&&/^[一-龥]/.test(rows[j+1])&&!titleLine(rows[j+1])&&!/[。！？”?.]$/.test(tr)&&!/^(核心词表|语法笔记)/.test(rows[j+1])&&(i===2||i===3||tr.length>16))tr+=rows[++j];
      }
      h+=speech(t,tr);continue;
    }
    h+=fmt(t);
  }
  close();through(Infinity);return h;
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
   return heading(i,n)+'<section class="card sr-reader" data-book="'+i+'"><div class="sr-eyebrow">'+tag[i]+(j?'　/　'+String(j).padStart(2,'0'):'')+'</div>'+
   '<h1>'+escapeHTML(start[1])+'</h1><div class="sr-select"><select aria-label="切換單元" id="sr-unit">'+b.units.map(([p,t],k)=>'<option value="'+p+'" '+(j===k?'selected':'')+'>'+(k?String(k).padStart(2,'0')+'　':'')+esc(t)+'</option>').join('')+'</select></div>'+
   pager(i,n)+'<div class="sr-actions">'+control('mode','精讀','aria-pressed="'+(mode==='read')+'"')+control('image','原頁','aria-pressed="'+(mode==='image')+'"')+control('textsize',mode==='image'?'放大':'Aa','aria-label="放大或復原" aria-pressed="'+(mode==='read'?larger:wide)+'"')+
   (mode==='read'&&i!==3?control('mask',mask?'顯示譯文':'遮譯文','aria-pressed="'+mask+'"'):'')+
   control('mark',state()[key]?'★':'☆','aria-label="收藏本頁" aria-pressed="'+!!state()[key]+'"')+'</div>'+
   '<article id="sr-copy" class="'+(larger?'sr-large ':'')+(mask&&i!==3?'sr-hide':'')+'" data-reading="learn-'+i+'-'+n+'">'+
   (mode==='image'?'<div id="sr-original" class="'+(wide?'sr-wide':'')+'">正在打開原頁…</div><details class="sr-transcript"><summary>展開文字查詞</summary>'+lines(i,n,b.pages[n-1])+'</details>':lines(i,n,b.pages[n-1])||'<p class="small">這頁以圖片為主，請查看原頁。</p>')+
   '</article>'+((i<3||n<=13)&&mode==='read'?'<p class="sr-foot">掃描辨識文字 · 可切換原頁核對圖文</p>':'')+pager(i,n)+
   '<div class="sr-bar">'+alt+'<a href="'+link(i)+'">本書目錄</a>'+review()+'</div></section>';
 }
 function show(){
   const root=$('sr-root');if(!root||!data||!current)return;
   const {i,n}=current;release();
   root.innerHTML=i==null?home():!n?contents(i):reader(i,n);
   if(n){decorate(i,n);showArt(i,n)}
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
   }catch(err){
    if(!root.isConnected)return;
    if(err.name==='OperationError'||err.name==='DataError'||err.message==='locked'){
     root.innerHTML=lockScreen('請重新匯入原有的私人入口。');
    }else root.innerHTML='<section class="card"><p>教材暫時未能載入，請檢查網絡或重新打開私人入口。</p>'+control('retry','再試一次')+'</section>';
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
