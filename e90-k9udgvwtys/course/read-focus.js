'use strict';
// Reading annotations are display-only. The original string supplies speech,
// saved examples and question evidence, including punctuation and offsets.
const READING_FOCUS=(()=>{
  const ignore=new Set((
    'about after afternoon again against also always another answer anyone anything around because ' +
    'been before behind being between both chapter could does doing done each eight either even every ' +
    'everybody everything example figure first five four friday from gets give have herself himself ' +
    'hong including into itself just know kong last like little long made make many miss monday more ' +
    'most mrs much must need never next nine often once only other ours ourselves over page part ' +
    'question really said same saturday says second section seven shello should simple since some ' +
    'somebody someone something still such sunday table take tell than that their them themselves ' +
    'then there these they think third this those three through throughout thursday today told ' +
    'tomorrow tuesday under until very want wednesday well were what when where whether which while ' +
    'whose will with without would yesterday your yours yourself'
  ).split(' '));
  const clean=t=>t.toLowerCase().replace(/’/g,"'").trim();
  const rx=/[A-Za-z]+(?:['’-][A-Za-z]+)*/g;
  const forms=w=>lpwForms(w);
  const useful=new Set((
    'accept agree apply approve arrange ask build call change check choose close collect compare ' +
    'complete confirm consider contact cost decide deliver describe discuss earn expect explain find ' +
    'follow give help hold improve increase issue join keep learn listen manage meet offer pay ' +
    'prepare present produce protect provide reach read receive record reduce report request require ' +
    'return review risk save send serve set share sign speak spend study support train understand ' +
    'wait work write'
  ).split(' '));
  function lex(w){
    for(const f of forms(w)){
      const hit=COURSE_LEXICON.find(f);
      if(hit)return hit;
    }
  }
  function termsFor(key){
    if(key.startsWith('doc-'))return docById(key.slice(4))?.kw.map(k=>k[0])||[];
    const day=+key.replace(/^d/,'');
    return srcDays(day).flatMap(d=>L[d].words.map(w=>w.en));
  }
  function context(terms=[],title=''){
    const singles=new Set(),phrases=new Map();
    for(const item of terms){
      const word=clean(item).replace(/\s*\([^)]*\)/g,'').trim();
      if(!word||ignore.has(word)||word.length<2||/[.⋯…]/.test(word))continue;
      const tokens=word.split(/\s+/);
      if(tokens.length===1)singles.add(word);
      else{
        if(!phrases.has(tokens[0]))phrases.set(tokens[0],[]);
        phrases.get(tokens[0]).push(tokens);
      }
    }
    return {singles,phrases,seen:new Set(),covered:new Set(),title:new Set((title.match(rx)||[]).flatMap(w=>forms(w)))};
  }
  // Prefer a whole lesson phrase. Keep useful everyday words away from the
  // surrounding highlights and ignore function words, labels and most names.
  function ranges(text,ctx,blocked=[],commonOnly=false){
    const words=Array.from(text.matchAll(rx),m=>({w:clean(m[0]),original:m[0],start:m.index,end:m.index+m[0].length}));
    const candidates=[],hits=new Map(),occupied=blocked.slice();
    for(const {w} of words)hits.set(w,(hits.get(w)||0)+1);
    words.forEach(({w,original,start,end},i)=>{
      if(!commonOnly){
        for(const phrase of ctx.phrases.get(w)||[]){
          const last=i+phrase.length-1;
          if(last<words.length&&phrase.every((v,j)=>
            (j===phrase.length-1?forms(words[i+j].w).includes(v):words[i+j].w===v)&&
            (!j||/^\s+$/.test(text.slice(words[i+j-1].end,words[i+j].start))))){
            candidates.push({start,end:words[last].end,id:phrase.join(' '),weight:95+Math.min(3,phrase.length),i,last});
          }
        }
      }
      if(ignore.has(w)||w.length<2)return;
      const base=!commonOnly&&forms(w).find(x=>ctx.singles.has(x));
      const inTitle=!commonOnly&&w.length>=4&&forms(w).some(x=>ctx.title.has(x));
      const entry=lex(w);
      const repeated=!ctx.proseTerms&&!commonOnly&&hits.get(w)>1&&w.length>=5&&entry&&entry.rank>650&&original===w;
      const key=base||inTitle||repeated;
      if(!key&&(!entry||entry.rank>2500||entry.rank<130||w.length<4||original!==w||ignore.has(entry.k)))return;
      const weight=base?80:inTitle?65:repeated?40:(useful.has(entry.k)?28:hits.get(w)>1?24:15)+Math.min(w.length,9)/10;
      candidates.push({start,end,id:base||entry?.k||w,weight,i,last:i,common:!key});
    });
    for(const [start,end] of blocked){
      for(const token of words)if(token.start>=start&&token.end<=end)ctx.covered.add(lex(token.w)?.k||token.w);
    }
    const count=words.length;
    let keys=Math.min(5,Math.max(1,Math.round(count/37)));
    let daily=commonOnly?(count<15?0:count>80?2:1):Math.min(4,Math.max(1,Math.round(count/47)));
    daily=Math.max(0,Math.min(daily,Math.ceil(count/14)-blocked.length));
    const picks=[];
    // Preserve the first occurrence of a full expression when it fits.
    for(const c of candidates.sort((a,b)=>b.weight-a.weight||a.i-b.i)){
      if(c.common?!daily:!keys)continue;
      if(c.common&&ctx.covered.has(c.id))continue;
      if(ctx.seen.has(c.id)||occupied.some(([s,e])=>c.start<e+2&&c.end>s-2))continue;
      if(picks.some(p=>c.i<=p.last+3&&c.last>=p.i-3))continue;
      picks.push(c);ctx.seen.add(c.id);
      if(c.common)daily--;
      else{
        keys--;
        for(const token of words.slice(c.i,c.last+1))ctx.covered.add(lex(token.w)?.k||token.w);
      }
    }
    return picks.sort((a,b)=>a.start-b.start).map(p=>[p.start,p.end,p.common?'rf-common':'rf-key']);
  }
  function decorate(text,ctx){
    let h='',pos=0;
    for(const [start,end,cls] of ranges(text,ctx)){
      h+=esc(text.slice(pos,start))+'<span class="'+cls+'">'+esc(text.slice(start,end))+'</span>';
      pos=end;
    }
    return h+esc(text.slice(pos));
  }
  function chunks(text){
    if(text.includes('\n')||text.length<420)return [text];
    // Break only between sentences. Do not split decimals or names such as Ms. Lee.
    let from=0;const pieces=[];
    for(const m of text.matchAll(/[.!?]['”"]?\s+(?=[A-Z“‘"'])/g)){
      const end=m.index+m[0].length;
      if(end-from<210||text.length-end<110||/\b(?:[A-Z]|Mr|Ms|Mrs|Dr|Inc|Ltd|Co|No|St|vs|e\.g|i\.e)\.$/i.test(text.slice(Math.max(0,m.index-6),m.index+1)))continue;
      pieces.push(text.slice(from,end));from=end;
    }
    pieces.push(text.slice(from));return pieces;
  }
  function passage(text,ctx,split=true){
    return (split?chunks(text):[text]).map(t=>'<p class="passage rf-prose" lang="en">'+decorate(t,ctx)+'</p>').join('');
  }
  // In these two chapters, the formal glossary phrases are used in
  // tables, while the prose uses the following shorter expressions.
  function chapter(id){
    const terms={
      c58:['effective date','publication time','point-in-time membership','validation block','trading rule','transaction costs'],
      c60:['settlement messages','custody records','cash break','screening','transaction','approving']
    }[id];
    const ctx=context(terms);ctx.proseTerms=!!terms;
    return ctx;
  }
  function article(key,r){
    const ctx=context(termsFor(key),r.t);
    return r.caseOffset==null?passage(r.p,ctx,!key.startsWith('doc-')):
      '<h4>文章一</h4>'+passage(r.p.slice(0,r.caseOffset),ctx)+'<h4>文章二</h4>'+passage(r.p.slice(r.caseOffset),ctx);
  }
  function toggleLabel(en,plain){return en?(plain?'Show colours':'Plain text'):(plain?'顯示標色':'純文字')}
  function bar(en=false,hull=false){
    const plain=!!S.set.plainReading;
    const tips=hull?'Tap a word to look it up or save it. Colour applies to reading view only.':
      en?'Tap to look up a word. Hold to save it. Swipe across a sentence to save and analyse it.':
      '點詞查義，長按或按右鍵收藏。橫掃一句可收藏並分析句子。';
    return SENTENCE_ORDER.bar(en)+'<div class="rf-tools" lang="'+(en?'en':'zh-HK')+'"><div class="rf-line">'+
      '<details><summary><span class="rf-key">'+(en?'Key':'重點詞')+'</span><span class="rf-common">'+(en?'Common':'常用詞')+'</span><span class="rf-gold">'+(en?'Saved':'已收藏')+'</span></summary>'+
      '<div class="rf-help">'+(en?'Blue marks key terms. Teal marks common words from the course vocabulary. Gold marks your saved words. ':'藍色是課文重點，青綠色是萬詞表前 2,500 詞中選出的常用詞，金色是收藏詞。')+tips+
      (en?' Try a second read in plain text.':'第二遍切換純文字，試着回想詞義。')+'</div></details>'+
      '<button type="button" class="rf-toggle" data-act="rf-toggle">'+toggleLabel(en,plain)+'</button></div></div>';
  }
  function sync(){
    const plain=!!S.set.plainReading;
    document.documentElement.classList.toggle('rf-plain',plain);
    document.querySelectorAll('.rf-toggle').forEach(b=>b.textContent=toggleLabel(b.closest('.rf-tools').lang==='en',plain));
  }
  function toggle(){S.set.plainReading=!S.set.plainReading;sync();SENTENCE_ORDER.sync();save()}
  return {context,termsFor,chapter,article,passage,bar,sync,toggle,ranges};
})();
