// Companion exercises and textbook. The original PDFs stay separate from progress.
const COMPANION=(()=>{
  const folder='./course/handouts/',wb='workbook',hull='book-hull';
  const matches=s=>/^(?:book-hull(?:-\d+)?|workbook(?:-p\d+|-\d+-\d+)?)$/.test(s);
  const href=s=>'#lib-'+s;
  const savedPos=(id,max)=>Math.max(1,Math.min(max,parseInt(S.papers?.[id],10)||1));
  const link=(s,label,style='btn')=>'<a class="'+style+'" href="'+href(s)+'">'+esc(label)+'</a>';
  const download=(english)=>'<a class="btn ghost" href="'+folder+(english?'derivatives':'workbook')+'.pdf" download>'+(english?'Download PDF':'下載練習冊 PDF')+'</a>';
  let book,index,reading,loading=null,failed=false,session=null,zoom=1;
  const handle=()=>view==='lib'&&matches(viewArg);
  const answerKey=(c,n)=>c+'-'+n;
  const entry=(c,n)=>S.exercises?.[answerKey(c,n)];
  const result=(c,n)=>entry(c,n)?.[0];
  function remember(c,n,score,value){
    S.exercises[answerKey(c,n)]=[score,value];
    S.log[dkey()]=1;
  }
  function origin(src){
    if(!matches(src))return '';
    const parts=src.split('-');
    return link(src,src.startsWith(hull)?'Hull · p. '+parts[2]:parts[1]?.startsWith('p')?'練習冊 · PDF '+parts[1].slice(1):'練習冊 · 第 '+parts[1]+' 章 · '+parts[2],'xr-origin');
  }
  function json(name){
    return fetch(folder+name+'.json').then(r=>{if(!r.ok)throw Error('data');return r.json()});
  }
  function load(){
    if(loading)return;
    loading=Promise.all([json('exercises'),json('hull-index')]).then(([a,b])=>{book=a;index=b})
      .catch(()=>{failed=true}).finally(()=>{loading=null;if(handle()){render();UIM.restoreScroll()}});
  }
  function words(s,overlay=false,focus=null){
    const marks=focus?READING_FOCUS.ranges(s,focus):[];
    let out='',at=0;
    for(const m of s.matchAll(/[a-zA-Z]+(?:['’-][a-zA-Z]+)*/g)){
      const w=m[0],mark=marks.find(([start,end])=>m.index>=start&&m.index<end);
      out+=esc(s.slice(at,m.index))+'<button type="button" class="xr-word'+(mark?' '+mark[2]:'')+'" lang="en" data-act="xr-word" data-pos="'+m.index+'" aria-pressed="'+favOn(w.replace(/’/g,"'"))+'"'+(overlay?' tabindex="-1"':'')+'>'+esc(w)+'</button>';
      at=m.index+w.length;
    }
    return out+esc(s.slice(at));
  }
  // Finance senses take precedence over the general course dictionary in Hull.
  const financeTerms={
    manager:'經理；管理人',managers:'經理；管理人（manager 的複數）',
    'fund manager':'基金經理，負責管理基金的投資組合',
    'portfolio manager':'投資組合經理','asset manager':'資產管理人',
    'risk manager':'風險管理人員','financial institution':'金融機構',
    'corporate treasurer':'企業司庫，負責公司的資金及財務風險管理',
    treasurer:'司庫；財資主管',institution:'機構',exchange:'交易所；兌換',
    derivative:'衍生工具，價值取決於相關資產或其他變量',
    futures:'期貨',option:'期權',swap:'掉期',contract:'合約',
    forward:'遠期；遠期合約','forward contract':'遠期合約',
    'futures contract':'期貨合約','stock option':'股票期權',
    'call option':'認購期權','put option':'認沽期權',
    'underlying asset':'相關資產；標的資產',underlying:'相關的；作為定價基礎的',
    'over-the-counter':'場外交易的','over-the-counter market':'場外交易市場',
    otc:'場外交易','exchange-traded':'在交易所買賣的',
    'exchange rate':'匯率','stock exchange':'證券交易所',
    'tranasaction':'交易（transaction）',payoff:'合約的支付額，未扣除期初成本',
    clearinghouse:'結算所','clearing house':'結算所',arbitrage:'套戥；套利',
    'arbitrage-free':'無套利的',swaption:'掉期期權',caplet:'單期利率上限期權',
    'risk-neutral':'風險中性',riskneutral:'風險中性','risk-free':'無風險的',
    'zero-coupon':'零息的','non-dividend-paying':'不派息的','dividend-paying':'派息的',
    'coupon-bearing':'附息的','mortgage-backed':'以按揭貸款作抵押的',
    'per annum':'每年；按年計',annum:'年',expiration:'到期；屆滿',
    'expiration date':'到期日','strike price':'行使價','exercise price':'行使價',
    'european option':'歐式期權，只可在到期日行使','american option':'美式期權，可在到期日或之前行使',
    european:'歐式的；歐洲的',american:'美式的；美國的',bermudan:'百慕達式的',
    'monte carlo':'蒙地卡羅模擬法','brownian motion':'布朗運動',
    'wiener process':'維納過程','mean reversion':'均值回歸',
    binomial:'二項式的',trinomial:'三項式的',stochastic:'隨機的',numeraire:'計價基準資產',
    martingale:'鞅（隨機過程）',gaussian:'高斯的；正態的',copula:'聯結函數',
    covariance:'協方差',reversion:'回歸',riskless:'無風險的',correlation:'相關性',
    'path-dependent':'路徑依賴的','delta-neutral':'Delta 中性','real-world':'現實世界的',
    'one-factor':'單因子的','cheapest-to-deliver':'交割成本最低的',
    'basis point':'基點','basis-point':'基點的',lookback:'回望式的',
    'value at risk':'風險價值','expected shortfall':'預期尾部損失',
    'volatility smile':'波幅微笑','credit default swap':'信貸違約掉期',
    'interest rate swap':'利率掉期','initial margin':'初始保證金','variation margin':'變動保證金',
    'margin call':'追加保證金通知',repo:'回購協議',securitization:'證券化',
    collateralized:'有抵押的',mezzanine:'夾層的',subprime:'次級的',
    semiannual:'每半年一次的',semiannually:'每半年一次',instantaneous:'瞬時的',
    libor:'倫敦銀行同業拆息',ois:'隔夜指數掉期',cva:'信貸估值調整',dva:'債務估值調整',
    ccp:'中央交易對手',cds:'信貸違約掉期',cdo:'債務抵押證券',mbs:'按揭抵押證券',
    abs:'資產抵押證券',fra:'遠期利率協議',var:'風險價值（VaR）',
    garch:'廣義自迴歸條件異方差模型',ewma:'指數加權移動平均',
    eurodollar:'歐洲美元',cme:'芝加哥商品交易所',cboe:'芝加哥期權交易所',
    january:'一月',february:'二月',march:'三月',april:'四月',june:'六月',
    july:'七月',august:'八月',september:'九月',october:'十月',november:'十一月',december:'十二月'
  };
  function hullMeaning(word,saved){
    const full=lpwFull(word);
    // Earlier cards sometimes saved the generic lexicon entry, e.g. "future" for futures.
    if(saved&&saved!==full?.zh)return saved;
    for(const form of lpwForms(word)){
      if(Object.hasOwn(financeTerms,form))return financeTerms[form];
    }
    return lpwLookup(word)?.zh||saved||full?.zh||'';
  }
  function hullChinese(){return S.set.hullChinese!==false}


  function tap(el){
    const raw=el.textContent.replace(/’/g,"'"),k=favKey(raw),f=S.fav[k];
    const known=lpwLookup(raw),full=lpwFull(raw),en=f?.en||(k==='i'?'I':k);
    const line=el.parentElement.textContent;
    const context=lpwSentence(line,Number(el.dataset.pos),raw.length);
    const ex=/[a-z]\s+[a-z]/i.test(context)?context:'';
    LPW.rect=el.getBoundingClientRect();
    const finance=isBookView();
    const zh=finance?hullMeaning(raw,f?.zh):f?.zh||full?.zh||known?.zh||'';
    const ph=lpwPhrase(line,+el.dataset.pos,finance?financeTerms:null);
    const ipa=finance&&k==='managers'?'ˈmænɪdʒəz':f?.ipa||ipaOf(en)||full?.ipa;
    lpwShow({en,w:raw,zh,ipa,src:viewArg,ex,ph});
    TTS.speak(raw,{quiet:true});
  }
  function sync(){
    if(handle())document.querySelectorAll('.xr-word').forEach(el=>el.setAttribute('aria-pressed',favOn(el.textContent.replace(/’/g,"'"))));
  }
  const first=(c,b)=>Math.max(1,b.items.findIndex((_,j)=>result(c,j+1)!==1)+1);
  const path=(c,n)=>wb+'-'+c+'-'+n;
  function wrong(){
    const list=[];
    book.forEach((b,i)=>b.items.forEach((q,j)=>{if(result(i+1,j+1)===0)list.push(path(i+1,j+1))}));
    return list;
  }
  function exerciseNav(c,n){
    const b=book[c-1];
    return '<div class="xr-question-nav">'+link(wb,'‹ 練習冊','xr-return')+
      '<select aria-label="跳到題目" data-xr-jump>'+b.items.map((item,j)=>{
        const state=result(c,j+1);
        return '<option value="'+path(c,j+1)+'"'+(j+1===n?' selected':'')+'>'+(state===1?'✓ ':state===0?'× ':'')+(j+1)+' / '+b.items.length+'</option>'
      }).join('')+'</select>'+link('study-grammar-'+b.lesson,'讀講義','xr-return')+'</div>';
  }
  function dashboard(){
    const misses=wrong();
    const lastChapter=Number(S.papers.last?.split('-')[1]);
    const chapter=book[lastChapter-1];
    const rows=book.map((b,i)=>{
      const c=i+1,done=b.items.filter((_,j)=>result(c,j+1)===1).length;
      return '<a href="'+href(path(c,first(c,b)))+'"><span class="xr-no">'+String(c).padStart(2,'0')+'</span><span><b>'+esc(b.title)+'</b><progress max="'+b.items.length+'" value="'+done+'"></progress></span><small>'+done+' / '+b.items.length+'</small></a>';
    }).join('');
    return crumb([['英語講義','lib-study'],['語法練習冊']])+pageHero('英語全語法練習冊','Workbook · 47 chapters')+
      '<section class="card xr-intro"><b>2,421 道習題 · 21 張感嘆詞卡</b><p>點選項字母作答，點英文查詞。提交後可看解析。每章進度顯示已答對或記熟的數量。</p><div class="btns">'+
      (chapter?link(path(lastChapter,first(lastChapter,chapter)),'繼續練習','btn pri'):link(path(1,1),'開始練習','btn pri'))+
      '<button class="btn" data-act="xr-errors" '+(!misses.length?'disabled':'')+'>重練錯題 · '+misses.length+'</button>'+
      link('workbook-p1','查看原頁')+download(false)+'<button class="btn" data-act="hs-review">講義閃卡</button></div></section><div class="card xr-rows">'+rows+'</div>';
  }
  const normalize=value=>String(value).normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/[.,;，、。!?]/g,' ').trim().replace(/\s+/g,' ');
  function grade(q,v){
    if(q.opts)return q.ans===v;
    return q.ans.split(/[;；]/).some(s=>normalize(s)===normalize(v)&&!!normalize(v));
  }
  function question(c,n){
    const b=book[c-1],q=b?.items[n-1];
    if(!q)return dashboard();
    const id=path(c,n);
    if(!session||session.id!==id)session={id};
    const retry=session.retry,record=retry?null:entry(c,n),answered=!!record,show=q.card&&(session.flip||answered);
    let ui='';
    if(q.card){
      if(show)ui='<div class="xr-feedback"><strong>'+words(q.ans)+'</strong><p>'+words(q.why)+'</p></div>'+
        '<div class="btns"><button class="btn" data-act="xr-rate" data-value="0">再練</button><button class="btn pri" data-act="xr-rate" data-value="1">記熟了</button></div>';
      else ui='<button class="btn pri" data-act="xr-flip">翻開釋義與例句</button>';
    }else if(q.opts){
      ui='<div class="xr-opts">'+q.opts.map((o,i)=>{
        const k='ABCDE'[i],selected=record?.[1]===k;
        return '<div class="xr-opt'+(answered&&q.ans===k?' right':selected?' wrong':'')+'"><button class="xr-pick" data-act="xr-choose" aria-label="選擇 '+k+'" data-value="'+k+'" '+(answered?'disabled':'')+'>'+k+'</button><div>'+words(o)+'</div>'+
          (answered?'<b>'+(q.ans===k?'✓':selected?'×':'')+'</b>':'<span aria-hidden="true">›</span>')+'</div>';
      }).join('')+'</div>';
    }else{
      ui='<form id="xr-answer"><input aria-label="填寫答案" placeholder="多個空格按順序填寫" required maxlength="220" autocapitalize="off" autocomplete="off" spellcheck="false" value="'+esc(record?.[1]||session.draft||'')+'" '+(answered?'readonly':'')+'>'+
        (answered?'':'<button class="btn pri">提交</button>')+'</form>';
    }
    if(answered&&!q.card){
      const a=q.opts?q.ans+' · '+q.opts['ABCDE'.indexOf(q.ans)]:q.ans;
      ui+='<div class="xr-feedback '+(record[0]?'right':'wrong')+'" role="status"><b>'+(record[0]?'✓ 答對了':'再想一想')+'</b><div>參考答案　<span>'+words(a)+'</span></div><p>'+words(q.why)+'</p>'+
        '<div class="btns"><button class="btn" data-act="xr-retry">重做本題</button>'+link('workbook-p'+q.ap,'原解析 · '+q.ap)+'</div></div>';
    }
    const next=n<b.items.length?path(c,n+1):c<book.length?path(c+1,1):wb;
    return exerciseNav(c,n)+'<section class="card xr-q"><div class="hs-kicker">第 '+c+' 章　/　'+esc(b.title)+'</div><h1>'+esc(b.sections[q.s])+'</h1>'+
      '<div class="xr-prompt"><span>'+words(q.t)+'</span>'+sayBtn(q.t.replace(/_+/g,', '))+'</div>'+ui+
      '<div class="xr-foot">'+(n>1?link(path(c,n-1),'上一題'):'')+
      (wrong().length>(result(c,n)===0?1:0)?'<button class="btn" data-act="xr-errors">下一道錯題</button>':'')+link(next,n===b.items.length?(c===47?'回目錄':'下一章'):'下一題','btn pri')+'</div>'+
      '<div class="small muted">原題 '+q.n+'　'+link('workbook-p'+q.p,'第 '+q.p+' 頁','xr-origin')+'　點英文可查詞收藏</div></section>';
  }
  function submit(v){
    if(!session||session.id!==viewArg)return;
    const [,c,n]=viewArg.split('-').map(Number),q=book[c-1].items[n-1];
    if(!q.card&&!v.trim())return;
    const score=q.card?Number(v):+grade(q,v);
    remember(c,n,score,v);
    S.papers.last=viewArg;save();session=null;
    if(q.card&&n<book[c-1].items.length)go(href(path(c,n+1)).slice(1));
    else{
      renderKeep();
      document.querySelector('.xr-feedback')?.scrollIntoView({block:'nearest'});
    }
  }
  function groups(){
    const parts=[];
    index.forEach(([level,title,p])=>{
      if(level===1)parts.push({title,p,sub:[]});
      else parts.at(-1).sub.push([title,p]);
    });return parts;
  }
  function hullHome(){
    let chapters='',other='';
    groups().forEach(({title,p,sub})=>{
      const m=title.match(/^Chapter (\d+)\.\s*(.*)$/);
      if(!m){other+=link(hull+'-'+p,title,'xr-index-link');return}
      const exercise=sub.find(([t])=>/^practice questions/i.test(t));
      chapters+='<div class="xr-ch"><a href="'+href(hull+'-'+p)+'"><span class="xr-no">'+m[1].padStart(2,'0')+'</span><b>'+esc(m[2])+'</b><small>p. '+p+'</small></a>'+
        (sub.length?'<details><summary>Sections · '+sub.length+'</summary>'+sub.map(([t,p])=>link(hull+'-'+p,t+' · '+p,'xr-index-link')).join('')+'</details>':'')+
        (exercise?link(hull+'-'+exercise[1],'Practice questions','xr-practice'):'')+'</div>';
    });
    const p=openBook();
    return crumb([['Finance in English','lib-book'],['Derivatives']])+
      '<section class="card xr-intro"><div class="hs-kicker">JOHN C. HULL　/　11th edition</div><h1>Options, Futures, and Other Derivatives</h1><p>37 chapters · 882 PDF pages</p><div class="btns">'+
      link(hull+'-'+p,S.papers[hull]?'Resume · p. '+p:'Start Chapter 1','btn pri')+link(hull+'-1','Cover')+download(true)+'<button class="btn" data-act="hs-review">Review saved words</button></div></section>'+
      '<input class="xr-search" id="xr-search" placeholder="Search the textbook…" aria-label="Search the textbook" type="search" maxlength="90"><div id="xr-results"></div>'+
      '<div class="card xr-rows">'+chapters+'</div><details class="card"><summary>Front matter, glossary and indexes</summary>'+other+'</details>';
  }
  function pagePath(en,p){return (en?hull+'-':wb+'-p')+p}
  const textbook='Options, Futures, and Other Derivatives';
  const pageCount=882;
  const currentPage=()=>savedPos(hull,pageCount);
  const openBook=()=>S.papers[hull]?currentPage():25;
  const bookLink=p=>href(pagePath(true,p));
  function shelf(){
    const p=openBook();
    return '<a class="card hs-entry xr-shelf" lang="en" href="'+bookLink(p)+'">'+
      '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M8 3h18v25H8a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Zm-3 22a3 3 0 0 1 3-3h18M10 3v19m3-6 4-5 3 2 3-5"/></svg>'+
      '<span><b>'+textbook+'</b><small>John C. Hull · 11th edition · 882 pages · '+(S.papers[hull]?'Resume p. '+p:'Start reading')+'</small></span><strong>›</strong></a>';
  }
  function studyCard(){
    return '<section class="card hs-book xr-study" lang="en"><a class="hs-cover" href="'+bookLink(openBook())+'"><span>04</span><div><h2>'+textbook+'</h2><small>John C. Hull · 882 pages · '+(S.papers[hull]?'Resume p. '+currentPage():'Start reading')+'</small></div><b>›</b></a>'+
      '<a class="hs-index" href="'+href(hull)+'"><b>Contents &amp; search</b><small>37 chapters</small></a></section>';
  }
  let layout, layoutTask, original=false,forceText=false;
  function loadLayout(){
    if(!layoutTask)layoutTask=json('hull-reader').then(pages=>layout=pages).catch(err=>{layoutTask=null;throw err});
    return layoutTask;
  }
  function bookTools(p,scan){
    const arrow=(step,name,icon)=>p+step<1||p+step>pageCount?'<span></span>':
      '<a href="'+bookLink(p+step)+'" aria-label="'+name+'">'+STUDY.icon(icon)+'</a>';
    const mode=scan?'Reading text':'Original page';
    return '<nav class="hs-tools xr-toolbar" aria-label="Reading tools"><a href="#lib" aria-label="Library">'+STUDY.icon('back')+'<span>Library</span></a>'+
      '<a href="'+href(hull)+'" aria-label="Contents">'+STUDY.icon('list')+'<span>Contents</span></a>'+
      '<div class="hs-pick">'+arrow(-1,'Previous page','prev')+
      '<form id="xr-page"><input aria-label="PDF page" type="number" inputmode="numeric" min="1" max="'+pageCount+'" value="'+p+'" required> / '+pageCount+'<button aria-label="Go to page">↵</button></form>'+
      arrow(1,'Next page','next')+'</div>'+
      '<button data-act="xr-text" title="'+mode+'" aria-label="'+mode+'">'+STUDY.icon(scan?'text':'scan')+'<span>'+mode+'</span></button>'+
      '<button class="hs-aa" data-act="xr-settings" aria-label="Reading settings">Aa</button></nav>';
  }
  function bookSettings(){
    return '<h2 class="sec-h">Reading settings</h2><div class="hs-prefs"><b>Text size</b><div class="seg">'+
      ['small','medium','large'].map(k=>'<button data-act="hs-size" data-size="'+k+'" aria-pressed="'+(STUDY.size()===k)+'">'+k[0].toUpperCase()+k.slice(1)+'</button>').join('')+
      '</div><b>Chinese definitions on tap</b><div class="seg">'+
      [true,false].map(on=>'<button data-act="xr-chinese" data-on="'+on+'" aria-pressed="'+(hullChinese()===on)+'">'+(on?'On':'Off')+'</button>').join('')+
      '</div><p class="small muted">Tap a word to listen or save it. Use the speaker to hear a paragraph.</p>'+
      '<button class="btn pri" data-act="sheet-close">Done</button></div>';
  }
  function readerBlock(block,i,p,focus){
    const [kind,text]=block;
    if(kind==='img')return '<button class="xr-crop" data-act="xr-original" data-block="'+i+'" aria-label="View original page"><canvas></canvas></button>';
    if(kind==='h'&&p<829)return '<h2 class="hs-section">'+words(text)+'</h2>';
    const cls=kind==='b'?'hs-bullet':kind==='q'?'xr-task':'hs-prose';
    // Restore the compound split at a PDF line break.
    const paragraph=text.replace(/over-thecounter/gi,'over-the-counter').replace(/tranasaction/g,'transaction');
    const body=kind==='b'?paragraph.replace(/^•\s*/,''):paragraph;
    return '<p class="'+cls+'"><span>'+words(body,false,focus)+'</span> '+sayBtn(body)+'</p>';
  }
  const months=new Set('january february march april may june july august september october november december'.split(' '));
  function bookPage(p){
    if(p<1||p>pageCount)return hullHome();
    const part=groups().filter(g=>g.p<=p).pop();
    const chapter=part.title.match(/^Chapter (\d+)\.\s*(.*)$/);
    const title=chapter?chapter[2]:part.title;
    if(S.papers[hull]!==p){S.papers[hull]=p;save()}
    const blocks=layout?.[p-1];
    const fixed=blocks?.[0]?.[0]==='original';
    const scan=original||(fixed&&!forceText);
    const focus=READING_FOCUS.context(Object.keys(financeTerms).filter(k=>!months.has(k)),title);
    const pager=(step,label)=>p+step<1||p+step>pageCount?'<span></span>':link(pagePath(true,p+step),label);
    return bookTools(p,scan)+'<section class="card hs-reader xr-book" lang="en">'+
      '<header class="hs-heading"><div class="hs-kicker">Hull · '+(chapter?'Chapter '+chapter[1]+' · ':'')+'PDF '+p+' / '+pageCount+'</div>'+
      '<h1>'+words(title)+'</h1></header>'+
      (scan?'<div class="xr-tools"><button class="btn" data-act="xr-zoom">Zoom</button></div>':'')+
      (scan?'':READING_FOCUS.bar(true,true))+
      '<article id="xr-prose" class="hs-text" data-size="'+STUDY.size()+'"'+(scan?' hidden':'')+'>'+
      (!blocks?'<p role="status">Opening textbook…</p>':scan?'':fixed?'<p>'+words(blocks[0][1]||'This page is blank.',false,focus)+'</p>':blocks.map((b,i)=>readerBlock(b,i,p,focus)).join(''))+'</article>'+
      '<div id="xr-viewer" data-page="'+p+'" data-lang="en"'+(scan?'':' hidden')+'></div>'+
      '<div class="xr-foot">'+pager(-1,'Previous')+link(hull,'Contents')+pager(1,'Next')+'</div></section>'+
      '<details class="card xr-draft"><summary>Practice &amp; notes · p. '+p+'</summary><textarea id="xr-notes" aria-label="Page notes" placeholder="Notes are saved automatically" maxlength="3000" rows="6">'+esc(S.note['hull-'+p]||'')+'</textarea></details>'+
      '<div class="hs-end"><div class="hs-actions"><button class="btn pri" data-act="hs-review">Flashcards · '+STUDY.due().length+' due</button><button class="btn" data-act="hs-fav">Saved words</button></div>'+download(true)+'</div>';
  }
  function drawClips(canvas,viewport,p){
    const scale=viewport.scale;
    document.querySelectorAll('.xr-crop').forEach(button=>{
      const [,x,y,right,bottom]=layout[p-1][+button.dataset.block];
      const crop=button.querySelector('canvas');
      crop.width=Math.round((right-x)*scale);
      crop.height=Math.round((bottom-y)*scale);
      button.style.maxWidth=(right-x)*1.7+'px';
      crop.getContext('2d').drawImage(canvas,-Math.round(x*scale),-Math.round(y*scale));
    });
  }


  function workbookPage(p){
    if(!p||p>227)return dashboard();
    if(S.papers[wb]!==p){S.papers[wb]=p;save()}
    const prev=p===1?'':link(pagePath(false,p-1),'‹');
    const next=p===227?'':link(pagePath(false,p+1),'›');
    const nav='<div class="xr-paper-nav">'+link(wb,'練習冊','xr-return')+prev+
      '<form id="xr-page"><input type="number" inputmode="numeric" aria-label="原頁頁碼" value="'+p+'" min="1" max="227" required> / 227<button aria-label="跳頁">↵</button></form>'+next+'</div>';
    const chapter=book.findIndex(b=>b.items.some(q=>q.p===p||q.ap===p));
    return '<section class="xr-paper">'+nav+'<h1>練習冊原頁</h1>'+
      '<div class="xr-tools"><button class="btn" data-act="xr-zoom">放大</button>'+
      (chapter>=0?link(path(chapter+1,first(chapter+1,book[chapter])),'線上作答'):'')+
      download(false)+'</div><p class="small muted">點英文單詞可朗讀或收藏。</p>'+
      '<div id="xr-viewer" data-page="'+p+'" data-lang="zh"></div>'+
      '<div class="xr-foot">'+prev+link(wb,'練習冊')+next+'</div></section>';
  }
  function viewPage(s){
    if(session?.id!==s)session=null;
    if(!book){
      if(!failed)load();
      return '<section class="card"><p role="status">'+(failed?(isBookView()?'Unable to load.':'未能讀取資料。'):(isBookView()?'Loading…':'正在載入…'))+'</p>'+(failed?'<button class="btn" data-act="xr-load">↻</button>':'')+'</section>';
    }
    if(s===wb)return dashboard();
    if(s===hull)return hullHome();
    if(s.startsWith(hull+'-'))return bookPage(+s.split('-')[2]);
    if(s.startsWith(wb+'-p'))return workbookPage(+s.slice(10));
    return question(...s.split('-').slice(1).map(Number));
  }
  let engine,documentTask,opened,observer;
  async function pdfDocument(en){
    if(!engine){
      engine=await import(new URL('./course/pdfjs/pdf.js',document.baseURI).href);
      engine.GlobalWorkerOptions.workerSrc=new URL('./course/pdfjs/pdf.worker.js',document.baseURI).href;
    }
    if(!documentTask||opened!==en){
      if(documentTask)documentTask.then(doc=>doc.destroy()).catch(()=>{});
      opened=en;
      documentTask=(async()=>{
        const response=await fetch(folder+(en?'derivatives':'workbook')+'.pdf');
        if(!response.ok)throw Error('PDF');
        const data=new Uint8Array(await response.arrayBuffer());
        return engine.getDocument({data,isEvalSupported:false,enableXfa:false,useSystemFonts:false}).promise;
      })();
    }
    return documentTask;
  }
  async function mount(){
    observer?.disconnect();
    const root=$('xr-viewer');
    zoom=1;
    if(!root){original=false;forceText=false;return}
    const en=root.dataset.lang==='en',p=+root.dataset.page;
    if(en&&!layout&&!original){
      try{
        await loadLayout();
        if(root.isConnected){render();UIM.restoreScroll()}
      }catch{
        if(root.isConnected)$('xr-prose').innerHTML='<button class="btn" data-act="xr-reload">Retry loading text</button> <button class="btn" data-act="xr-original">Open original</button>';
      }
      return;
    }
    if(root.hidden&&!document.querySelector('.xr-crop'))return;
    root.innerHTML='<p role="status">'+(en?'Opening PDF…':'正在載入原頁…')+'</p>';
    try{
      const doc=await pdfDocument(en);
      if(!root.isConnected)return;
      const page=await doc.getPage(p);
      if(!root.isConnected)return;
      const viewport=page.getViewport({scale:2.5}),canvas=document.createElement('canvas');
      canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);
      await page.render({canvasContext:canvas.getContext('2d'),viewport}).promise;
      if(!root.isConnected)return;
      if(root.hidden){
        drawClips(canvas,viewport,p);
        root.dataset.ready='1';
        page.cleanup();
        return;
      }
      const layer=document.createElement('div'),frame=document.createElement('div');
      layer.className='xr-layer';frame.className='xr-frame';
      layer.style.setProperty('--scale-factor','2.5');
      frame.append(canvas,layer);root.replaceChildren(frame);
      function fit(){
        if(!root.isConnected||root.hidden)return;
        const width=root.clientWidth*zoom;
        frame.style.width=width+'px';frame.style.height=width*viewport.height/viewport.width+'px';
        layer.style.transform='scale('+width/viewport.width+')';
      }
      fit();
      observer=new ResizeObserver(()=>requestAnimationFrame(fit));
      observer.observe(root);
      const text=await page.getTextContent();
      const textLayer=new engine.TextLayer({container:layer,viewport,textContentSource:text});
      await textLayer.render();
      if(!root.isConnected)return;
      const runs=text.items.filter(item=>item.str);
      const spans=textLayer.textDivs.filter(span=>span.textContent);
      // Match the printed line width even when the browser substitutes a different font.
      const targets=[];
      spans.forEach((span,i)=>{
        if(!/[a-z]/i.test(span.textContent))return;
        const run=runs[i];
        if(run?.str===span.textContent&&run.width>0&&!span.style.transform.includes('rotate')){
          targets.push([span,run.width*viewport.scale]);
        }
        span.innerHTML=words(span.textContent,true);
      });
      const widths=targets.map(([span])=>span.offsetWidth);
      targets.forEach(([span,width],i)=>{
        if(widths[i])span.style.transform='scaleX('+width/widths[i]+')';
      });
      root.dataset.ready='1';page.cleanup();
    }catch(e){
      if(!root.isConnected)return;
      console.warn('PDF render failed',e);documentTask=null;
      if(root.hidden){
        document.querySelectorAll('.xr-crop').forEach(el=>{el.textContent='Retry loading original';el.dataset.act='xr-reload'});
        return;
      }
      root.innerHTML='<p role="alert">'+(en?'Could not load this page. Try again or open the original PDF.':'未能載入，請重試或查看原 PDF。')+'</p><button data-act="xr-reload" class="btn">↻</button>';
    }
  }
  async function getReading(){
    if(!reading)reading=json('hull-text').catch(err=>{reading=null;throw err});
    return reading;
  }
  async function search(el){
    const q=el.value.trim().toLowerCase(),out=$('xr-results');
    out.innerHTML='';
    if(!q)return;
    try{
      const pages=await getReading();if(!el.isConnected||el.value.trim().toLowerCase()!==q)return;
      const found=[];
      pages.forEach((blocks,j)=>{
        const s=blocks.find(x=>x.toLowerCase().includes(q));if(!s)return;
        const i=s.toLowerCase().indexOf(q);
        found.push(link(pagePath(true,j+1),'p. '+(j+1)+' · '+s.slice(Math.max(0,i-35),i+q.length+65),'xr-index-link'));
      });
      out.innerHTML='<p>'+found.length+' matching pages</p>'+found.join('');
    }catch{out.textContent='Search needs a connection on first use.'}
  }
  function action(a,el){
    switch(a){
      case 'xr-load':failed=false;render();break;
      case 'xr-reload':renderKeep();break;
      case 'xr-word':tap(el);break;
      case 'xr-choose':case 'xr-rate':submit(el.dataset.value);break;
      case 'xr-retry':session={id:viewArg,retry:true};renderKeep();break;
      case 'xr-flip':session.flip=true;renderKeep();break;
      case 'xr-errors':{
        const list=wrong(),next=list[(list.indexOf(viewArg)+1)%list.length];if(!next)return;
        session={id:next,retry:true};go(href(next).slice(1));break;
      }
      case 'xr-zoom':{
        const root=$('xr-viewer');
        zoom=zoom===1?1.65:zoom<2?2.4:1;
        el.textContent=(isBookView()?'Zoom ':'縮放 ')+Math.round(100*zoom)+'%';
        const frame=root.firstElementChild;
        if(frame?.classList.contains('xr-frame')){
          const layer=frame.querySelector('.xr-layer'),width=root.clientWidth*zoom;
          frame.style.width=width+'px';frame.style.height=width*frame.querySelector('canvas').height/frame.querySelector('canvas').width+'px';
          layer.style.transform='scale('+width/frame.querySelector('canvas').width+')';
          root.scrollLeft=width*.12;
        }
        break;
      }
      case 'xr-settings':openSheet(bookSettings);break;
      case 'xr-chinese':
        S.set.hullChinese=el.dataset.on==='true';
        save();refreshSheet();break;
      case 'xr-original':case 'xr-text':{
        original=a==='xr-original'||$('xr-viewer').hidden;
        forceText=!original;
        renderKeep();
        document.querySelector('.xr-toolbar')?.scrollIntoView({block:'start'});
        break;
      }
    }
  }
  let timer;
  document.addEventListener('input',e=>{
    const el=e.target;
    if(el.id==='xr-notes'){S.note['hull-'+$('xr-viewer').dataset.page]=el.value;save()}
    if(el.id==='xr-search'){clearTimeout(timer);timer=setTimeout(()=>search(el),180)}
    if(el.closest?.('#xr-answer')&&session)session.draft=el.value;
  });
  document.addEventListener('change',e=>{if(e.target.matches('[data-xr-jump]'))location.hash=href(e.target.value)});
  document.addEventListener('submit',e=>{
    if(e.target.id==='xr-answer'){e.preventDefault();submit(e.target.querySelector('input').value.trim())}
    if(e.target.id==='xr-page'){e.preventDefault();location.hash=href(pagePath(isBookView(),Number(e.target.querySelector('input').value)))}
  });
  return {matches,viewPage,action,mount,origin,sync,grade,shelf,studyCard,getReading,hullChinese,hullMeaning};
})();
