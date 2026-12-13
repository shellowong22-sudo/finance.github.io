'use strict';
const GRAMMAR_LAB=(()=>{
  // Each row pairs a visual pattern with a workplace decision and an editing task.
  const tenses=[
    ['一般現在','review / reviews','We review limits every June.','每年六月例行審查，不指某一次。','reviews|reviewed|are reviewing','Our manager ___ the limits every June as a standing policy.'],
    ['現在進行','am / is / are + doing','We are reviewing the file now.','目前正在處理，尚未完成。','are reviewing|have reviewed|will review','Please wait. We ___ the file right now.'],
    ['現在完成','have / has + done','We have approved three loans so far.','統計截至目前的結果。','have approved|will approve|approve','So far this week, we ___ three loans.'],
    ['現在完成進行','have / has been + doing','We have been checking trades since nine.','從九時延續至今，強調過程。','have been checking|are checking|will check','We ___ trades since nine and are still busy.'],
    ['一般過去','did','We sent the report yesterday.','昨天是已結束的時間。','sent|have sent|send','We ___ the report yesterday.'],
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
    ['冠詞怎樣選','泛指一個 → a / an|指定那一個 → the|泛指一類 → 複數或不可數名詞免冠詞','I opened an account. The account is now active.','首次介紹用 an，因為 account 以元音音素開頭。第二句指剛才那個戶口。對照 Banks manage risk，兩個名詞都泛指。','the|a|an','I received a form. Please sign ___ form I just sent you.'],
    ['介詞的時間範圍','at · 一點|on · 一天|in · 一段','We met at nine on Monday in April.','把月份想成框，星期一是框內的一格，九時是格內的一點。by Friday 是最遲星期五，until Friday 是一直持續到星期五。','by|until|since','Please submit the signed form ___ Friday at the latest.'],
    ['位置與方向','at · 地點|in · 範圍|to · 方向','I work at a bank in Central and report to the head of risk.','at 把銀行當作工作地點，in 表示在中環範圍內，report to 接匯報對象。固定搭配要整組記。','to|at|for','I report directly ___ the chief financial officer.'],
    ['非謂語動詞','to do · 目的|doing · 活動|done · 被動','To reduce risk, we stopped buying bonds issued by the firm.','To reduce 交代目的，stopped buying 表示停止買入。issued by 修飾 bonds，債券是被發行的。stop to check 則是停下來去核對。','reviewing|to review|reviewed','The team finished ___ the file before lunch.'],
    ['名詞從句','主句|whether + 主語|動詞','Could you confirm whether the funds have arrived?','把整條問題當作 confirm 的受詞。內層用陳述語序。直接問才用 Have the funds arrived?','the funds have arrived|have the funds arrived|arrived the funds have','Please check whether ___.'],
    ['定語從句','名詞|that / which / who|補充或限定','The report that you sent explains the gap.','主幹是 The report explains the gap。that you sent 限定是哪一份報告。逗號後的非限定從句用 which，不用 that。','which|that|what','Our annual report, ___ came out in May, includes the figures.'],
    ['狀語從句','讓步 · although|主句 · 結果|原因 · because','Although sales rose, profit fell because costs increased.','先給出與預期相反的背景，再交代結果和原因。although 後接完整句，despite 後接名詞或動名詞。','Although|Despite|Because of','___ sales rose, profit fell.'],
    ['假設與過去反事實','if + had done|過去條件未發生|would have + done','If we had checked the file, we would have noticed the error.','過去未檢查，所以未發現。若影響延續至現在，用混合條件句 If we had checked, we would know now.','had checked|would check|check','If we ___ yesterday, we would have seen the error.'],
    ['倒裝與強調','Only after + 事件|助動詞 + 主語|動詞原形','Only after the audit did we identify the gap.','Only after 放句首，主句用 did we identify。強調時間也可寫 It was after the audit that we identified the gap.','did we release|we released|did we released','Only after approval ___ the payment.'],
    ['研報長句拆解','背景 · Although rates fell|主幹 · demand remained weak|原因 · because ...','Although rates fell, demand for loans that require collateral remained weak because firms delayed expansion.','先找 demand remained weak。for loans 說明哪種需求，that require collateral 限定需抵押的貸款。最後才補回利率下跌和企業延遲擴張。','demand remained weak|rates fell|firms delayed expansion','Which clause states the main finding? ___'],
    ['數字與幅度','from 4% · 起點|to 5% · 終點|by 1 percentage point · 差額','The rate rose from 4% to 5%, an increase of one percentage point.','5% 減 4% 為一個百分點。相對升幅為 (5 − 4) ÷ 4，即 25%。指出比較基準才能避免誤解。','one percentage point|one per cent|five percentage points','The rate rose from 4% to 5%. It rose by ___.'],
    ['被動語態與責任','受事者|be + 過去分詞|by + 執行人','The request was approved by the credit team.','更新進度時將 request 放前面。分配責任時可改成 The credit team approved the request.','was approved|was approve|approved','The request ___ by our team yesterday.'],
    ['郵件 · 禮貌請求','目的|請求 + 截止時間|下一步','Could you send the signed form by noon so that we can process it today?','用 Could you + 原形，by noon 給截止時間，so that 交代原因。直接提出請求，毋須堆疊客套語。','send|sending|to send','Could you ___ the revised figures by noon?'],
    ['報告 · 結論與證據','觀察|比較基準|保留判斷','Revenue rose by 8% year on year, but the increase may reflect a one-off sale.','先陳述已知變化，再用 may 表達尚未證實的解釋。把第二句寫成確定事實會改變報告的含義。','may reflect|may reflects|may reflected','The increase ___ a one-off sale.'],
    ['市場點評 · 條件與風險','已知情況|if + 現在式|可能影響','Orders fell in May. If demand remains weak, margins could narrow.','第一句報告過去數據。第二句分開條件與推測，避免把預期當成事實。','remains|will remains|remaining','If demand ___ weak, margins could narrow.'],
    ['主謂一致與改錯','主語核心|介詞短語|動詞','The cost of these services is rising.','先遮住 of these services。主語核心是單數 cost，動詞用 is。換成 The costs of this service 就要用 are。','is|are|have','The number of accounts ___ rising.']
  ];
  const all=[...tenses,...topics];
  const ranges=['現在','過去','將來','從過去看將來'];
  const forms=['一般','進行','完成','完成進行'];
  const map=[[1,3,11,19,22],[5],[23],[13,48],[49,53],[43],[29,52,64],[44,46,62],[69],[71,80,88],[20,27,50,66],[40,41,55],[24,25,32,59],[51,65,67,74],[61,68,75],[2,4,6,9]];
  function forDay(n){
    const u=unitOf(n);
    const tense=({15:1,16:4,17:4,18:8,31:2,47:3,58:6})[u];
    if(tense!==undefined)return tense;
    const i=map.findIndex(ids=>ids.includes(u));
    return 16+(i>=0?i:u<=30?12:u<=60?9:13);
  }
  const done=i=>S.grammarLab[i]===1;
  function button(i){
    return '<button data-act="gl-open" data-id="'+i+'">'+esc(all[i][0])+(done(i)?' ✓':'')+'</button>';
  }
  function directory(){
    return '<section class="card gl-index"><h2 class="sec-h">文法圖解 <span class="tag">答對 '+all.filter((_,i)=>done(i)).length+' / '+all.length+'</span></h2>'+
      '<details><summary>時態地圖 · 16 種組合</summary><p class="small muted">先看時間，再看動作的狀態。點一格讀例句與練習。</p>'+
      ranges.map((r,j)=>'<h4>'+r+'</h4><div class="gl-grid tense">'+forms.map((x,i)=>button(4*j+i).replace(all[4*j+i][0],x)).join('')+'</div>').join('')+'</details>'+
      ['句型與用法','金融寫作與改錯'].map((t,j)=>'<details><summary>'+t+' · 8 課</summary><div class="gl-grid">'+topics.slice(j*8,j*8+8).map((_,i)=>button(16+j*8+i)).join('')+'</div></details>').join('')+'</section>';
  }
  function link(n){
    const i=forDay(n);
    return '<button class="gl-link" data-act="gl-open" data-id="'+i+'"><span><small>圖解與改錯</small>'+esc(all[i][0])+'</span>'+(done(i)?'✓':'›')+'</button>';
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
  let pick=null;
  const writing=[
    ['請客戶中午前交回簽妥表格，並解釋下一步。','Could you return the signed form by noon? We can then process your request today.','明確的請求、截止時間和下一步'],
    ['收入按年升 8%，原因可能是一次性銷售。寫兩句給主管。','Revenue rose by 8% year on year. A one-off sale may explain part of the increase.','數字、比較期間和不確定的原因'],
    ['五月訂單減少。寫出一項有條件的影響。','Orders fell in May. If this continues, we may need to revise our forecast.','已知事實、假設條件和可能後果']
  ];
  function card(i){
    const [title,pattern,en,zh,choices,q]=all[i],opts=choices.split('|'),w=writing[i-28];
    return '<div class="gl-card"><h3>'+esc(title)+'</h3>'+graphic(i,pattern)+rowSent({en,zh})+
      '<p lang="en" class="gl-question">'+esc(q)+'</p><div class="ml-opts">'+shuffleSeed([0,1,2],i+31).map(k=>
        '<button class="btn '+(k===pick?(k?'ml-bad':'ml-good'):'')+'" data-act="gl-check" data-id="'+i+'" data-choice="'+k+'"'+(pick===0?' disabled':'')+'>'+esc(opts[k])+'</button>').join('')+'</div>'+
      '<p role="status" class="small">'+(pick===null?'':pick===0?'✓ 正確 · '+esc(q.replace('___',opts[0])):'再想一想。'+esc(zh))+'</p>'+
      (w?'<label for="gl-write">'+w[0]+'</label><textarea id="gl-write" rows="3" maxlength="1200" placeholder="用英文寫兩句">'+esc(S.note['gl-'+i]||'')+'</textarea><details><summary>對照範文</summary><p lang="en">'+w[1]+'</p><p>自查是否寫清'+w[2]+'。</p></details>':'')+
      '<div class="ml-line"><button class="ml-link" data-act="gl-open" data-id="'+((i+31)%32)+'">‹ 上一課</button><button class="btn pri" data-act="gl-open" data-id="'+((i+1)%32)+'">下一課 ›</button></div></div>';
  }
  let active=0;
  function action(a,ds){
    const i=+ds.id;if(!all[i])return;
    if(a==='gl-open'){active=i;pick=null;openSheet(()=>card(i));return}
    if(active!==i||pick===0)return;
    pick=+ds.choice;
    S.grammarLab[i]=pick===0?1:-1;S.log[dkey()]=1;save();
    const directoryEl=document.querySelector('.gl-index');
    if(directoryEl){
      const opens=[...directoryEl.querySelectorAll('details')].map(x=>x.open);
      directoryEl.outerHTML=directory();
      document.querySelectorAll('.gl-index details').forEach((x,j)=>x.open=opens[j]);
    }
    document.querySelectorAll('.gl-link[data-id="'+i+'"]').forEach(el=>el.lastChild.textContent=done(i)?'✓':'›');
    const y=document.querySelector('.sheet')?.scrollTop||0;
    refreshSheet();document.querySelector('.sheet').scrollTop=y;
  }
  document.addEventListener('input',e=>{
    if(e.target.id==='gl-write'){S.note['gl-'+active]=e.target.value.slice(0,1200);save()}
  });
  function correct(key,i,ok){
    if(!(key in S.grammarRight)&&S.quiz[key]===100)S.grammarRight[key]=(1<<(gxItems(key)?.length||0))-1;
    if(ok)S.grammarRight[key]=(S.grammarRight[key]||0)|(1<<i);
    else S.grammarRight[key]=(S.grammarRight[key]||0)&~(1<<i);
  }
  function score(key){
    if(!(key in S.grammarRight)&&S.quiz[key]===100)return gxItems(key)?.length||0;
    let mask=S.grammarRight[key]||0,total=0;
    while(mask){total+=mask&1;mask>>>=1}
    return total;
  }
  return {directory,link,action,score,correct};
})();
