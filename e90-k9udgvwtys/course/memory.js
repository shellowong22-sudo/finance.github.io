'use strict';
// Store calendar days for overnight reviews, a timestamp for the short retry.
const MEMORY=(()=>{
  const intervals=[3,7,15,30,60,90];
  function schedule(c,g,now=Date.now()){
    const today=dnum(new Date(now));
    const streak=Math.min(6,(c?.b||0)+1);
    const stage=Math.min(5,Math.max((c?.stage??((c?.b||0)-1))+1,g===4?1:0));
    if(g===1)return {b:0,d:dnum(new Date(now+600000)),at:now+600000,g};
    if(g===2)return {b:0,d:today+1,g};
    return {b:streak,d:today+intervals[stage],stage,g};
  }
  const ready=(c,today=dnum(),now=Date.now())=>!c||c.d<today||(c.d===today&&(!c.at||c.at<=now));
  const seen=c=>!!(c?.g||c?.b||c?.legacyReview);
  const mastered=c=>c?.b>=3;
  const when=(c,t=dnum())=>ready(c,t)?'到期':c.at?Math.max(1,Math.ceil((c.at-Date.now())/60000))+' 分鐘後':c.d===t+1?'明天':(c.d-t)+' 日後';
  function grade(k,g){
    const old=S.srs[k];
    if(!ready(old))return;
    S.srs[k]=schedule(old,g);
    S.log[dkey()]=1;
  }
  function cardMeta(source){
    const last=FC.last?'<span class="ml-last" role="status">上個詞 · '+esc(FC.last)+'</span>':'';
    return '<div class="ml-meta small muted"><span>'+(FC.i+1)+' / '+FC.keys.length+esc(source)+'</span>'+last+'</div>';
  }
  const names=['核心','重點','識別'];
  const tips=['能聽、能拼，也能用在對話中','記住意思和常用搭配','讀到時能認出意思'];
  const groups=new Map(),selected=new Map();
  let filter=null;
  function levels(n){
    if(!groups.has(n)){
      const bank=COURSE_LEXICON.words(n);
      // Collocations are a teaching unit. Do not count multiword phrases as extra dictionary headwords.
      let themes=dailyThemes(n);
      if(typeOf(n)!=='lesson'){
        const units=srcDays(n).map(d=>L[d+(n%2?0:1)].themes);
        const take=typeOf(n)==='test'?6:10;
        themes=Array.from({length:take},(_,j)=>{
          const list=units[Math.floor(j*units.length/take)];
          return list[(n+j*3)%Math.min(12,list.length)];
        });
      }
      const focus=themes.slice(0,15).map(w=>{
        const k=w.k||w.en.toLowerCase(),lex=COURSE_LEXICON.find(w.en);
        const focus={...w,k,day:n,ipa:w.ipa||ipaOf(w.en)||lex?.ipa,alias:lex?.alias,topic:true};
        return focus;
      });
      const chosen=new Set(focus.map(w=>w.en.toLowerCase()));
      const rest=bank.filter(w=>!chosen.has(w.k));
      groups.set(n,[focus,rest.slice(0,20),rest.slice(20)]);
    }
    return groups.get(n);
  }
  const current=n=>selected.get(n)??0;
  const focusWord=(n,k)=>n&&filter!==-1?levels(n)[0].find(w=>w.k===k):null;
  function plan(n,group=filter,info=dueInfo(),method=mode){
    const words=group===-1?COURSE_LEXICON.words(n):group===null?levels(n).flat():levels(n)[group];
    const due=group===null?info.due.slice(0,5):[];
    const today=dnum();
    const available=words.filter(w=>wordReady(w.k,today)).map(w=>w.k);
    const ordered=[...new Set([...due,...available])];
    // Untranslated personal notes stay in the review deck, outside automatic marking.
    const eligible=[];
    for(const k of ordered){
      if(eligible.length===15)break;
      if(!method){eligible.push(k);continue}
      const w=flashcardWord(k);
      if(!w?.en)continue;
      if(method===4?blank(w):method===3||w.zh)eligible.push(k);
    }
    return eligible;
  }
  function selectWord(w){
    selected.set(w.day,levels(w.day).findIndex(xs=>xs.some(x=>x.k===w.k)));
  }
  function aid(w){
    const k=w.en.toLowerCase();
    if(!PARTS)PARTS=buildParts();
    const part=PARTS[k],links=phrases().filter(r=>r[1].toLowerCase().split(/\s+/).includes(k)).slice(0,3);
    const extra=notes[k];
    let body=extra?'<p>'+esc(extra[0])+'</p><p lang="en">'+esc(extra[1])+'</p>':'';
    body+=compareUsage(w);
    if(part?.eq.length)body+=chips(part.eq[0].b);
    if(part?.fam)body+='<p>'+esc(part.fam)+'</p>';
    for(const r of links)body+='<p><b lang="en">'+esc(r[1])+'</b> · '+esc(r[2])+'<br>'+esc(r[5])+'</p>';
    return body?'<details class="ml-aid"><summary>記憶與搭配</summary>'+body+'</details>':'';
  }
  const notes={
    exposure:['expose 是使事物暴露。談風險時，exposure 是可能受影響的部分，to 後面接風險來源。','reduce exposure to currency risk · credit exposure'],
    risk:['risk 指風險，risky 形容有風險。承擔用 take，降低用 reduce。','take a risk · reduce risk · risk of default'],
    interest:['interest in 表示興趣，interest on 表示某筆款項的利息。','interest in banking · interest on a loan'],
    return:['return 可以指回來，也可以指投資帶來的回報。on 後接投入的資金或資產。','return on equity · annual return'],
    work:['in 接行業，for 接僱主，as 接職位。','work in finance · work for a bank · work as an analyst'],
    finance:['finance 指金融或提供資金，financial 是形容詞。','work in finance · financial statements'],
    capital:['capital 可指資本或首都。籌集資本用 raise。','raise capital · working capital'],
    rate:['rate 指比率或價格，ratio 用來比較兩個量。','exchange rate · interest rate · debt-to-equity ratio'],
    balance:['available balance 是可用結餘，outstanding balance 是還未付清的金額。','check your balance · pay the outstanding balance'],
    drug:['在藥房可以用 medicine 泛指藥物。prescription 是醫生處方，prescription drug 是處方藥。','a prescription drug · an over-the-counter medicine'],
    dealer:['談報價時，dealer 是交易員。two-way quote 同時列出買入價和賣出價。','ask the dealer for a quote · a car dealer'],
    schedule:['先講原本安排，再用 for 提出新時間。by 表示最遲完成的時間。','reschedule a meeting for Friday · send the schedule by noon'],
    reschedule:['用 for 接新時間。說明前後兩個時間時，可用 from … to …。','reschedule our call from Monday to Wednesday'],
    charge:['銀行收費用 charge，客戶付費用 pay。','charge a fee · pay a fee'],
    yield:['yield 作名詞可指收益率，作動詞可指產生。','bond yield · yield a return'],
    profit:['profit 是扣除成本後的利潤。profitable 形容有盈利的業務。','net profit · profit margin'],
    revenue:['revenue 是收入，profit 是扣除成本費用後的利潤。','annual revenue · revenue growth'],
    borrow:['borrow 是借入，lend 是借出。把自己放在資金流向的起點或終點。','borrow from a bank · lend to a client'],
    lend:['錢從貸方流向借方。lend 後可直接接人。','lend a client money · lend money to a client'],
    asset:['asset 指有價值的資源，liability 在資產負債表中是負債。','current assets · asset management'],
    loss:['lose 是動詞，loss 是名詞。複數寫成 losses。','report a loss · cut losses'],
    cash:['cash 常作不可數名詞。inflow 流入，outflow 流出。','cash flow · cash inflow · pay in cash'],
    increase:['by 後接增加的幅度，to 後接增加後的水平。','increase by 5% · increase to $105'],
    approve:['approve a loan 是正式批准，approve of 是贊同。','approve an application · approve of a plan']
  };
  const phrases=()=>typeof USAGE_COLLOCATIONS==='undefined'?[]:USAGE_COLLOCATIONS;
  function extraExample(n,w){
    if(!w.topic)return '';
    const other=COURSE_LEXICON.find(w.k);
    if(!other?.ex||other.k!==w.k||other.day!==n||other.ex===w.ex)return '';
    return '<details class="ml-alternate"'+vocabDetailsAttrs('example-'+n+'-'+esc(w.k))+'><summary>萬詞詞庫 · 另一個例句</summary>'+wordExample(other,false)+'</details>';
  }
  function wordList(n){
    const i=current(n),group=levels(n)[i];
    return '<div id="lexicon-'+n+'"><div class="ml-levels" role="group" aria-label="單詞層級">'+levels(n).map((xs,j)=>
      '<button data-act="ml-level" data-day="'+n+'" data-id="'+j+'" aria-pressed="'+(i===j)+'">'+(j===0&&typeOf(n)!=='lesson'?'重溫':names[j])+' <b>'+xs.length+'</b></button>').join('')+
      '</div><div class="ml-line"><small>'+(i?tips[i]:typeOf(n)==='lesson'?'先練核心 '+group.length+' 個，其他兩組選學':'先聽例句，再遮住中文說一次')+'</small><button data-act="ml-start" data-day="'+n+'" class="ml-link">練本組 ›</button></div>'+
      '<div class="wlist'+(S.set.hidezh?' hidezh':'')+'">'+group.map(w=>
      '<div class="wrow" id="lex-word-'+esc(w.k)+'" tabindex="-1"><div class="txt"><div class="en"><span lang="en">'+esc(w.en)+'</span>'+
      (w.ipa?'<span class="ipa">/'+esc(w.ipa)+'/</span>':'')+'</div><div class="zh">'+esc(w.zh)+(w.alias?' · '+esc(w.alias):'')+'</div></div>'+
      '<div class="acts">'+sayBtn(w.en)+favBtn(w.en,w.zh,w.k,!!w.rank)+'</div>'+wordExample(w,!!w.topic)+extraExample(n,w)+aid(w)+'</div>').join('')+'</div>'+
      '<p class="lex-sources">萬詞分組 '+COURSE_LEXICON.words(n).length+' 詞 · 核心搭配另計 · <a href="course/lexicon-examples-LICENSE.txt" target="_blank" rel="noopener noreferrer">例句來源與授權</a></p></div>';
  }
  function daily(n,topics,hide){
    const words=levels(n)[0],info=dueInfo(),due=info.due.length;
    const count=words.filter(w=>seen(S.srs[w.k])).length,master=words.filter(w=>mastered(S.srs[w.k])).length;
    const next=plan(n,0,info,0).length;
    return '<section class="card ml-daily" id="words"><div class="ml-line"><h2>今日單詞</h2><span class="ml-count">核心已練 <b>'+count+'</b> / '+words.length+' 詞</span></div>'+
      '<div class="course-progress"><progress aria-label="今日已練" value="'+count+'" max="'+words.length+'"></progress></div>'+
      '<div class="ml-line"><small>核心掌握 '+master+' · 到期 '+due+' 詞</small>'+
      '<button class="btn pri" data-act="ml-core" data-day="'+n+'">'+(next?(typeOf(n)==='lesson'?'練核心 ':'重溫 ')+next:'複習與擴展')+' ›</button></div>'+
      '<div class="ml-line ml-tools"><button class="ml-link" data-act="ml-modes" data-day="'+n+'">切換練法</button><button class="ml-link" data-act="lex-say-day" data-day="'+n+'">'+ICON.play+' 朗讀本組</button>'+hide+'</div>'+
      wordList(n)+topics+'</section>';
  }
  const modes=['英 → 中','中 → 英','聽音辨義','聽音拼寫','例句填空','固定搭配'];
  let mode=0,quiz=null;
  function menu(n){
    return '<h3>選擇練習方式</h3><p class="small muted">第 '+n+' 天 · 單詞先練到期，再學新詞。搭配另用職場例句。</p><div class="ml-menu">'+modes.map((m,i)=>
      '<button class="btn" data-act="ml-mode" data-id="'+i+'" data-day="'+n+'">'+m+'</button>').join('')+'</div>'+
      '<p class="small muted">英中閃卡可自行評級。其餘單詞練習會核對答案，答對才可選「認識」或「熟練」。</p>';
  }
  function start(n,i=0,level=null){
    mode=i;filter=level;quiz=null;
    PR.src='lexicon';PR.tab='cards';PR.day=n;FC=null;
    if(view==='practice'){render();window.scrollTo(0,0)}else go('practice');
  }
  function header(n){
    return '<div class="ml-line ml-hd"><button class="ml-link" data-act="lex-return" data-day="'+n+'">‹ 第 '+n+' 天'+(filter===null?'單詞':filter===-1?' · 萬詞詞庫':' · '+names[filter])+'</button>'+
      '<button class="ml-link" data-act="ml-modes" data-day="'+n+'">'+modes[mode]+' ﹀</button></div>';
  }
  function gradeButtons(k,wrong=false){
    return '<div class="grade ml-grade">'+['不認識','模糊','認識','熟練'].map((label,i)=>
      '<button class="btn b'+(i+1)+'" data-act="cards-grade" data-g="'+(i+1)+'"'+(wrong&&i>1?' disabled':'')+'>'+label+'<small>'+when(schedule(S.srs[k],i+1))+'</small></button>').join('')+'</div>';
  }
  function blank(w){
    if(!w.ex||!w.en)return null;
    const k=w.en.toLowerCase();
    for(const form of [w.answerForm,k,w.alias,k+'s',k+'es',k+'d',k+'ed',k+'ing'].filter(Boolean)){
      const re=new RegExp('(^|[^a-z])('+form.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')(?=$|[^a-z])','ig');
      if(re.test(w.ex))return {sentence:w.ex.replace(re,'$1____'),form};
    }
    return null;
  }
  const norm=s=>s.trim().toLowerCase().replace(/[‘’]/g,"'").replace(/[‐‑–]/g,'-').replace(/(?:\.{3}|…)/g,'…').replace(/\s+/g,' ');
  function inputBox(){
    return '<div class="ml-answer"><input id="ml-input" type="text" aria-label="英文答案" placeholder="輸入英文" maxlength="100" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false"><button class="btn pri" data-act="ml-check">核對</button></div>';
  }
  function exercise(w,k){
    if(quiz?.key!==k||quiz.round!==FC){
      const cloze=blank(w);
      quiz={key:k,round:FC,cloze,options:[],result:null};
      if(mode===2){
        const options=new Set([w.zh]);
        for(const x of shuffle(COURSE_LEXICON.words(PR.day))){
          if(x.zh&&x.en.toLowerCase()!==w.en.toLowerCase())options.add(x.zh);
          if(options.size===3)break;
        }
        quiz.options=shuffle([...options]);
      }
    }
    const q=quiz,listening=mode===2||mode===3,form=mode===4&&q.cloze?q.cloze.form:w.en;
    const prompt=listening?(mode===2?sensePrompt({...w,k}):'')+'<div class="ml-listen"><button class="btn pri" data-say="'+esc(w.en)+'">'+ICON.spk+' 播放單詞</button>'+sayBtn(w.en,true)+'</div>':
      '<div class="ml-clue">'+(mode===4&&q.cloze?esc(q.cloze.sentence):esc(w.zh))+'</div>'+
      '<p class="small muted">'+(mode===4&&q.cloze?esc(w.zh)+' · ':'')+'首字母 '+esc(form[0])+' · '+form.length+' 個字元</p>';
    return cardMeta(' · '+modes[mode])+'<div class="flash">'+prompt+
      (mode===2?'<div class="ml-opts">'+q.options.map((o,i)=>'<button class="btn" data-act="ml-check" data-id="'+i+'">'+esc(o)+'</button>').join('')+'</div>':inputBox())+
      '<button class="ml-link" data-act="ml-skip">想不起來，查看答案</button></div>';
  }
  function feedback(){
    if(!quiz||quiz.round!==FC||quiz.key!==FC.keys[FC.i])return '';
    return '<div class="ml-result '+(quiz.result?'pass':'fail')+'" role="status">'+(quiz.result?'答對了':quiz.answer?'你的答案是 '+esc(quiz.answer):'先記住正確答案，下次再試')+(mode===4&&quiz.cloze?' · 原句用 '+esc(quiz.cloze.form):'')+'</div>';
  }
  function check(ds,skip){
    if(!quiz||quiz.round!==FC||FC.show||quiz.key!==FC.keys[FC.i])return;
    const w=flashcardWord(quiz.key);
    const answer=skip?'':mode===2?quiz.options[+ds.id]:$('ml-input')?.value.trim();
    if(!skip&&!answer){$('ml-input')?.focus();return}
    quiz.answer=answer;
    const acceptable=mode===4&&quiz.cloze&&!([w.en,w.alias].filter(Boolean).map(norm).includes(norm(quiz.cloze.form)))?[quiz.cloze.form]:[w.en,w.alias];
    quiz.result=!!answer&&(mode===2?answer===w.zh:acceptable.filter(Boolean).map(norm).includes(norm(answer)));
    FC.show=true;
    if(!quiz.result){
      grade(quiz.key,1);pgCard(PR.day);save();
    }
    TTS.speak(w.en,{quiet:true});render();
  }
  function retryGrade(k,g){
    if(quiz?.round===FC&&quiz.key===k&&quiz.result===false){
      if(g===2)S.srs[k]=schedule(null,2);
      return true;
    }
    return false;
  }
  // Phrase practice uses the authored bilingual collocations, never random adjacent words.
  let phraseRound=null;
  function phraseStart(n){
    const data=phrases(),words=new Set(levels(n).flat().map(w=>w.en.toLowerCase()));
    const score=i=>data[i][1].split(' ').filter(x=>x.length>2&&words.has(x)).length;
    const order=shuffle(data.map((_,i)=>i)).sort((a,b)=>score(b)-score(a));
    const queue=order.filter(i=>ready(S.phraseReview[i])).sort((a,b)=>Number(!!S.phraseReview[b])-Number(!!S.phraseReview[a])).slice(0,5);
    phraseRound={queue,n,index:0,correct:0,choice:null};
    openSheet(phraseCard);
  }
  function phraseCard(){
    const r=phraseRound,i=r.queue[r.index];
    if(i===undefined)return '<h3>職場搭配</h3><p>'+(r.queue.length?'本輪答對 '+r.correct+' / '+r.queue.length+' 題。':'暫無到期搭配。')+'</p><button class="btn" data-act="sheet-close">完成</button>';
    const data=phrases(),item=data[i];
    if(!r.options)r.options=shuffle([i,...shuffle(data.map((_,j)=>j).filter(j=>j!==i&&data[j][1]!==item[1])).slice(0,2)]);
    const done=r.choice!==null;
    return '<h3>職場搭配 · '+(r.index+1)+' / '+r.queue.length+'</h3><p>'+esc(item[2])+'</p><div class="ml-opts">'+r.options.map(j=>
      '<button class="btn '+(done?(j===i?'ml-good':j===r.choice?'ml-bad':''):'')+'" data-act="ml-phrase" data-id="'+j+'"'+(done?' disabled':'')+'>'+esc(data[j][1])+'</button>').join('')+'</div>'+
      (done?'<div class="ml-explain"><b>'+(r.choice===i?'答對了':'正確搭配為 '+esc(item[1]))+'</b><p>'+esc(item[5])+'</p>'+rowSent({en:item[3],zh:item[4]})+'</div><button class="btn pri" data-act="ml-next">繼續 ›</button>':'');
  }
  function action(a,ds,n){
    switch(a){
      case 'ml-level':selected.set(n,+ds.id);rerenderCard('lexicon-'+n,()=>wordList(n));break;
      case 'ml-bank':start(n,0,-1);break;
      case 'ml-core':start(n,0,plan(n,0).length?0:null);break;
      case 'ml-start':start(n,0,current(n));break;
      case 'ml-modes':openSheet(()=>menu(n));break;
      case 'ml-mode':closeSheet();if(+ds.id===5)phraseStart(n);else start(n,+ds.id,view==='practice'&&PR.src==='lexicon'&&PR.day===n?filter:null);break;
      case 'ml-check':case 'ml-skip':check(ds,a==='ml-skip');break;
      case 'ml-phrase':{
        const r=phraseRound,i=r.queue[r.index];if(r.choice!==null||!r.options.includes(+ds.id))break;
        r.choice=+ds.id;const ok=r.choice===i;
        if(ok)r.correct++;
        S.phraseReview[i]=schedule(S.phraseReview[i],ok?3:1);S.log[dkey()]=1;save();refreshSheet();break;
      }
      case 'ml-next':phraseRound.index++;phraseRound.choice=null;phraseRound.options=null;refreshSheet();break;
    }
  }
  document.addEventListener('keydown',e=>{
    if(e.target.id==='ml-input'&&e.key==='Enter'&&!e.isComposing){e.preventDefault();check({},false)}
  });
  return {focusWord,cardMeta,blank,daily,wordList,levels,current,selectWord,plan,schedule,ready,seen,mastered,when,grade,gradeButtons,action,start,header,exercise,feedback,retryGrade,aid,
    wrong:()=>quiz?.round===FC&&quiz.key===FC.keys[FC.i]&&quiz.result===false,
    testing:()=>PR.src==='lexicon'&&mode>0,
    reset:()=>{filter=null;mode=0;quiz=null}};
})();
