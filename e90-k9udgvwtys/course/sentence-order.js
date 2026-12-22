'use strict';
// Each entry maps a fingerprint of a sentence to its grammatical roles, in
// surface order. Offsets below always refer to the unchanged, displayed text.
const SENTENCE_ORDER=(()=>{
 const lang=()=>document.documentElement.lang==='en';
 const labels={
   s:['主語','Subject','誰，或甚麼事物','Who or what the clause is about'],
   v:['動詞','Verb','做甚麼，或發生甚麼','What happens or what someone does'],
   o:['賓語','Object','動作涉及誰或甚麼','Who or what the action involves'],
   c:['表語／補語','Complement','說明身份、性質或結果','An identity, quality or result'],
   a:['狀語','Adverbial','時間、地點、程度或方式','When, where, how or how much'],
   l:['連接詞','Linker','兩個意思如何連起來','How the ideas fit together'],
   u:['助動詞','Auxiliary'],b:['被動助動詞','Passive auxiliary'],k:['系動詞','Linking verb'],
   f:['省略／短語','Short expression'],i:['間接賓語','Indirect object'],
   e:['引導詞','Introducer'],'-':['其他','Other']
 };
 const tone=k=>({u:'v',b:'v',k:'v',e:'l',i:'o'})[k]||k;
 const label=(k,en)=>labels[k][en?1:0];
 const root=document.documentElement;
 const bank={},pending=new Map();
 let verbs=new Set(),epoch=0,frame=0,queue=[],index=0;
 const mode=()=>S.set.plainReading?'plain':S.set.syntax===false?'words':'roles';
 const aux=/^(?:will|would|could|can|shall|should|may|might|must|do|does|did|have|has|had|is|am|are|be|been|being|was|were|re|m|ll|ve|d|s)$/;
 const be=/^(?:is|am|are|be|been|being|was|were|re|m|s)$/;
 const pron=/^(?:i|we|you|he|she|it|they|this|that|these|those|someone|everyone|who)$/;
 const link=/^(?:if|unless|because|when|though|although|whereas|while|but|and|or|so|until|since|whether|however)$/;
 const prep=/^(?:to|of|for|with|on|in|at|as|like|from|by|during|until|about|under|over|between|after|before|into|through|without|against|around|within|since|across|behind|near)$/;
 const adv=/^(?:very|really|yesterday|tomorrow|soon|often|first|already|still|just|never|usually|always|now|also|here|there|sometimes|again|then|today|yet|.*ly)$/;
 const active=w=>verbs.has(w)||/^(?:live|live[sd]|love|like|take|think|check|want|help|make|work|go|need|buy|sell|say|know|get|use|review|read|see|eat|find|confirm|call|send|approve|pay|owe|paid|sold|fell|rose|went|said|met|gave|got|saw|sent|made|took|told|swam|spoke|left|went|ask|expect|report|start|close|open)s?$/.test(w);
 const participle=w=>/^(?:.+(?:ing|ed)|paid|done|sent|sold|seen|met|known|held|read|made|given|said|told|found|taken|grown|bought|built|lost|left|shown|written|set|gone)$/.test(w);
 function fingerprint(words){
  let a=2166136261,b=5381;
  const text=words.join(' ');
  for(let i=0;i<text.length;i++){
   a=Math.imul(a^text.charCodeAt(i),16777619);
   b=Math.imul(b,33)^text.charCodeAt(i);
  }
  return ((a>>>0)*1048576+(b&1048575)).toString(36);
 }
 // Unseen material (for example, an edited answer) stays on this device.
 // Do not invent a subject for an imperative, or an object after a copula.
 function infer(w,t,depth=0){
  const n=w.length,r=Array(n).fill('-');
  if(n<2||n>150||depth>10)return r;
  if(!depth&&/^(if|when|while|because|although|unless|though)$/.test(w[0])&&t.includes(',')){
   const i=t.indexOf(','),at=(t.slice(0,i).match(/[a-z]+|\d+/gi)||[]).length;
   const left=infer(w.slice(1,at),t.slice(0,i),1),right=infer(w.slice(at),t.slice(i+1).trim(),1);
   if([left,right].every(c=>c.some(k=>tone(k)==='v')))return ['l',...left,...right];
  }
  if(!depth&&/[’']t\b/i.test(t)){
   const expand={don:'do',doesn:'does',didn:'did',isn:'is',aren:'are',wasn:'was',weren:'were',won:'will',can:'can',couldn:'could',wouldn:'would',shouldn:'should',hasn:'has',haven:'have',hadn:'had'};
   w=w.map((x,i)=>w[i+1]==='t'&&Object.hasOwn(expand,x)?expand[x]:x);
  }
  for(let i=0;i<n-2;i++){
   if((link.test(w[i])||w[i]==='that')&&(pron.test(w[i+1])||i===0||['the','a','an','my','our','your'].includes(w[i+1]))){
    const left=infer(w.slice(0,i),t,depth+1),right=infer(w.slice(i+1),t,depth+1);
    if(right.some(k=>tone(k)==='v'))return [...left,'l',...right];
   }
  }
  let start=0;
  while(start<n&&/^(?:hello|yes|no|oh|hi|please|thanks|well|ok|sure|sorry|hey|dear|welcome)$/.test(w[start]))start++;
  if(start===n)return r;
  const lead=w[start];
  if(/^(?:how|where|when|why|what|which|whom)$/.test(lead)){
    r[start++]=/^(what|which|whom)$/.test(lead)?'o':'a';
    while(start<n-1&&!aux.test(w[start])&&!pron.test(w[start])){r[start]=r[start-1];start++}
  }
  if(w[start]==='there'&&be.test(w[start+1]))r[start++]='e';
  if(prep.test(w[start])||adv.test(w[start])){
   const at=w.findIndex((x,i)=>i>start&&pron.test(x));
   if(at>start)r.fill('a',start,at),start=at;
  }
  let vi=-1,first=w[start];
  if(!first)return r;
  if(aux.test(first)||(!pron.test(first)&&active(first)&&!aux.test(w[start+1])&&!prep.test(first)&&/^(?:please |[A-Z])/.test(t)))vi=start;
  for(let i=start+1;vi<0&&i<n;i++){
   if(aux.test(w[i])||(!adv.test(w[i])&&!prep.test(w[i])&&(active(w[i])||/(?:ed|izes|ises)$/.test(w[i])))||pron.test(first)&&i===start+1&&!adv.test(w[i])&&!prep.test(w[i])&&/^[a-z]{2,}$/.test(w[i])&&t.match(/[.!?]/))vi=i;
  }
  if(vi<0)return r;
  if(vi>start){
   r.fill('s',start,vi);
   for(let i=vi-1;i>start&&adv.test(w[i]);i--)r[i]='a';
  }
  let v=vi,j=vi+1;
  if(vi===start&&aux.test(first)&&j<n&&r[start-1]!=='e'){
   if(pron.test(w[j]))r[j++]='s';
   else if(t.includes('?')){
    r[j++]='s';
    while(j<n&&!active(w[j])&&!adv.test(w[j])&&!aux.test(w[j])&&!prep.test(w[j])&&!participle(w[j]))r[j++]='s';
   }
  }
  while(j<n&&aux.test(w[v])){
   while(j<n&&/^(?:not|t|never|already|just|also|always|really|still|often)$/.test(w[j]))r[j++]=/^(not|t)$/.test(w[j-1])?'u':'a';
   if(j>=n)break;
   if(!(be.test(w[v])?participle(w[j])||w[j]==='being':/^(have|had|has|ve)$/.test(w[v])?participle(w[j])||w[j]==='been':(!prep.test(w[j])||w[j]==='like')&&/^[a-z]/.test(w[j])&&!/^(the|a|an|my|our|that|this|your|his|her)$/.test(w[j])))break;
   r[v]=be.test(w[v])&&!w[j].endsWith('ing')?'b':'u';v=j++;
  }
  const cop=be.test(w[v])||/^(seem|look|become|feel|taste|remain)s?$/.test(w[v]);
  r[v]=cop?'k':'v';
  if(lead==='what'&&cop)r[0]='c';
  let part=r.includes('e')?'s':cop?'c':'o';
  for(;j<n;j++){
   if(link.test(w[j])){r[j]='l';continue}
   if(w[j]==='to'&&active(w[j+1])){r[j]='v';r[++j]='v';part='o';continue}
   if(prep.test(w[j])&&w[j]!=='of'||adv.test(w[j])&&!cop||/^(every|last|next|this)$/.test(w[j])&&/^(morning|day|night|evening|afternoon|week|month|year)$/.test(w[j+1]))part='a';
   r[j]=part;
  }
  return r;
 }
 function analyse(text){
  const result=[];
  // Never shift offsets by normalising the original sentence or reordering words.
  for(const m of text.matchAll(/[^\u3400-\u9fff\n。；，！？：「」（）→\t]+/g)){
   let from=0;
   const run=m[0],ends=[];
   for(const b of run.matchAll(/[.!?]["'”]?\s+(?=[A-Z“"‘'\d(])/g)){
    if(!/\b(?:Mr|Ms|Mrs|Dr|Prof|Co|Ltd|St|No|vs|e\.g|i\.e|U\.S|a\.m|p\.m)\.$/i.test(run.slice(Math.max(0,b.index-7),b.index+1)))ends.push(b.index+b[0].length);
   }
   ends.push(run.length);
   for(const end of ends){
    const line=run.slice(from,end),base=m.index+from;from=end;
    const lead=/^\s*(?:Figure\s+\d+(?:\.\d+)*\s*(?:·\s*)?|Quick check\s*·\s*|\d+[.)]\s+|[A-Z][a-z]{0,9}:\s+|[A-D]\.\s+)?/.exec(line)[0].length;
    const t=line.slice(lead).trimEnd();
    // Skip formula keys, slash-separated alternatives and unfinished prompts.
    if(!t||/^(?:assignment|page|lesson|chapter|unit|exercise|item|case)\s+\d+\b/i.test(t)||/\.{3}|…/.test(t)&&/[\u3400-\u9fff]/.test(text)||/^\w+(?:\s*\/\s*\w+)+/.test(t)||/^[A-Za-z]{1,5}\s*=/.test(t))continue;
    const short=/^(?:[A-Z](?:-[A-Z])+|yes|no|why|sure|exactly|thanks|welcome|good|ok|impressive|interesting|hello|hi|sorry|great|please|perfect|fine|right|absolutely)[.!?]$/i.test(t);
    if(t.length>2200||/_{2,}|https?:\/\//.test(t)||!short&&(!/[a-z]/.test(t)||!/[a-zA-Z][,?!.'’]?\s+[A-Za-z0-9]/.test(t)))continue;
    const items=Array.from(t.matchAll(/[a-z]+|\d+/gi)),w=items.map(x=>x[0].toLowerCase());
    if(!short&&w.length<2)continue;
    const id=fingerprint(w);
    let codes=short?'f'.repeat(w.length):bank.lessons?.[id]||bank.bloom?.[id]||bank.study?.[id]||bank.main?.[id];
    const exact=codes?.length===w.length;
    if(!/[.!?]/.test(t)&&(
      /^[\w-]+[’']s\s+(?:manager|office|desk|account|name|job|team|boss|report|address|client|number|book|email)$/i.test(t)||
      /[\u3400-\u9fff]/.test(text)&&!exact||
      /^(?:[-+]|ing\b|ed\b)/i.test(t)))continue;
    if(!exact){
     if(!/[.!?]/.test(t)&&items.every(x=>/^[A-Z0-9]/.test(x[0])))continue;
     codes=infer(w,t);
     if(codes.every(k=>k==='-')&&/^(?:hello|hi|thanks|sorry|how about|what about)\b.*[.!?]$/i.test(t))codes.fill('f');
    }
    codes=Array.from(codes);
    // Questions beginning with a wh-adverb move the auxiliary, not the subject.
    if(/^(how|where|why|when)$/.test(w[0])&&codes[0]==='l'&&t.includes('?')&&!t.includes(','))codes[0]='a';
    if(w[0]==='i'&&w.length>=2&&tone(codes[1])==='v')codes[0]='s';
    for(let i=1;i+1<w.length;i++){
     if(codes[i]==='o'&&codes[i+1]==='o'&&/^(me|you|him|her|us|them)$/.test(w[i])&&/^(?:send|give|lend|show|teach|tell|offer|bring|pay|write|pass|buy|mail|email|hand|owe)s?$|^(sent|gave|lent|showed|taught|told|offered|brought|paid|wrote|passed|bought|mailed|emailed|handed|owed)$/.test(w[i-1])&&/^(the|a|an|this|that|your|my|their|our|another|some)$/.test(w[i+1]))codes[i]='i';
    }
    if(!codes.includes('f')&&!codes.some(k=>tone(k)==='v'))continue;
    const groups=[];
    items.forEach((x,i)=>{
     const k=codes[i],last=groups.at(-1);
     const st=x.index-Number(i>0&&/['’]/.test(t[x.index-1])&&/^(re|ll|ve|m|s|t|d)$/.test(w[i])),e=x.index+x[0].length;
     if(last&&last.k===k&&/^[\s'’\-–]*$/.test(t.slice(last.end,st)))last.end=e;
     else groups.push({k,start:st,end:e});
    });
    result.push({text:t,start:base+lead,exact,groups});
   }
  }
  return result;
 }
 const roleFiles={
  main:'course/role-main.json?v=c905912624',
  study:'course/role-study.json?v=c904712616',
  lessons:'course/learn-open/roles.json'
 };
 function load(name){
  if(bank[name]||pending.has(name))return;
  const key=epoch,secure=name==='bloom';
  const req=secure?FOLIO.bloomRoles().then(bytes=>new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).json()):
    fetch(roleFiles[name]).then(r=>{if(!r.ok)throw Error('load');return r.json()});
  pending.set(name,req);
  req.then(value=>{
   if(secure&&(key!==epoch||!FOLIO.has()))return;
   if(name==='main'){verbs=new Set(value[1]);bank.main=value[0]}else bank[name]=value;
   if($('so-panel')?.open)showExample();
   else schedule();
  }).catch(()=>{}).finally(()=>{if(pending.get(name)===req)pending.delete(name)});
 }
 function clear(){
  epoch++;queue=[];if($('so-panel')?.open)$('so-panel').close();
  delete bank.bloom;pending.delete('bloom');
 }

 // WebKit can expose the registry and accept ranges while leaving the
 // actual glyphs unpainted. Use the same inline colours as the diagram on
 // Apple browsers, including installed iPhone/iPad apps and in-app views.
 const apple=/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.vendor==='Apple Computer, Inc.'||
   /AppleWebKit/.test(navigator.userAgent)&&!/Chrome|Chromium|Edg\//.test(navigator.userAgent);
 const useHighlight=!apple&&!!(window.Highlight&&window.CSS?.highlights&&CSS.supports('selector(::highlight(order-s))'));
 const mainRoles='svocal',palette=mainRoles+'f';
 const owners='.word-example-copy>span[lang=en],.hs-en,.bp,.txt .en,.passage,.ex,.sn-ms,.lpw-ex,.lg-chip,.q,.en,.usage-example,.gl-sentence,p,li,blockquote,figcaption,td,th,dd,summary,button.opt,.opts button,.hs-prose,.hs-step,.hs-bullet,.xr-opt>div,div,span[lang=en],b[lang=en],strong[lang=en],em[lang=en],.sn-q,.sn-ctx,.sn-big';
 const skip='input,textarea,select,option,script,style,code,pre,svg,canvas,nav,[hidden],[aria-hidden=true],[contenteditable],.hero,.dayhero,.rcrow,.blank,.ipa,.pill,.tag,.who,.acts,.sn-mt,.sr-head,.sr-pair,.sr-node,.sr-nav,.sr-actions,.ml-clue,.rf-tools,.hs-ipa,.hs-sound,.hs-num,.hs-label,.xr-layer,.xr-viewer,.xr-toolbar,.hs-tools,.so-protect,.so-map,.so-key,.sn-gt,.sn-arr,.sn-rl,.lpw-top,.sr-eyebrow,.sr-reader h3,.sr-ribbon,.sr-kicker,.mk-eyebrow,.so-inline,.sr-seq,.gs-head,.lex-sources,.hs-heading,.ml-tools,.bkn,.bn,.so-lookup,.sr-transcript:not([open]),[data-so-quiz],.seg.choice,.ml-opts,.sr-equation,.fo-running,.at-actions,.ml-grade,.bkhead,.bkcover,.bkpart>summary,.bkrow,.fw-case summary,.ml-step>details>summary,.at-cover,.at-head,.fw-case th,.fw-item label,.fw-item output,.fw-case>small,.usage-hero,.usage-row,.usage-tile,.usage-feedback>strong,.usage-nav,.tile,.desk-link,.xr-entry,.at-actions a,a.btn,h1,h2,h3,.sec-h,button:not(.xr-word,.hs-word,.opt,.lg-chip,.opts button),.wrow>.txt>.en,.lg-modes,.nbrand,.daynav';
 function units(scope){
  const blocks=new Map(),walker=document.createTreeWalker(scope,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{
   acceptNode(n){
    if(n.nodeType===3)return NodeFilter.FILTER_ACCEPT;
    if(n.matches(skip)||n.matches('.gxq .q')&&n.querySelector('.blank')||n.parentElement?.matches('details:not([open])')&&n.tagName!=='SUMMARY')return NodeFilter.FILTER_REJECT;
    return NodeFilter.FILTER_SKIP;
   }
  });
  let node;
  while((node=walker.nextNode())){
    const p=node.parentElement;
    if(!p||p.closest('details:not([open])')&&!p.closest('summary')||p.matches('details:not([open])'))continue;
    const container=p.closest(owners);
    if(!container||container===scope||container.matches('.card, .sheet, .sr-books,.at,.bk,.sr-reader'))continue;
    const host=container.closest('.word-example-copy>span[lang=en],.hs-en,.sn-q,.lpw-ex,.sr-speech p,.rf-prose,p.bp,.bbox p,.bwork li,.txt .en,.sn-ms,.xr-prompt>span,.xr-opt>div,.hs-prose,.hs-step,.hs-bullet,.hs-example [lang=en]:not(button),.passage,.usage-example span[lang=en],.xr-feedback p,.lg-chip,.ex,.sn-ctx,.sn-ck>span[lang=en]')||container;
    if(host.matches('button.xr-word,button.hs-word'))continue;
    let b=blocks.get(host);
    if(!b){b={host,text:'',parts:[]};blocks.set(host,b)}
    b.parts.push([node,b.text.length]);b.text+=node.data;
  }
  return blocks.values();
 }
 function locate(b,start,end){
  let range;
  for(const [node,pos] of b.parts){
   const limit=pos+node.length;
   if(limit<=start)continue;
   if(!range){
    range=new Range();range.setStart(node,start-pos);
   }
   if(limit>=end){range.setEnd(node,end-pos);return range}
  }
 }
 function clearOld(){
  if(useHighlight){
   for(const key of palette)CSS.highlights.delete('order-'+key);
  }else{
   for(const el of document.querySelectorAll('.so-ink')){
    const p=el.parentElement;el.replaceWith(...el.childNodes);p.normalize();
   }
  }
 }
 function paint(){
  frame=0;
  observer.disconnect();
  try{
   clearOld();queue=[];
   const sheet=$('sheetRoot'),popup=$('lpwPop');
   if(mode()==='roles'||$('so-panel')?.open||sheet?.querySelector('.so-map')){
    load('main');
    if(document.querySelector('.hs-text,.xr-prompt,.xr-feedback')||view==='practice'&&PR.src==='study')load('study');
    if(document.querySelector('#sr-copy')||view==='practice')load('lessons');
    if(typeof FOLIO!=='undefined'&&FOLIO.has()){
     if(document.querySelector('.fo-leaf,.fo-page,.fo-p,.an-guided')||view==='practice')load('bloom');
    }
    const byRole=Object.fromEntries([...palette].map(k=>[k,[]])),splits=new Map();
    for(const scope of [$('app'),sheet,popup,$('snPop')]){
     if(!scope||scope.hidden)continue;
     for(const b of units(scope)){
      if(!/[a-z]/.test(b.text)||b.host.closest('.rcrow,.wrow>.txt>.en,.blank'))continue;
      for(const s of analyse(b.text)){
       const inline=!useHighlight&&mode()==='roles';
       // A live Range collapses when its original text node is replaced.
       // Keep an anchor on the first painted span for the sentence picker.
       const item=scope===$('app')?{...s,anchor:inline?b.host:locate(b,s.start,s.start+s.text.length)}:null;
       if(item?.anchor)queue.push(item);
       if(mode()!=='roles')continue;
       for(const g of s.groups){
        const key=tone(g.k);
        if(!byRole[key])continue;
        const start=s.start+g.start,end=s.start+g.end;
        if(useHighlight){
         const r=locate(b,start,end);if(r)byRole[key].push(r);
        }else for(const [node,p] of b.parts){
         if(end<=p||p+node.length<=start)continue;
         if(!splits.has(node))splits.set(node,[]);
         splits.get(node).push([Math.max(0,start-p),Math.min(end-p,node.length),key,item]);
        }
       }
      }
     }
    }
    if(useHighlight){
     for(const k of palette){
      const h=new Highlight();
      for(const r of byRole[k])h.add(r);
      CSS.highlights.set('order-'+k,h);
     }
    }else for(const [node,parts] of splits){
     const frag=document.createDocumentFragment();let pos=0;
     for(const [a,b,k,item] of parts){
      if(a>pos)frag.append(node.data.slice(pos,a));
      const span=document.createElement('span');span.className='so-ink';span.dataset.so=k;
      span.textContent=node.data.slice(a,b);frag.append(span);pos=b;
      if(item&&!item.painted){item.anchor=span;item.painted=true}
     }
     if(pos<node.length)frag.append(node.data.slice(pos));
     node.replaceWith(frag);
    }
   }
  }finally{
   observer.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['open','hidden']});
  }
 }
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(paint)};
 const observer=new MutationObserver(records=>{
   if(!$('so-panel')?.open&&records.some(x=>x.target.parentElement&&!x.target.parentElement.closest('#so-panel,header.top,.nav,svg')&&
    (x.target.nodeType===3?x.target.parentElement:x.target).closest('#app,#sheetRoot,#lpwPop,#snPop')))schedule();
 });
 function reason(s,en){
  const ks=s.groups.map(g=>g.k).join(''),words=s.text.toLowerCase();
  if(ks.includes('f')&&!/[vukb]/.test(ks))return en?'This short expression leaves part of the idea unstated. Use the context to supply the missing information.':'這裡只說出重點，沒有完整的主謂結構。按情境理解，不用逐字補出主語或動詞。';
  if(/^who should i make the cheque payable to\?$/i.test(words))return en?'Start with “I should make the cheque payable to someone.” In the question, “who” moves to the front and “to” stays at the end. “Payable” describes the cheque.':'先還原為 I should make the cheque payable to someone. 問收款人時，who 移到句首，to 留在句末。主語仍是 I，payable 說明支票應付給誰。';
  if(/^cvoa?f$/.test(ks))return en?'The speaker leaves out “It is” in this greeting. The name at the end tells you who is being greeted.':'這種問候語省略了開頭的 It is。句末的名字是稱呼，表示正在跟誰打招呼。';
  if(ks.startsWith('f')&&ks.includes('s'))return en?'Set aside the opening address or greeting. Find the subject and verb in the clause that follows.':'先把開頭的稱呼或招呼放在一旁，再找後面分句的主語和動詞。';
  if(/^when\b/.test(words)&&ks.startsWith('l')&&words.includes(','))return en?'The opening clause sets the time. After the comma, find the action that happens then.':'when 帶出發生時間。讀到逗號，重新找主要動作和做這件事的人。';
  if(/^(if|unless|even if)\b/.test(words)&&words.includes(','))return en?'Read the condition first. After the comma, look for a new subject or an instruction with an implied “you”.':'先看條件，逗號後再找主句。若主句是指示，主語 you 通常會省略。';
  if(/\bbecause of\b/.test(words))return en?'“Because of” introduces a noun phrase giving the reason. “Because” on its own normally introduces a clause.':'because of 後面接名詞組，交代原因。若用 because，後面通常要有主語和動詞。';
  if(/\b(?:know|check|ask|asked|confirm|wonder|see)\s+(?:if|whether)\b/.test(words))return en?'Here “if” or “whether” introduces an indirect yes-or-no question. Keep the subject before the verb inside it.':'這裏問的是「是否」。if 或 whether 後面接間接問句，裏面按主語、動詞的順序說。';
  if(/\b(?:a|short|little|long) while\b/.test(words))return en?'In “a while”, “while” is a noun meaning a period of time.':'a while 表示一段時間。這裏的 while 是名詞。';
  if(words.includes(' while ')&&ks.includes('l'))return en?'Check whether “while” connects two simultaneous events or contrasts two facts. Look for a verb on each side.':'while 可以連接同時發生的事，也可對比兩個情況。找出兩邊的動作，再看意思是否有對比。';
  if(ks.includes('i'))return en?'The indirect object tells you who receives something. The direct object tells you what they receive.':'動詞後先說接收的人（間接賓語），再說所給的東西（直接賓語）。';
  if(ks.includes('b'))return en?'The subject receives the action. Read the auxiliary and past participle together.':'主語是動作的承受者。把被動助動詞和過去分詞連起來讀。';
  if(/voa*c/.test(ks))return en?'Read the object and its complement together. The complement describes the object or the result of the action.':'把賓語和補語放在一起讀。補語說明賓語的性質，或動作造成的結果。';
  if(/u[^v]*s/.test(ks)&&s.text.includes('?'))return en?'The auxiliary comes before the subject in this question. Look past the subject for the main verb.':'疑問句把助動詞放在主語前。先找出句中的主語，再往後找主要動詞。';
  if(/\bbecause\b/.test(words))return en?'The clause following “because” gives the reason. Find its own subject and verb.':'because 後面交代原因。從這裡重新找一次主語和動詞。';
  if(/\b(?:if|unless)\b/.test(words))return en?'Separate the condition from its result. Each clause can have its own subject and verb.':'先分清條件和結果，再分別找出兩個分句的主語和動詞。';
  if(ks.includes('e'))return en?'“There” introduces what exists. Look after the verb for the subject.':'there 用來引出事物，真正的主語在動詞後面。';
  if(ks.includes('k')&&ks.includes('c'))return en?'The linking verb connects the subject to a description or identity.':'系動詞把主語和表語連起來。表語說明主語是誰、是甚麼或處於甚麼狀態。';
  if(/^[^s]*v/.test(ks)&&!ks.includes('s')&&!s.text.includes('?'))return en?'If this is an instruction, the implied subject is “you”.':'如果這是一句指示，開頭通常省略主語 you，直接說動作。';
  if(ks.startsWith('a')&&ks.includes('s'))return en?'Read the setting first, then find the subject and its verb.':'開頭先交代背景，接着找主語和動詞。';
  if(ks.includes('l'))return en?'At each linker, check what it joins. A second clause may have a new subject.':'讀到連接詞時，看看它連起兩個詞組還是兩個分句。分句可以有新的主語。';
  return en?'Read left to right. Find the verb and ask who or what is involved.':'順着原句往下讀。先找動詞，再看誰做這個動作、涉及甚麼。';
 }
 function map(s,en){
  const rows=s.groups.map(g=>'<span data-so="'+tone(g.k)+'"><small>'+label(g.k,en)+'</small><b lang="en">'+esc(s.text.slice(g.start,g.end))+'</b></span>').join('');
  return '<div class="so-map"><div class="so-parts">'+rows+'</div><p>'+reason(s,en)+'</p></div>';
 }
 function diagram(text,en){
  const items=analyse(text);
  return items.length?items.map(s=>map(s,en)).join(''):'<p class="muted">'+(en?'Read this expression as a unit.':'這段表達可以整組記。')+'</p>';
 }
 function key(en,full=false){
  return '<div class="so-key">'+[...mainRoles].map(k=>'<span data-so="'+k+'"><b>'+label(k,en)+'</b>'+(full?'<small>'+labels[k][en?3:2]+'</small>':'')+'</span>').join('')+'</div>';
 }
 function head(en){return en?'Word order':'英文語序'}
 function sync(){
  const en=lang(),m=mode(),btn=$('so-btn');
  root.dataset.order=m;
  btn.title=head(en);btn.setAttribute('aria-label',head(en));
  btn.querySelector('span').textContent=en?'Order':'語序';
  for(const el of document.querySelectorAll('.so-inline')){
   el.hidden=m!=='roles';if(el.nextElementSibling?.matches('.rf-tools'))el.nextElementSibling.hidden=m==='roles';
  }
  schedule();
 }
 function bar(en){
  return '<div class="so-inline" '+(mode()==='roles'?'':'hidden')+'><button type="button" data-order-open>'+key(en)+'<span aria-hidden="true">›</span></button></div>';
 }
 function showExample(){
   const panel=$('so-panel'),en=lang(),item=queue[index],out=$('so-example');
   if(!out||!panel.open)return;
   const text=item?.text||'I review the report before lunch.';
   const active=queue.length>1;
   out.innerHTML='<div class="so-label"><b>'+(item?head(en):(en?'Example':'例句'))+'</b>'+
    (active?'<div><button data-pos="-1" aria-label="'+(en?'Previous sentence':'上一句')+'" '+(!index?'disabled':'')+'>‹</button><span>'+(index+1)+' / '+queue.length+'</span><button data-pos="1" aria-label="'+(en?'Next sentence':'下一句')+'" '+(index===queue.length-1?'disabled':'')+'>›</button></div>':'')+'</div>'+
     '<div class="so-original"><p lang="en">'+esc(text)+'</p>'+sayBtn(text)+'</div>'+diagram(text,en);
 }
 function open(text){
  const panel=$('so-panel'),en=lang();
  if(!panel.open)panel.showModal();
  if(frame){cancelAnimationFrame(frame);frame=0}
  paint();
  const target=text?.trim();
  index=target?queue.findIndex(s=>s.text===target||target.startsWith(s.text)):-1;
  if(index<0&&target){
   const items=analyse(target);
   if(items.length){queue=items;index=0}
  }
  if(index<0)index=Math.max(0,queue.findIndex(s=>{
   const box=s.anchor.getBoundingClientRect();
   return box.height>0&&box.bottom>76&&box.top<innerHeight-60;
  }));
  panel.lang=en?'en':'zh-HK';
  panel.innerHTML='<div class="so-label"><h2 id="so-title">'+(en?'Sentence colours':'句子標色')+'</h2><button data-order-close aria-label="'+(en?'Close':'關閉')+'">×</button></div>'+
   '<div class="so-options">'+['roles','words','plain'].map((id,i)=>'<button type="button" data-mode="'+id+'" aria-pressed="'+(mode()===id)+'">'+(en?['Word order','Vocabulary','Plain text']:['英文語序','重點詞彙','純文字'])[i]+'</button>').join('')+'</div>'+
   '<div id="so-example"></div>'+key(en,true)+
   '<small class="so-foot">'+(en?'Automatic phrase analysis. Check complex clauses against the full sentence.':'按原句語序自動分組。複雜從句請結合上下文判斷。')+'</small>';
  showExample();
  panel.scrollTop=0;panel.querySelector('[data-order-close]').focus({preventScroll:true});
 }
 function install(){
  const panel=$('so-panel');
  panel.addEventListener('close',()=>{panel.replaceChildren();schedule()});
  panel.addEventListener('click',e=>{
   const b=e.target.closest('button');
   if(!b){if(e.target===panel&&e.clientX<panel.getBoundingClientRect().left)panel.close();return}
   if(b.hasAttribute('data-order-close'))panel.close();
   if(b.dataset.pos){index=Math.min(queue.length-1,Math.max(0,index+Number(b.dataset.pos)));showExample()}
   if(b.dataset.mode){
     S.set.plainReading=b.dataset.mode==='plain';
     S.set.syntax=b.dataset.mode!=='words';
     READING_FOCUS.sync();sync();save();panel.close();
   }
  });
  document.addEventListener('click',e=>{
   const b=e.target.closest?.('[data-order-open]');
   if(!b)return;
   const pop=b.closest('#lpwPop'),t=pop&&LPW.cur?.ex;
   if(pop)lpwClose();
   open(t);
  });
  window.addEventListener('hashchange',()=>{if(panel.open)panel.close()});
  sync();
 }
 function lookup(text,en){
  if(!text||mode()!=='roles'||!analyse(text).length)return '';
  return '<button type="button" class="so-lookup" data-order-open>'+head(en)+' ›</button>';
 }
 return {install,clear,bar,sync,lookup,diagram,analyse};
})();
