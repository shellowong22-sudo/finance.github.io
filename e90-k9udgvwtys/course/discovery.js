// Public text only. The private archive and its unlock state never enter this index.
const DISCOVERY=(()=>{
 const normal=s=>Array.from(s.toLowerCase(),c=>COURSE_LEXICON_SEARCH_CHARS[c]||c).join('');
 const pools=new Map(),pending=new Set(),failed=new Set();
 function row(title,href,body=''){
   const text=String(body).replace(/\s+/g,' ').trim();
   return {title,href,text,lower:normal(text),head:normal(title)};
 }
 function staticPages(){
   const pages=[];
   ATLAS.chapters.forEach((ch,g)=>{
     ch.parts.forEach((part,p)=>{
       const title=p?ATLAS_TEXT[3*g+p][0]:ATLAS_NOTES.lead(g);
       const text=[p?'':ch.title,p?'':ch.intro,part.name,part.lead,...ATLAS_TEXT[3*g+p],...part.items.map(it=>[it.term,it.zh,it.text].join(' '))];
       pages.push(row('Bloomberg · '+(g+1)+'.'+(p+1)+' · '+title,'#lib-book-atlas-ch'+(g+1)+'-'+(p+1),text.join(' ')));
     });
   });
   DOCS.forEach(d=>pages.push(row(d.t,'#lib-doc-'+d.id,d.p)));
   for(let n=2;n<=DAY_COUNT;n+=2){
     const r=findReading(L[n]?'d'+n:String(n));
     if(r)pages.push(row('第 '+n+' 天 · '+r.t,'#read-'+n,r.p));
   }
   return pages;
 }
 async function catalog(name){
   const res=await fetch('course/handouts/'+name+'.json');
   if(!res.ok)throw Error(name);
   return res.json();
 }
 const sources={
   '場景與詞彙':async()=>LEARN.publicBooks().then(({titles,books})=>books.flatMap((b,j)=>[
      row(titles[j],'#lib-learn-'+j),...b.pages.map((lines,i)=>row(titles[j]+' · p. '+(i+1),'#lib-learn-'+j+'-'+(i+1),lines.join(' ')))])),
   '英語講義':async()=>Object.entries((await catalog('catalog')).books).flatMap(([id,b])=>b.pages.map((text,i)=>row(b.title+' · p. '+(i+1),'#lib-study-'+id+'-'+(i+1),text))),
   'Hull':async()=>(await COMPANION.getReading()).map((lines,i)=>row('Hull · p. '+(i+1),'#lib-book-hull-'+(i+1),lines.join(' '))),
   '練習冊':async()=>(await catalog('exercises')).flatMap(c=>c.items.map(item=>row(c.title+' · p. '+item.p,'#lib-workbook-p'+item.p,item.t)))
 };
 function load(){
   for(const [name,fn] of Object.entries(sources)){
     if(pending.has(name)||pools.has(name))continue;
     pending.add(name);failed.delete(name);
     fn().then(rows=>pools.set(name,rows)).catch(()=>failed.add(name)).finally(()=>{
       pending.delete(name);
       const el=$('srchRes');
       if(el&&SRQ&&$('srchIn')?.value===SRQ&&!pending.size)el.innerHTML=searchResults(SRQ);
     });
   }
 }
 function lookup(q){
   if(!pools.has('課文與案例'))pools.set('課文與案例',staticPages());
   const query=normal(q).replace(/\s+/g,' ');
   let count=0,html='';
   for(const [group,rows] of pools){
     const matches=[],seen=new Set();
     for(const r of rows){
       const at=r.lower.indexOf(query),inTitle=r.head.includes(query);
       if((at<0&&!inTitle)||seen.has(r.href))continue;
       seen.add(r.href);
       if(matches.length<12||inTitle){
         const clip=at<0?'':r.text.slice(Math.max(0,at-25),at+query.length+48);
         matches.push({rank:inTitle?0:1,link:'<a href="'+esc(r.href)+'"><b>'+hlText(r.title,q)+'</b>'+(clip?'<span>'+hlText(clip,q)+'</span>':'')+'</a>'});
       }
     }
     if(seen.size){
       count+=seen.size;
       html+='<details class="ds-results"'+(seen.size<=3?' open':'')+'><summary>'+group+' · '+seen.size+'</summary>'+
       matches.sort((a,b)=>a.rank-b.rank).slice(0,12).map(x=>x.link).join('')+(seen.size>12?'<small>只顯示首 12 項，請收窄關鍵詞。</small>':'')+'</details>';
     }
   }
   if(pending.size)html+='<p role="status">正在搜尋公開教材…</p>';
   if(failed.size)html+='<p class="small muted">暫時無法搜尋 '+esc([...failed].join('、'))+'，連線後再試。</p>';
   return {count,html,pending:pending.size};
 }
 return {load,lookup};
})();
