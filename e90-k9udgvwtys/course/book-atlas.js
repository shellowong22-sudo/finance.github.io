const ATLAS = (() => {
 const cases = new Map(ATLAS_DATA.split('\n').map(row=>{
   const [key,group,label,path,text]=row.split('|'), [term,zh]=label.split(/ (?=[^ ]+$)/);
   return [+key,{id:+key,g:+group,term,zh,path:path.split('>'),text}];
 }));
 const chapters=ATLAS_READING.map(([title,intro,...sections],g)=>{
   const parts=sections.map(([name,lead,...ids],p)=>({name,lead,items:ids.map(id=>Object.assign(cases.get(id),{p}))}));
   return {title,intro,parts,items:parts.flatMap(s=>s.items),lab:ATLAS_LABS[g],g};
 });
 const base='lib-book-atlas',href=(suffix='')=>'#'+base+suffix;
 const chapter=(g,p=0)=>href('-ch'+(g+1)+'-'+(p+1)),link=id=>href('-case'+id);
 const state=()=>S.bkc.atlas||(S.bkc.atlas={});
 const saved=c=>state()['s'+c.id],passed=c=>state()['q'+c.id]===1;
 const all=chapters.flatMap(x=>x.items);
 const chapterLinks={20:79,175:79,154:80,56:81,220:82,208:83,18:84,28:85,39:85,54:86,74:87,289:88,274:89};
 const say=text=>'<button class="ic bsay" aria-label="Read aloud" data-say="'+vx(text)+'">'+BK_SPK+'</button>';
 const para=text=>'<p class="bp">'+esc(text)+' '+say(text)+'</p>';
 const btn=(a,label,id='',attr='')=>'<button type="button" class="btn" data-act="atlas-'+a+'" data-id="'+id+'" '+attr+'>'+label+'</button>';
 const goTo=(url,label,primary=false)=>'<a class="btn'+(primary?' pri':'')+'" href="'+url+'">'+esc(label)+'</a>';
 const num=n=>String(n).padStart(2,'0');
 const nav=(label='')=>crumb([['Bloomberg in Practice',label?base:null],...(label?[[label]]:[])]);
 const partLink=(c,label)=>goTo(chapter(c.g,c.p),label);
 const home=()=>'<a class="tile" href="'+href()+'"><div class="desk-count"><b>'+chapters.length+'</b> chapters</div><h3>Bloomberg in Practice</h3><p>Rebuild a currency fixing, challenge a bond price and trace portfolio returns to their sources.</p></a>';
 const tags={
   AIM:[1,2,3,4,5,6,7,8,9,10,11,12,13],BVAL:[26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45],
   MAC3:[76,77,128,146,159,161,239,252,276,284,308],MARS:[71,79,80,81,82],FIGI:[55,56,57,200,259],
   MiFID:[84,85,86,87,88,89,90,91,92,93,94,96,97,98,99,117,201,202,204,224],
   HQLA:[62,63],BI:[19,20,21,22],ESG:[51,142,168,169,203,205,212,251,253,255,257,259,261,263,267,269,271,286],
   'DL+':[230,267,268,269,270,271,275],XVA:[80,81,118,119],RBLD:[217,218,278]
 };
 const lookup=item=>[ATLAS_NOTES.text(item.id),SEMINAR.lookup(3*item.g+item.p),ATLAS_NOTES.lead(item.g),ATLAS_TEXT[3*item.g+item.p][0],Object.keys(tags).filter(k=>tags[k].includes(item.id)).join(' '),item.term,item.text,item.path.join(' '),item.zh,chapters[item.g].lab[0]].join(' ').toLowerCase();
 function list(items){
   return items.map(c=>'<a class="at-row" href="'+link(c.id)+'"><span><b>'+esc(c.term)+'</b><small>'+esc(chapters[c.g].lab[0])+' · '+esc(c.path[0])+'</small></span><span>'+(saved(c)?'★ ':'')+(passed(c)?'✓ ':'')+'›</span></a>').join('')||'<p class="small">No topics here yet. Try another term or save a topic while reading.</p>';
 }
 function index(mode){
   const st=state(),marks=all.filter(saved),retry=all.filter(c=>st['q'+c.id]===0);
   const [g,p]=st.last||[0,0],recent=chapters[g]?.parts[p],active=mode==='saved'?marks:mode==='retry'?retry:null;
   return nav()+'<header class="at-cover"><small>MARKETS &amp; DATA &nbsp; / &nbsp; FIELD GUIDE</small><h1>Bloomberg in Practice</h1><p>Trace a market quote to its inputs, test a valuation and explain what changed in a portfolio.</p><div class="at-actions">'+goTo(chapter(recent?g:0,recent?p:0),st.last&&recent?'Continue · '+recent.name:'Start reading  →',true)+'</div></header>'+
    (typeof FOLIO==='undefined'?'':FOLIO.entry())+
    '<section class="card at-directory"><div class="at-actions">'+[['','Chapters'],['saved','Saved · '+marks.length],['retry','Retry · '+retry.length]].map(([key,name])=>goTo(href(key?'-'+key:''),name,mode===key)).join('')+'</div>'+
    '<input id="at-search" type="search" aria-label="Search topics" placeholder="Find a term, a workflow or a case…" autocomplete="off">'+
    '<div id="at-results" aria-live="polite"></div><div id="at-default">'+
    (active?(active.length?'<div class="at-actions">'+goTo(href('-quiz-'+mode),'Test these examples →',true)+'</div>':'')+list(active):
    '<div class="at-status">'+all.filter(passed).length+' / '+all.length+' topics recalled · '+chapters.reduce((n,c)=>n+[0,1].filter(v=>st["l"+c.g+"-"+v]).length,0)+' / 32 chart questions</div>'+
    chapters.map(c=>'<a class="at-row" href="'+chapter(c.g)+'"><em>'+num(c.g+1)+'</em><span><b>'+esc(c.lab[0])+'</b><small>'+esc(ATLAS_NOTES.lead(c.g))+'</small></span><span>'+c.items.filter(passed).length+'/'+c.items.length+' ›</span></a>').join(''))+
    '</div></section><p class="small">Independent study guide · 48 connected assignment steps and 48 desk exercises with worked solutions. Lesson charts use simulated data. No terminal access required. '+(favKeys().length?btn('practice','Review saved words'):'')+'</p>';
 }
 document.addEventListener('input',e=>{
   if(e.target.id!=='at-search')return;
   const q=e.target.value.trim().toLowerCase(),pool=viewArg.endsWith('-saved')?all.filter(saved):viewArg.endsWith('-retry')?all.filter(c=>state()['q'+c.id]===0):all;
   $('at-default').hidden=!!q;$('at-results').innerHTML=q?list(pool.filter(c=>q==='bi'?tags.BI.includes(c.id):lookup(c).includes(q))):'';
 });
 function graph(lab,v){
   const [, ,unit,labels,kind]=lab,[,values]=lab[5+v],both=lab.slice(5,7).map(x=>x[1]);
   const total=ns=>ns.reduce((a,b)=>a+b,0),max=Math.max(...(kind==='stack'?both.map(total):both.flat()));
   const alt=esc(labels.map((l,i)=>l+' '+values[i]+' '+unit).join(', '));
   if(kind==='line'){
     const pts=values.map((n,i)=>[34+i*232/(values.length-1),135-104*n/max]);
     return '<svg viewBox="0 0 300 171" role="img" aria-label="'+alt+'">'+[31,83,135].map(y=>'<path d="M15 '+y+'h270" stroke="var(--line)"/>').join('')+
       '<polyline points="'+pts.join(' ')+'" fill="none" stroke="var(--jade)" stroke-width="3"/>'+
       pts.map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="4" fill="var(--jade)"/><text x="'+x+'" y="'+(y-10)+'">'+values[i]+'</text><text x="'+x+'" y="158">'+esc(labels[i])+'</text>').join('')+'</svg>';
   }
   const color=i=>['var(--jade)','var(--accent-text)','var(--muted)'][kind==='pairs'?i%2:i];
   const bar=(n,i)=>'<i style="background:'+color(i)+';width:'+100*n/max+'%"></i>';
   return '<div role="img" aria-label="'+alt+'">'+(kind==='stack'?'<div class="at-track">'+values.map(bar).join('')+'</div>':'')+
    values.map((n,i)=>'<div class="at-bar">'+(kind==='stack'?'<i style="background:'+color(i)+'"></i>':'')+'<span>'+esc(labels[i])+'</span><b>'+n+'</b></div>'+(kind==='stack'?'':'<div class="at-track">'+bar(n,i)+'</div>')).join('')+'</div>';
 }
 function labView(g,v){
   const lab=chapters[g].lab,key=g+'-'+v,solved=state()['l'+key];
   return '<div class="mk-eyebrow">Chart lab · Simulated '+esc(lab[2])+'</div><div class="at-actions">'+[0,1].map(j=>btn('plot',esc(lab[5+j][0])+(state()['l'+g+'-'+j]?' ✓':''),g,'data-v="'+j+'" aria-pressed="'+(j===v)+'"')).join('')+'</div>'+
    '<div class="at-figure">'+graph(lab,v)+'</div><strong>'+esc(lab[1])+'</strong><div class="at-actions"><input id="at-answer" inputmode="decimal" type="number" aria-label="Your answer" placeholder="Number">'+btn('check','Check',g,'data-v="'+v+'"')+'</div><div id="at-feedback" role="status"></div>'+
    '<details id="at-solution"'+(solved?' open':'')+'><summary>Worked answer</summary><b>'+esc(lab[v+5][3])+'</b><p>'+esc(lab[7])+'</p></details>';
 }
 function controls(c){
   const marked=saved(c),on=favOn(c.term);
   return '<div class="at-actions">'+btn('save',marked?'★ Saved':'☆ Save topic',c.id,'aria-pressed="'+!!marked+'"')+
    (on?btn('practice','✓ Review words'):btn('word','＋ Save term',c.id))+'</div>';
 }
 function example(c,solo=false){
   return '<article class="at-ex"><h3>'+(solo?esc(c.term):'<a href="'+link(c.id)+'">'+esc(c.term)+'</a>')+' '+say(c.term)+'</h3>'+
    ATLAS_NOTES.evidence(c,undefined,para)+'<div id="at-tools-'+c.id+'">'+controls(c)+'</div>'+
    (typeof FOLIO==='undefined'?'':FOLIO.openLink(c))+
    (chapterLinks[c.id]?'<a class="at-related" href="#lib-book-c'+chapterLinks[c.id]+'">Finance in English · Chapter '+chapterLinks[c.id]+' ↗</a>':'')+'</article>';
 }
 function drill(g,p){
   const [prompt,solution]=ATLAS_DRILLS[g*3+p];
   return '<aside class="at-drill"><div class="mk-eyebrow">Desk exercise · '+num(g+1)+'.'+(p+1)+'</div>'+para(prompt)+
     '<details><summary>Show the reasoning</summary>'+para(solution)+(typeof DESK_FIGURES!=='undefined'?DESK_FIGURES.render(g*3+p):'')+'</details></aside>';
 }
 function section(g,p){
   const ch=chapters[g],sec=ch.parts[p],next=p===2?[g+1,0]:[g,p+1];
   if(String(state().last)!==String([g,p])){state().last=[g,p];save()}
   const [title,definition,rule,exampleText,interpretation]=ATLAS_TEXT[3*g+p];
   const focus=g===7&&p===0;
   const reading='<div class="al-text">'+
     (!p?ATLAS_NOTES.study(g)+FOLIO.guide(g)+'<h3>'+esc(title)+'</h3><p class="bp">'+esc(ch.intro)+'</p>':'')+
     '<p class="bp">'+esc(definition)+'</p><div class="al-rule">'+esc(rule)+'</div>'+
     '<p class="bp">'+esc(exampleText)+'</p>'+(focus?'':atlasPlate(3*g+p))+'<p class="bp">'+esc(interpretation)+'</p>'+
     (focus?ATTRIBUTION_LESSON.render():'')+ATLAS_NOTES.walkthrough(sec,3*g+p,example)+ATLAS_METHODS.render(3*g+p)+ATLAS_PROJECT.render(3*g+p)+'</div>';
   const sources=typeof FOLIO!=='undefined'?FOLIO.sectionSources(sec.items):'';
   return nav('Chapter '+num(g+1))+'<header class="at-head al-head"><small>'+num(g+1)+' &nbsp; / &nbsp; '+esc(ch.lab[0])+'</small><h1>'+esc(p?title:ATLAS_NOTES.lead(g))+'</h1>'+
     '<nav class="al-path" aria-label="Chapter sections">'+ch.parts.map((x,i)=>'<a href="'+chapter(g,i)+'" title="'+esc(x.name)+'"'+(i===p?' aria-current="page"':'')+'>Part '+(i+1)+'</a>').join('')+'</nav></header>'+
     '<section class="card at-page"><div class="al-reader"><span>'+esc(p?sec.name:'Worked case · Illustrative data')+'</span><button type="button" class="ic" data-act="atlas-listen" aria-label="Read lesson aloud">'+BK_SPK+'</button></div>'+SEMINAR.focus(3*g+p)+reading+sources+
     '<section class="al-practice">'+(!p?'<section id="at-lab">'+labView(g,0)+'</section>':'')+drill(g,p)+(g===8&&p===0?FIELDWORK.panel(8):p===2?FIELDWORK.panel(g===8?17:g):'')+'</section></section>'+
     '<footer class="card"><div class="mk-eyebrow">Recall · '+sec.items.filter(passed).length+' of '+sec.items.length+'</div><div class="at-actions">'+
     goTo(href('-quiz-'+g+'-'+p),'Test this section',true)+(chapters[next[0]]?goTo(chapter(...next),'Next · '+chapters[next[0]].parts[next[1]].name+' →'):goTo(href(),'All chapters'))+'</div></footer>';
 }
 let quiz;
 function startQuiz(scope){
   const [g,p]=scope.split('-').map(Number);
   const pool=scope==='saved'?all.filter(saved):scope==='retry'?all.filter(c=>state()['q'+c.id]===0):chapters[g]?.parts[p]?.items;
   if(!pool?.length)return index('');
   quiz={pool:shuffle(pool.slice()),i:0,score:0,scope,back:chapters[g]?.parts[p]?chapter(g,p):href('-'+scope)};
   return nav('Recall')+'<section class="card" id="at-quiz">'+question()+'</section>';
 }
 function question(){
   const {pool,i,score,back}=quiz,c=pool[i];
   if(!c)return '<h2>'+score+' / '+pool.length+' correct</h2><div class="at-actions">'+goTo(back,'Back to reading',true)+goTo(href('-retry'),'Retry missed examples')+'</div>';
   const other=shuffle(chapters[c.g].items.filter(x=>x!==c)).slice(0,2);
   return '<div class="mk-eyebrow">Recall · '+(i+1)+' of '+pool.length+'</div><h2>Which term fits this case?</h2><p>'+esc(c.text)+'</p>'+
    '<div id="at-options">'+shuffle([c,...other]).map(x=>btn('pick',esc(x.term),x.id)).join('')+'</div><div id="at-reason" role="status"></div>';
 }
 function view(arg){
   const k=arg.slice('book-atlas'.length).replace(/^-/,'');let m,h;
   if(/^(library|page-\d+-\d+)$/.test(k)&&typeof FOLIO!=='undefined')return FOLIO.shell(k);
   if((m=/^ch(\d+)-(\d+)$/.exec(k))&&chapters[m[1]-1]?.parts[m[2]-1])h=section(m[1]-1,m[2]-1);
   else if((m=/^case(\d+)$/.exec(k))&&cases.has(+m[1])){
     const c=cases.get(+m[1]),ch=chapters[c.g];
     h=nav(ch.lab[0])+'<section class="card at-page"><div class="mk-eyebrow">'+esc(ch.parts[c.p].name)+'</div>'+example(c,true)+'<div class="at-actions">'+partLink(c,'Read lesson')+goTo(href('-saved'),'Saved topics')+'</div></section>';
   }else if(k.startsWith('quiz-'))h=startQuiz(k.slice(5));
   else h=index(['saved','retry'].includes(k)?k:'');
   return '<div class="at" lang="en">'+h+'</div>';
 }
 function act(a,ds){
   const id=+ds.id,c=cases.get(id),v=+ds.v,st=state();
   switch(a){
    case 'atlas-listen':{
     const button=document.querySelector('[data-act="atlas-listen"]');
     const stop=()=>{button.innerHTML=BK_SPK;button.setAttribute('aria-label','Read lesson aloud');button.removeAttribute('aria-pressed')};
     if(button.hasAttribute('aria-pressed')){TTS.stop();stop();break}
     const lines=Array.from(document.querySelectorAll('.al-text p.bp,.al-text h3,.al-text h4,.al-text .an-test summary,.al-text blockquote')).filter(p=>p.getClientRects().length&&!p.closest('.an-guided,.an-excerpt')).flatMap(p=>splitSentences(p.textContent));
     button.setAttribute('aria-pressed','true');button.setAttribute('aria-label','Stop reading');button.textContent='■';
     TTS.chain(lines,{onend:stop});break;
    }
    case 'atlas-save':
     if(saved(c))delete st['s'+id];else st['s'+id]=1;
     save();$('at-tools-'+id).innerHTML=controls(c);break;
    case 'atlas-word':
     favAdd({en:c.term,zh:c.zh,ex:c.text,src:'atlas'+id});$('at-tools-'+id).innerHTML=controls(c);break;
    case 'atlas-practice':
     PR.tab='cards';PR.src='fav';FC=null;UIM.d.pt='cards';UIM.save();go('practice');break;
    case 'atlas-plot':$('at-lab').innerHTML=labView(id,v);break;
    case 'atlas-check':{
     const value=$('at-answer').value.trim(),ok=value!==''&&Number(value)===chapters[id].lab[v+5][2];
     $('at-feedback').textContent=ok?'Correct.':value?'Try again. Check the units or open the worked answer.':'Enter a number first.';
     if(ok){st['l'+id+'-'+v]=1;save();$('at-solution').open=true;$('at-lab').querySelector('[aria-pressed=true]').textContent=chapters[id].lab[v+5][0]+' ✓'}
     break;
    }
    case 'atlas-pick':{
     const target=quiz.pool[quiz.i],ok=c===target;
     st['q'+target.id]=ok?1:0;if(ok)quiz.score++;save();
     const wrong=ok?'':'<p><b>'+esc(c.term)+'</b> fits a different case. '+esc(c.text)+'</p>';
     $('at-options').innerHTML='';
     $('at-reason').innerHTML='<b>'+(ok?'Correct · ':'Review · ')+esc(target.term)+'</b><p>'+esc(target.path.join(' → '))+'</p>'+wrong+ATLAS_NOTES.evidence(target)+btn('next','Continue →');break;
    }
    case 'atlas-next':quiz.i++;$('at-quiz').innerHTML=question();$('at-quiz').scrollIntoView({block:'start'});break;
   }
 }
 return {view,act,home,chapters,cases,link,example};
})();
