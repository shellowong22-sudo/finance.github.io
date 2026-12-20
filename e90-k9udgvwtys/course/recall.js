// Attempts and correct answers have different meanings. Keep the old bitset
// readable for saved courses, and store answer evidence by item for new work.
const RECALL=(()=>{
  function ledger(){pgInit();return S.pg.answers||(S.pg.answers={})}
  function paper(id){
    const key=id.slice(2);
    if(/^l:[wd]\d+$/.test(id))return lqItems(key);
    if(!/^r:(?:d?\d+|doc-doc\d+)$/.test(id))return [];
    return (findReading(key)?.q||[]).map(([question,a,b,c,answer,why])=>({question,o:[a,b,c],a:answer,why}));
  }
  function correct(id){
    const data=ledger()[id];
    // Old versions stored only a total score. Never infer which items were missed.
    if(!data){
      const quiz=(id.startsWith('l:')?'lq':'r')+id.slice(2);
      return S.quiz[quiz]===100?pgQn(id):0;
    }
    return Object.values(data).filter(x=>x.ok).length;
  }
  function record(id,i,ok){
    const pages=ledger();
    if(!pages[id]){
      const count=correct(id);
      pages[id]=Object.fromEntries(Array.from({length:count},(_,index)=>[index,{ok:true,due:0}]));
    }
    const page=pages[id],prior=page[i];
    page[i]={ok:!!ok,due:ok?(prior?.due>dnum()?prior.due:0):dnum()+1};
    pgQ(id,i);
    if(!id.startsWith('r:doc-')){
      const day=Number(id.replace(/\D/g,''));
      pgChanged(day);
    }
    S.log[dkey()]=1;save();
  }
  function word(w,ok){
    const items=S.mis.words||(S.mis.words={});
    if(!w.k||!w.zh)return;
    if(ok&&items[w.k]?.due<=dnum())delete items[w.k];
    else if(!ok)items[w.k]={en:w.en,zh:w.zh,due:dnum()+1};
    save();
  }
  function words(){
    const rows=Object.entries(S.mis.words||{});
    if(!rows.length)return '';
    const due=rows.filter(([,v])=>v.due<=dnum()).length;
    return '<section class="card"><h2 class="sec-h">單詞測驗 <span class="tag">'+rows.length+' 詞</span></h2>'+
      '<p class="small muted">今天到期 '+due+' · 答錯後隔天複測，答對才移出。</p>'+
      (due?'<button class="btn pri" data-act="rc-words">重練到期詞</button>':'')+
      '<div class="rows">'+rows.slice(0,15).map(([k,v])=>'<details class="dd"><summary lang="en">'+esc(v.en)+'</summary><p>'+esc(v.zh)+'</p>'+wordExample(flashcardWord(k),false)+'</details>').join('')+'</div></section>';
  }
  function pending(){
    const rows=[];
    for(const [id,page] of Object.entries(ledger())){
      if(!/^(l:[wd]\d+|r:(?:d?\d+|doc-doc\d+))$/.test(id))continue;
      for(const [i,ans] of Object.entries(page)){
        if(ans?.due&&/^\d+$/.test(i))rows.push({id,i:+i,...ans});
      }
    }
    return rows.sort((a,b)=>a.due-b.due||Number(a.ok)-Number(b.ok));
  }
  function stats(id,total){
    const data=ledger()[id],done=data?Object.keys(data).length:pgQn(id);
    const retry=Object.values(data||{}).filter(x=>!x.ok).length;
    const old=!data&&done&&!correct(id);
    return '<div class="rc-stats"><span>已作答 '+done+' / '+total+'</span>'+(old?'<span>舊成績 · 重做後更新</span>':'<span>答對 '+correct(id)+'</span><span>待改正 '+retry+'</span>')+'</div>';
  }
  function name(id){
    const key=id.slice(2);
    return key.startsWith('doc-')?findReading(key)?.t||'文件閱讀':'第 '+parseInt(key.replace(/\D/g,''),10)+' 天 · '+(id[0]==='l'?'聽力':'閱讀');
  }
  let feedback=null;
  function review(rows){
    const due=rows.filter(x=>x.due<=dnum()),active=rows.filter(x=>!x.ok||x.due<=dnum());
    let h='<section class="card" id="rc-review"><h2 class="sec-h">聽力與閱讀 <span class="tag">'+rows.length+' 題</span></h2>';
    h+='<p class="small muted">今日複測 '+due.length+' · 待改正 '+rows.filter(x=>!x.ok&&x.due>dnum()).length+' · 已改正待複測 '+rows.filter(x=>x.ok&&x.due>dnum()).length+'</p>';
    if(feedback){
      const f=feedback;
      return h+'<div role="status"><b>'+(f.ok?'答對了':'再看看答案依據')+'</b><p lang="en">'+esc(f.it.o[f.it.a])+'</p>'+
        (f.it.en?'<p lang="en">'+esc(f.it.en)+'</p>':'')+'<p>'+esc(f.it.why||'')+'</p></div><button class="btn pri" data-act="rc-next">繼續 ›</button></section>';
    }
    if(!active.length)return h+'<p class="muted">今天已改正，明天再試一次。</p></section>';
    const {id,i}=active[0],it=paper(id)[i];
    if(!it)return h+'</section>';
    const r=id[0]==='r'?findReading(id.slice(2)):null;
    return h+'<p class="small">'+esc(name(id))+'</p>'+
      (r?'<details class="rc-text"><summary>查看閱讀原文</summary><p lang="en">'+esc(r.p)+'</p></details>':'<div class="btns">'+sayBtn(it.en)+sayBtn(it.en,true)+'</div>')+
      '<h3>'+esc(it.question||'聽錄音，選出意思最接近的一項。')+'</h3><div class="opts">'+it.o.map((o,k)=>'<button class="opt" data-act="rc-pick" data-key="'+esc(id)+'" data-i="'+i+'" data-o="'+k+'">'+esc(o)+'</button>').join('')+'</div></section>';
  }
  function act(a,ds){
    if(a==='rc-words'){
      const rows=Object.entries(S.mis.words||{}).filter(([,v])=>v.due<=dnum()).map(([k,v])=>({...v,k}));
      if(!rows.length)return;
      const pool=learnedPool().concat(COURSE_LEXICON.words(S.cur));
      const items=shuffle(rows).slice(0,15).map(w=>{
        const opts=shuffle([w.zh,...shuffle([...new Set(pool.filter(x=>x.en.toLowerCase()!==w.en.toLowerCase()).map(x=>x.zh).filter(x=>x&&x!==w.zh))]).slice(0,3)]);
        return {w,opts,ans:opts.indexOf(w.zh)};
      });
      QZ.p={items,i:0,right:0,pick:-1,done:false,correction:true};PR.tab='quiz';render();return;
    }
    if(a==='rc-next')feedback=null;
    else{
      const id=ds.key,i=+ds.i,it=paper(id)[i];
      if(!it||feedback)return;
      const ok=it.a===+ds.o;
      feedback={ok,it};record(id,i,ok);
      if(ok){
        const st=(id[0]==='l'?LQ:RD)[id.slice(2)];
        if(st)st[i]=it.a;
      }
    }
    renderKeep();$('rc-review')?.scrollIntoView({block:'nearest'});
  }
  return {correct,record,pending,stats,review,word,words,act,reset:()=>{feedback=null},showing:()=>!!feedback};
})();
