'use strict';
const GRAMMAR_LAB=(()=>{
  // Each row pairs a visual pattern with a workplace decision and an editing task.
  const tenses=[
    ['一般現在','review / reviews','We review limits every June.','每年六月例行審查，不指某一次。','reviews|reviewed|are reviewing','Our manager ___ the limits every June as a standing policy.'],
    ['現在進行','am / is / are + doing','We are reviewing the file now.','目前正在處理，尚未完成。','are reviewing|have reviewed|will review','Please wait. We ___ the file right now.'],
    ['現在完成','have / has + done','We have approved three loans so far.','統計截至目前的結果。','have approved|will approve|approve','So far this week, we ___ three loans.'],
    ['現在完成進行','have / has been + doing','We have been checking trades since nine.','從九時延續至今，強調過程。','have been checking|are checking|will check','We ___ trades since nine and are still busy.'],
    ['一般過去','動詞原形 + ed','We checked the report yesterday.','yesterday 指已結束的時間。check 是規則動詞，過去式加 -ed。','checked|check|checking','We ___ the report yesterday.'],
    ['過去進行','was / were + doing','I was checking the figures when you called.','來電時，核數這件事正在進行。','was checking|have checked|will check','When you called yesterday, I ___ the figures.'],
    ['過去完成','had + done','The client had left before I arrived.','到達作為過去的參照點，離開更早。','had left|has left|will leave','By the time I arrived yesterday, the client ___.'],
    ['過去完成進行','had been + doing','We had been waiting for an hour when the call began.','從過去的一點持續到另一點。','had been waiting|have waited|are waiting','When the call began yesterday, we ___ for an hour.'],
    ['一般將來','will + do','I will call you back at four.','此刻作出的承諾。','will call|called|have called','I promise I ___ you back tomorrow.'],
    ['將來進行','will be + doing','At ten tomorrow I will be meeting a client.','想像明天十時正在進行的事。','will be meeting|was meeting|have met','At ten tomorrow, I ___ a client.'],
    ['將來完成','will have + done','By Friday we will have closed the accounts.','站在未來截止點回看成果。','will have closed|had closed|were closing','By next Friday we ___ the accounts.'],
    ['將來完成進行','will have been + doing','By June I will have been working here for a year.','到未來某時，工作持續的總時長。','will have been working|was working|had been working','By next June I ___ here for a year.'],
    ['過去將來','would + do','She said she would call the next day.','從過去的說話時間看之後的行動。','would call|would called|would calling','She said she ___ me the next day.'],
    ['過去將來進行','would be + doing','He said he would be travelling during the meeting.','當時預期在開會那段時間會在旅途上。','would be travelling|would travelling|would be travel','He said he ___ during the meeting.'],
    ['過去將來完成','would have + done','She expected that we would have finished by noon.','從過去預計，到了中午已完成。','would have finished|would have finish|would had finished','She expected we ___ by noon.'],
    ['過去將來完成進行','would have been + doing','He said that by May he would have been working here for a year.','當時預計到五月會做滿一年。這種組合較少見。','would have been working|would have been work|would been working','He said that by May he ___ here for a year.']
  ];
  const topics=[
    ['冠詞怎樣選','泛指一個 → a / an|指定那一個 → the|泛指一類 → 複數或不可數名詞免冠詞','I have an account. The account is active.','首次介紹用 an，因為 account 以元音音素開頭。第二句指剛才那個戶口。對照 Banks manage risk，兩個名詞都泛指。','the|a|an','I received a form. Please sign ___ form I just sent you.'],
    ['介詞的時間範圍','at · 時刻|on · 日子|in · 月份或年份','We meet at nine on Mondays in April.','把月份想成框，每個星期一是框內的一格，九時是格內的一點。by Friday 是最遲星期五，until Friday 是一直持續到星期五。','by|until|since','Please submit the signed form ___ Friday at the latest.'],
    ['位置與方向','at · 地點|in · 範圍|to · 方向','I work at a bank in Central and report to the head of risk.','at 把銀行當作工作地點，in 表示在中環範圍內，report to 接匯報對象。固定搭配要整組記。','to|at|for','I report directly ___ the chief financial officer.'],
    ['非謂語動詞','to do · 目的|doing · 活動|done · 被動','To reduce risk, we stopped buying bonds issued by the firm.','To reduce 交代目的，stopped buying 表示停止買入。issued by 修飾 bonds，債券是被發行的。stop to check 則是停下來去核對。','reviewing|to review|reviewed','The team finished ___ the file before lunch.'],
    ['名詞從句','主句|whether + 主語|動詞','Could you confirm whether the funds have arrived?','把整條問題當作 confirm 的受詞。內層用陳述語序。直接問才用 Have the funds arrived?','the funds have arrived|have the funds arrived|arrived the funds have','Please check whether ___.'],
    ['定語從句','名詞|that / which / who|補充或限定','The report that you sent explains the gap.','主幹是 The report explains the gap。that you sent 限定是哪一份報告。逗號後的非限定從句用 which，不用 that。','which|that|what','Our annual report, ___ came out in May, includes the figures.'],
    ['狀語從句','讓步 · although|主句 · 結果|原因 · because','Although sales rose, profit fell because costs increased.','先給出與預期相反的背景，再交代結果和原因。although 後接完整句，despite 後接名詞或動名詞。','Although|Despite|Because of','___ sales rose, profit fell.'],
    ['假設與過去反事實','if + had done|過去條件未發生|would have + done','If we had checked the file, we would have noticed the error.','過去未檢查，所以未發現。兩個動作都在過去。把較早的檢查放進 if 從句，把沒有實現的結果放進主句。','had checked|would check|check','If we ___ yesterday, we would have seen the error.'],
    ['倒裝與強調','Only after + 事件|助動詞 + 主語|動詞原形','Only after the audit did we identify the gap.','Only after 放句首，主句用 did we identify。強調時間也可寫 It was after the audit that we identified the gap.','did we release|we released|did we released','Only after approval ___ the payment.'],
    ['研報長句拆解','背景 · Although rates fell|主幹 · demand remained weak|原因 · because ...','Although rates fell, demand for loans that require collateral remained weak because firms delayed expansion.','先找 demand remained weak。for loans 說明哪種需求，that require collateral 限定需抵押的貸款。最後才補回利率下跌和企業延遲擴張。','demand remained weak|rates fell|firms delayed expansion','Which clause states the main finding? ___'],
    ['數字與幅度','from 4% · 起點|to 5% · 終點|by 1 percentage point · 差額','The rate rose from 4% to 5%, an increase of one percentage point.','5% 減 4% 為一個百分點。相對升幅為 (5 − 4) ÷ 4，即 25%。指出比較基準才能避免誤解。','one percentage point|one per cent|five percentage points','The rate rose from 4% to 5%. It rose by ___.'],
    ['被動語態與責任','受事者|be + 過去分詞|by + 執行人','The request is reviewed by the credit team.','更新進度時將 request 放前面。分配責任時可改成 The credit team reviews the request.','is reviewed|is review|reviews','The request ___ by our team every June.'],
    ['郵件 · 禮貌請求','目的|請求 + 截止時間|下一步','Could you send the signed form by noon so that we can process it today?','用 Could you + 原形，by noon 給截止時間，so that 交代原因。直接提出請求，毋須堆疊客套語。','send|sending|to send','Could you ___ the revised figures by noon?'],
    ['報告 · 結論與證據','觀察|比較基準|保留判斷','Revenue rose by 8% year on year, but the increase may reflect a one-off sale.','先陳述已知變化，再用 may 表達尚未證實的解釋。把第二句寫成確定事實會改變報告的含義。','may reflect|may reflects|may reflected','The increase ___ a one-off sale.'],
    ['市場點評 · 條件與風險','已知情況|if + 現在式|可能影響','Orders fell in May. If demand remains weak, margins could narrow.','第一句報告過去數據。第二句分開條件與推測，避免把預期當成事實。','remains|will remains|remaining','If demand ___ weak, margins could narrow.'],
    ['主謂一致與改錯','主語核心|介詞短語|動詞','The cost of these services is rising.','先遮住 of these services。主語核心是單數 cost，動詞用 is。換成 The costs of this service 就要用 are。','is|are|have','The number of accounts ___ rising.']
  ];
  const all=[...tenses,...topics];
  const ranges=['現在','過去','將來','從過去看將來'];
  const forms=['一般','進行','完成','完成進行'];
  // The original unit order is authoritative. Each addition has one teaching
  // unit and (where useful) an earlier lesson to revisit before applying it.
  const additions=[
    [4,'poss','先說 my account，再換成 the client’s account。兩種說法都交代戶口屬於誰。'],
    [5,17,'先找出時間的範圍，再分清「何時做」和「最遲何時做」。'],
    [6,0,'說日常習慣時，先看主語，再決定動詞是否加 s。',1],
    [8,'art','點一杯飲品時要說 a coffee。指回剛才那杯時，對方已知道是哪一杯。'],
    [9,'pprep','There is 告訴人有甚麼，再用介詞說明東西在哪裏。',5],
    [11,16,'先判斷名詞能否逐個數，再看雙方是否已知道你指哪一個。',8],
    [11,'few','還剩多少？先看能否逐個數，再分清「還有一些」和「幾乎沒有」。',8],
    [12,'so','由 It’s hot 開始，練習怎樣表達程度，說明天氣對行程的影響。'],
    [13,'freq','說完喜歡做甚麼，再補上多久做一次。先找出句中的動詞。',6],
    [15,1,'比較 We check every day 和 We are checking now。後一句是眼前的動作。',6],
    [16,4,'時間已經結束，動作就放在過去。規則動詞加 -ed，下節再練不規則變化。'],
    [17,'used','先說昨天做了甚麼，再說以前經常做、現在已不再做的事。',16],
    [18,8,'留意決定是在說話前還是說話時作出。即時承諾常用 will。'],
    [20,'agree','比較兩組數字時，先找真正的主語，再決定用 is 還是 are。',6],
    [23,18,'描述工作時，把所在機構、地區和匯報對象分開。',9],
    [24,5,'來電是過去的一個時間點。電話響起的那一刻，你正在做甚麼？',15],
    [24,'pastcont','用一般過去時交代來電，用過去進行時交代當時的背景。',16],
    [25,9,'約時間時，把視線放在明天某一刻，想像對方當時正在做甚麼。',18],
    [26,'phrasal','把請求講得具體一點。請人回電時，留意代詞放在 call 和 back 之間。',24],
    [27,31,'看到一串數字，先找主語的中心詞。不要被最靠近動詞的名詞帶走。',20],
    [31,2,'比較 yesterday 和 so far。前者已結束，後者把結果連到現在。',17],
    [31,'pfpast','同一筆貸款可以說明批出的日期，也可以計入本週至今的總數。時間範圍決定時態。',16],
    [32,28,'用電郵提出請求時，把截止時間和收到文件後的行動一起寫清楚。',26],
    [33,'tprep','安排會議時，分清開始時間、持續時間和提交期限。',31],
    [37,'deppreps','說明職責時，把動詞或形容詞和後面的介詞一起記。',23],
    [39,26,'先說升跌方向，再說起點、終點和相差多少。',27],
    [40,27,'把處理的文件放到句首，再決定是否需要交代由誰處理。'],
    [41,'caus','比較「文件被翻譯」和「我們請人翻譯文件」。後一句要交代誰作安排。',40],
    [43,21,'先找出名詞和主句，再判斷從句是用來辨認對象，還是補一句背景。'],
    [45,'nondef','回覆投訴時，對方已知道是哪個戶口。插入背景資料時，用逗號把它隔開。',43],
    [47,3,'看的是完成了多少，還是一直在做甚麼？後者把重點放在過程。',31],
    [48,19,'把目的、正在談的活動和被修飾的名詞逐一找出來。',40],
    [50,10,'交代項目進度時，站在未來的截止點回看，哪些工作屆時已完成？',31],
    [51,'futc','同一個里程碑，可以匯報屆時正在做的事，也可以匯報屆時已完成的事。',50],
    [52,20,'問題放進另一個句子裏，內層就改回主語在前、動詞在後。',19],
    [55,12,'對照 The file will be sent 和 He said the file would be sent。說話時間移到過去，預期也跟着移動。',18],
    [57,11,'面試談年資時，可以用將來的一個日期作終點，說明累積的工作時間。',47],
    [58,6,'將兩件過去的事排好先後。比過去參照點更早完成的事，用 had + 過去分詞。',31],
    [59,7,'禮貌地解釋延誤時，說明來電開始之前，大家已經等了多久。',58],
    [61,'report','把同事的建議轉述給客戶。先確定誰在說話，再調整代詞、時間和時態。',58],
    [64,23,'先分清現實條件和假設，再把假設移到已無法改變的過去。',46],
    [65,22,'預期與事實相反時，先說讓步背景，再交代真正的結果。',29],
    [66,'cond3','先回想第 127 天的交易核對。If we had checked, we would have caught it 是過去的結果。換成 we would know now，結果就延續到現在。',64],
    [67,29,'先寫可以核對的數字，再用第二句說明可能原因。',39],
    [69,25,'先找研報的主語和動詞，再把讓步和原因放回原處。',65],
    [71,24,'除了用強調句，也可以把限制條件放在句首。留意助動詞要移到主語前。',19],
    [72,30,'先交代已知數據，再分開寫出預測成立的條件和可能結果。',44],
    [75,13,'轉述電話會議中的行程時，保留當時對未來某一刻的預期。',61],
    [79,'wish','交代壞消息時，分清對現況不滿和對過去決定感到遺憾。',62],
    [80,14,'回顧最初的目標時，交代當時預計在期限前完成的成果。',50],
    [86,15,'在會議紀錄中辨認較少見的時態。先找過去的發言時間，再找到預計的終點和持續時間。',57]
  ];
  const byDay=new Map(),sets=new Map();
  function register(){
    for(const [unit,id,why,prior] of additions){
      const day=firstDay(unit),visual=typeof id==='number';
      const p=visual?null:gexOf(id),key=(visual?'gl-':'ge-')+id;
      const title=visual?all[id][0]:p.t;
      const items=visual?[{q:all[id][5],o:all[id][4].split('|'),a:0,ex:all[id][3],id:key}]:GEXMAP[id];
      items.forEach((it,index)=>{
        Object.assign(it,{day,origin:key,index});
        GXMAP[it.id]=it;
      });
      const category=visual?(id<16?1:[0,3,3,3,5,5,5,6,5,7,3,4,7,7,6,0][id-16]):p.c;
      const part={day,id,key,title,why,prior,visual,p,items,category};
      if(!byDay.has(day))byDay.set(day,[]);
      byDay.get(day).push(part);
      sets.set(key,items);
    }
    // Keep original review IDs and ordering; resurface only previously taught material.
    for(let n=1;n<=DAY_COUNT;n+=2){
      if(typeOf(n)==='lesson')continue;
      const bank=srcDays(n).flatMap(d=>parts(d));
      const picks=shuffleSeed(bank,79+n).slice(0,typeOf(n)==='test'?3:2);
      if(picks.length)sets.set('rs'+n,picks.map(p=>p.items[unitOf(n)%p.items.length]));
    }
  }
  function parts(n){return byDay.get(n)||[]}
  function keys(n){
    if(typeOf(n)==='lesson')return ['g'+n,...parts(n).map(x=>x.key)];
    return ['rg'+n,...(sets.has('rs'+n)?['rs'+n]:[])];
  }
  function goal(n){
    let need=0,have=0,go='';
    for(const key of keys(n)){
      const count=gxItems(key).length,right=score(key);
      need+=count;have+=right;
      if(!go&&right<count)go='gx-'+key;
    }
    return {t:typeOf(n)==='lesson'?'答對本課文法題':'答對本輪文法題',need,have,u:'題',m:1.2,go};
  }
  function graphic(i,pattern){
    if(i>=16)return '<div class="gl-path">'+pattern.split('|').map(s=>'<div>'+esc(s)+'</div>').join('')+'</div>';
    const row=i>>2,kind=i%4,point=[148,78,235,119][row],start=kind>=2?point-44:point-23;
    const ref=row===3?'<path d="M30 15 H114 l-5 -4 m5 4 -5 4" fill="none" stroke="currentColor"/><text x="30" y="10">當時</text>':'';
    const action=i===0?'<g fill="var(--accent)">'+[64,106,148,190,232].map(x=>'<circle cx="'+x+'" cy="36" r="4"/>').join('')+'</g>':kind===0?'<circle cx="'+point+'" cy="36" r="6" fill="var(--accent)"/>':
      '<path d="M'+start+' 36 H'+(kind===1?point+24:point-4)+'" stroke="var(--accent)" stroke-width="7" stroke-linecap="round" '+(kind===3?'stroke-dasharray="2 8"':'')+'/>';
    return '<div class="gl-time"><b>'+esc(pattern)+'</b><svg viewBox="0 0 300 68" role="img" aria-label="'+ranges[row]+' · '+forms[kind]+'"><g fill="currentColor" font-size="11" text-anchor="middle">'+ref+
      '<path d="M12 36 H288 l-6 -4 m6 4 -6 4 M148 22 v24" stroke="currentColor" opacity=".55" fill="none"/><path d="M'+point+' 21 v26" stroke="var(--jade)" stroke-width="2"/>'+action+
      '<text x="45" y="62">過去</text><text x="148" y="62">現在</text><text x="250" y="62">將來</text></g></svg><small>藍線表示參照時間，金色表示動作</small></div>';
  }
  const writing=[
    ['請客戶中午前交回簽妥表格，並解釋下一步。','Could you return the signed form by noon? We can then process your request today.','明確的請求、截止時間和下一步'],
    ['收入按年升 8%，原因可能是一次性銷售。寫兩句給主管。','Revenue rose by 8% year on year. A one-off sale may explain part of the increase.','數字、比較期間和不確定的原因'],
    ['五月訂單減少。寫出一項有條件的影響。','Orders fell in May. If this continues, we may need to revise our forecast.','已知事實、假設條件和可能後果']
  ];
  function topicsFor(n){
    const base=L[n].gram.t,labels=parts(n).map(x=>x.title);
    return labels.filter(t=>!base.includes(t)&&!labels.some(other=>other!==t&&other.includes(t)));
  }
  function study(n){
    return parts(n).map(({id,key,title,why,prior,visual,p,items})=>{
      const w=visual&&writing[id-28];
      const back=prior?'<a class="gs-back" href="#gram-'+firstDay(prior)+'">回看第 '+firstDay(prior)+' 天 · '+esc(L[firstDay(prior)].gram.t)+'</a>':'';
      const body=visual?graphic(id,all[id][1])+rowSent({en:all[id][2],zh:all[id][3]}):
        '<p>'+esc(p.d)+'</p><details class="dd"><summary>對照例句 · '+p.x.length+'</summary><div class="rows">'+p.x.map(x=>rowSent(pair(x))).join('')+'</div></details>';
      const task=w?'<details class="dd gs-write"><summary>選做 · 寫給同事或客戶</summary><label for="'+key+'">'+w[0]+'</label><textarea id="'+key+'" data-gl-note rows="3" maxlength="1200" placeholder="用英文寫兩句">'+esc(S.note[key]||'')+'</textarea><details><summary>對照範文</summary><p lang="en">'+w[1]+'</p><p>自查是否寫清'+w[2]+'。</p></details></details>':'';
      return '<section class="card gs-part gl-card"><h2 class="sec-h">'+esc(title)+'</h2><p class="gs-why">'+esc(why)+'</p>'+body+back+
        cardGx(key,items,gxTitle(key),gxSub(key))+task+'</section>';
    }).join('');
  }
  function review(n){
    const key='rs'+n;
    return sets.has(key)?cardGx(key,sets.get(key),gxTitle(key),gxSub(key)):'';
  }
  function nav(n){
    return '<nav class="gs-nav" aria-label="按課程順序學文法">'+
      (n>1?'<a href="#gram-'+(n-2)+'">‹ 上一節<span>第 '+(n-2)+' 天</span></a>':'<span></span>')+
      '<a href="#lib-gram">語法總表</a>'+
      (n+2<=DAY_COUNT?'<a href="#gram-'+(n+2)+'">下一節 ›<span>第 '+(n+2)+' 天</span></a>':'<span></span>')+'</nav>';
  }
  function list(){
    return Array.from({length:DAY_COUNT/2},(_,i)=>{
      const n=firstDay(i+1),g=goal(n),review=!L[n];
      const title=review?titleOf(n).t:L[n].gram.t;
      const sub=review?(typeOf(n)==='test'?'階段綜合練習':'本輪綜合練習'):topicsFor(n).join(' · ');
      const categories=GCAT.flatMap((c,j)=>c[2].includes(n)?[j]:[]).concat(parts(n).map(x=>x.category));
      return {n,title,sub,categories,review,...g,done:!!S.done[n]?.gram||!!S.fin[n]||g.have===g.need};
    });
  }
  function stats(rows=list()){
    const count=rows.filter(x=>x.done).length;
    const next=rows.find(x=>!x.done);
    return {count,next,total:rows.length};
  }
  function directory(){
    const rows=list(),{count,total,next}=stats(rows);
    const resume=next?'<a class="btn pri" href="#gram-'+next.n+'">'+(count||next.have?'繼續':'開始')+'第 '+next.n+' 天 ›</a>':'<b>全部完成 ✓</b>';
    return '<section class="card gs-head"><div class="ml-line"><div><small>文法進度</small><strong>'+count+' <span>/ '+total+' 節</span></strong></div>'+resume+'</div>'+
      '<p class="small muted">單數日學文法，隔天練聽說讀。點課名直接進入當天的文法步驟。</p>'+
      '<select id="gs-filter" aria-label="按文法類別篩選"><option value="">全部類別 · 按上課順序</option>'+GCAT.map((c,i)=>'<option value="'+i+'">'+esc(c[0])+'</option>').join('')+'</select></section>'+
      PHASES.map(ph=>{
        const group=rows.filter(x=>x.n>=ph.from&&x.n<=ph.to);
        return '<details class="card gs-phase"'+(group.includes(next||rows[0])?' open':'')+'><summary><span>'+esc(ph.t)+'<small>第 '+ph.from+'–'+ph.to+' 天</small></span><small>'+group.filter(x=>x.done).length+' / '+group.length+' 節</small></summary>'+
          group.map(x=>'<a class="gs-row'+(x.review?' gs-review':'')+'" data-cats="'+x.categories.join(' ')+'" href="#gram-'+x.n+'"'+(x===next?' aria-current="step"':'')+'><span class="gs-day">第 '+x.n+' 天</span><span>'+esc(x.title)+(x.sub?'<small>'+esc(x.sub)+'</small>':'')+'</span><span class="gs-score">'+(x.done?'<b aria-label="已完成">✓</b>':x.have?x.have+'/'+x.need:'›')+'</span></a>').join('')+'</details>';
      }).join('');
  }
  document.addEventListener('change',e=>{
    if(e.target.id!=='gs-filter')return;
    const cat=e.target.value;
    document.querySelectorAll('.gs-phase').forEach(el=>{
      if(el.dataset.initial===undefined)el.dataset.initial=el.open?'1':'0';
      el.querySelectorAll('.gs-row').forEach(a=>a.hidden=!!cat&&!a.dataset.cats.split(' ').includes(cat));
      el.hidden=!el.querySelector('.gs-row:not([hidden])');
      el.open=cat?!el.hidden:el.dataset.initial==='1';
    });
  });
  document.addEventListener('input',e=>{
    if(e.target.hasAttribute('data-gl-note')){S.note[e.target.id]=e.target.value.slice(0,1200);save()}
  });
  function maskFor(key){
    if(key in S.grammarRight)return S.grammarRight[key];
    if(key.startsWith('gl-')&&S.grammarLab[key.slice(3)]===1)return 1;
    return S.quiz[key]===100?(1<<(gxItems(key)?.length||0))-1:0;
  }
  function restore(key,items){
    if(key==='mg')return {};
    const mask=maskFor(key),st={};
    items.forEach((it,i)=>{if(mask&(1<<i))st[i]=it.a});
    return st;
  }
  function correct(key,i,ok){
    if(key==='mg')return;
    const mask=maskFor(key);
    S.grammarRight[key]=ok?mask|(1<<i):mask&~(1<<i);
    if(key.startsWith('gl-'))S.grammarLab[key.slice(3)]=ok?1:-1;
  }
  function score(key){
    let mask=maskFor(key),total=0;
    while(mask){total+=mask&1;mask>>>=1}
    return total;
  }
  return {register,parts,topicsFor,study,review,nav,goal,stats,directory,restore,correct,items:key=>sets.get(key)};
})();
