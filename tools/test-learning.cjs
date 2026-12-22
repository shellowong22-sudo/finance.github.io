// Run from any directory with node tools/test-learning.cjs.
const fs=require('node:fs'), path=require('node:path'), vm=require('node:vm');
const assert=require('node:assert/strict');
const root=path.join(__dirname,'../e90-k9udgvwtys');
const context=vm.createContext({S:{pg:{q:{}},quiz:{},mis:{},log:{}},document:{addEventListener(){}},
  pgInit(){},pgQ(){},pgChanged(){},pgQn(){return 0},save(){},dkey:()=>String(context.today),dnum:()=>context.today,
  today:1,unitOf:n=>Math.ceil(n/2),srcDays:()=>[],hashStr:()=>1,shuffleSeed:v=>v});
function load(name){
  vm.runInContext(fs.readFileSync(path.join(root,'course/'+name+'.js'),'utf8'),context,{filename:name});
}
const read=code=>vm.runInContext(code,context);
for(const name of ['sequence','lexicon-data','lexicon-examples','lexicon','term-examples','word-usage','memory','briefings','recall'])load(name);
const bank=read('COURSE_LEXICON'),memory=read('MEMORY'),recall=read('RECALL');
const ids=new Set(),keys=new Set(),sentences=new Set();
for(let day=1;day<=180;day++){
  const words=bank.words(day);
  assert([55,56].includes(words.length));
  for(const w of words){
    assert.equal(w.day,day);assert.equal(bank.at(w.rank),w);
    assert.ok(w.ipa&&w.zh&&w.ex&&w.exzh&&memory.blank(w),w.k);
    assert(!/[⁇�▁]/.test(w.exzh),w.k);
    const cloze=memory.blank(w);
    assert.equal(cloze.sentence.replaceAll('____',cloze.form).toLowerCase(),w.ex.toLowerCase(),w.k);
    assert.match(w.exzh,/[\u3400-\u9fff]/,w.k);
    assert(!sentences.has(w.ex.toLowerCase()),'Repeated example for '+w.k);
    sentences.add(w.ex.toLowerCase());
    ids.add(w.rank);keys.add(w.k);
  }
  if(day%2===0){
    const facts=read('BRIEFINGS').questions(day,[]);
    assert.equal(facts.length,2);
    for(const item of facts){
      assert.equal(new Set(item.o).size,3);
      assert.ok(item.o[item.a]&&item.en&&item.why&&item.question);
    }
  }
}
assert.equal(ids.size,10000);assert.equal(keys.size,10000);
// Check the course decks against the words students actually see.
const usage=read('WORD_USAGE');
const sets={2:['sorry'],10:['quarter'],22:['exchange'],29:['write'],50:['reschedule'],51:['share'],53:['quarter'],80:['balance'],82:['share'],143:['rally']};
const course=context.L=Object.fromEntries(Object.entries(sets).map(([day,items])=>[day,{themes:items.map(en=>({en,ex:en==='rally'?'Tech stocks rallied after two days of losses.':''}))}]));
usage.apply(Object.keys(course),course,{});
// Examples stay usable in cloze mode and migrate only from course material.
{
  const stub=context.hashStr;
  context.hashStr=read(fs.readFileSync(path.join(root,'index.html'),'utf8').match(/function hashStr\(s\)\{[^\n]+/)[0]+'\nhashStr');
  for(const [key,pattern] of [['joint',/joint account/],['variable',/interest rate/],['model',/valuation model/],['solvent',/company stay solvent/],['split',/split the bill/]]){
    const w=bank.find(key),cloze=memory.blank(w);
    assert.match(w.ex,pattern);
    assert.equal(cloze.sentence.replace('____',cloze.form),w.ex);
    assert.match(w.exzh,/[\u3400-\u9fff]/);
  }
  const w=bank.find('model');
  const old={en:'model',ex:'I made a model plane.',exzh:'我造了一架模型飛機。',exId:261960,exAuthor:'CK',zhId:340090,zhAuthor:'nickyeow',zh:'我的詞義',note:'keep',src:'d'+w.day};
  for(const patch of [{ex:'My own example.'},{exzh:'自己的翻譯'},{sourceText:'book'}]){
    const copy={...old,...patch};
    usage.refreshSaved(w.k,copy,w.day);
    assert.deepEqual(copy,{...old,...patch});
  }
  const saved={...old};
  usage.refreshSaved(w.k,saved,w.day+1);
  assert.deepEqual(saved,old);
  usage.refreshSaved(w.k,saved,w.day);
  assert.equal(saved.ex,w.ex);
  assert.equal(saved.exzh,w.exzh);
  assert.equal(saved.exId,undefined);
  assert.equal(saved.zhId,undefined);
  assert.equal(saved.note,old.note);
  assert.equal(saved.zh,old.zh);
  // Changes of tense and inserted names should not prevent cloze practice.
  for(const [day,en,ex,form] of [
    [3,'grow up in','I grew up in Shenzhen and moved here last year.','grew up in'],
    [4,'speak … at home','We speak Cantonese at home.','speak Cantonese at home'],
    [10,'put back by','Can we put the start time back by fifteen minutes?','put the start time back by']
  ]){
    const unit={themes:[{en,ex}]};
    usage.apply([day],{[day]:unit},{});
    const cloze=memory.blank(unit.themes[0]);
    assert.equal(cloze.form,form);
    assert.equal(cloze.sentence.replace('____',form),ex);
  }
  const deck=bank.find('deck');
  const draft={ex:"The car's deck is too hot to touch right now.",exzh:'現在車尾箱太熱，觸摸不到。',machine:2,note:'keep'};
  const edited={...draft,exzh:'私人譯文'};
  usage.refreshSaved(deck.k,edited,deck.day);
  assert.equal(edited.exzh,'私人譯文');
  usage.refreshSaved(deck.k,draft,deck.day);
  assert.equal(draft.ex,deck.ex);
  assert.equal(draft.exzh,deck.exzh);
  assert.equal(draft.machine,undefined);
  assert.equal(draft.note,'keep');
  // Refresh the last group of machine drafts without replacing personal notes or translations.
  const account=bank.find('dormant');
  const legacy={ex:'Are these plants in a dormant state during winter?',exzh:'這些植物冬天是否處於休眠狀態？',machine:2,note:'retain'};
  const personal={...legacy,exzh:'我的翻譯'};
  usage.refreshSaved(account.k,personal,account.day);
  assert.equal(personal.exzh,'我的翻譯');
  usage.refreshSaved(account.k,legacy,account.day);
  assert.equal(legacy.ex,'How can I reactivate a dormant account?');
  assert.equal(legacy.exzh,account.exzh);
  assert.equal(legacy.machine,undefined);
  assert.equal(legacy.note,'retain');
  for(const [key,pattern] of Object.entries({rep:/sales rep/,con:/investment offer/,cognitive:/investment decision/,grace:/grace period/,provide:/proof of/,resume:/trading/})){
    const word=bank.find(key);
    assert.match(word.ex,pattern);
    const blank=memory.blank(word);
    assert.equal(blank.sentence.replace('____',blank.form),word.ex);
  }
  context.hashStr=stub;
}
context.ipaOf=()=>'';
context.dailyThemes=n=>course[n].themes;
context.typeOf=()=> 'lesson';
context.S.srs={};
context.wordReady=(key,t)=>memory.ready(context.S.srs[key],t);
const primary=day=>memory.levels(day)[0][0];
for(const [day,form] of [[29,'writing'],[82,'shares'],[143,'rallied']]){
  const w=primary(day),blank=memory.blank(w);
  assert.equal(blank.form,form);
  assert.equal(blank.sentence.replace('____',form),w.ex);
}
for(const [query,key] of [['药物','drug'],['账户结余','balance'],['银行','bank']]){
  assert(bank.search(query,100).items.some(w=>w.k===key),query);
}
assert.match(bank.find('drug').ex,/prescription for this drug/);
assert.match(bank.find('drug').exzh,/處方/);
assert.match(bank.find('balance').ex,/Octopus/);
assert.match(primary(80).ex,/outstanding balance/);
assert.match(primary(22).ex,/larger size/);
assert.match(primary(50).ex,/reschedule.*meeting/);
assert.match(primary(10).ex,/quarter to three/);
assert.match(primary(53).ex,/last quarter/);
assert.notEqual(primary(10).k,primary(53).k);
assert.equal(primary(51).k,'share');
assert.equal(primary(82).k,'share::equity');
memory.grade(primary(51).k,3);
assert.equal(memory.plan(82,0,{due:[]},0)[0],primary(82).k);
memory.grade(primary(82).k,2);
assert.equal(memory.plan(82,0,{due:[]},0).length,0);
context.today++;
assert.equal(memory.plan(82,0,{due:[]},0)[0],primary(82).k);
assert.equal(memory.plan(51,0,{due:[]},0).length,0);
for(const [key,ex] of Object.entries(read('TERM_EXAMPLES')))assert(ex.toLowerCase().includes(key),key);
for(const id of ['l:d2','r:d2','l:w60','r:60','r:doc-doc01']){
  recall.record(id,0,false);recall.record(id,0,false);
  assert.equal(recall.pending().length,1);assert.equal(recall.correct(id),0);
  recall.record(id,0,true);
  assert.equal(recall.pending()[0].due,context.today+1);assert.equal(recall.correct(id),1);
  context.today++;
  recall.record(id,0,true);assert.equal(recall.pending().length,0);
}
const html=fs.readFileSync(path.join(root,'index.html'),'utf8'),sw=fs.readFileSync(path.join(root,'sw.js'),'utf8');
const pairs=JSON.parse(html.match(/const MEANING=(\[[\s\S]*?\]);/)[1]);
assert(pairs.length>=112);
assert.equal(new Set(pairs.map(x=>x[0])).size,pairs.length);
for(const [head,day,desk,en,zh,finance,translation] of pairs){
  assert(day&&desk&&zh&&translation&&en!==finance,head);
  for(const term of head.split(' / ')){
    for(const sentence of [en,finance])assert(memory.blank({en:term,ex:sentence}),term);
  }
}
for(const [,url] of html.matchAll(/(?:src|href)="((?:course|usage)\/[\w.-]+\.(?:js|css)(?:\?v=\w+)?)"/g)){
  assert(sw.includes("'./"+url+"'"),url);
}
// Use the same tokenizer, exact role table and overrides as the reader.
let checkUsageColours;
{
  const env=vm.createContext({document:{},window:{},navigator:{userAgent:'iPhone'},MutationObserver:class{}});
  const code=fs.readFileSync(path.join(root,'course/sentence-order.js'),'utf8');
  // A stale data URL can leave a phone with new controls and old sentence colours.
  const roleUrls=Array.from(code.matchAll(/'(course\/role-(?:main|study)\.json\?v=\w+)'/g),m=>m[1]);
  assert.equal(roleUrls.length,2);
  for(const url of roleUrls)assert(sw.includes("'./"+url+"'"),url);
  for(const selector of ['.bkcover','.bkpart>summary','.bkrow','.at-cover']){
    assert(code.match(/const skip='([^']+)'/)[1].split(',').includes(selector),selector);
  }
  const data=JSON.parse(fs.readFileSync(path.join(root,'course/role-main.json'),'utf8'));
  env.roles=data[0];
  vm.runInContext(code.replace('const bank={}', 'const bank={main:roles}'),env);
  const order=vm.runInContext('SENTENCE_ORDER',env);
  checkUsageColours=en=>{
    const parts=order.analyse(en);
    assert(parts.length && parts.every(part=>part.exact),en);
  };
  const tests=[
    [bank.find('thread').ex,'usvooooaa'],
    [bank.find('payable').ex,'ousvooca'],
    [bank.find('stoke').ex,'ussvo'],
    [bank.find('dormant').ex,'ausvooo'],
    ['Thanks very much for your help.','faaaaa'],
    ['The fee was charged twice and subsequently refunded.','ssbvalav'],
    ['Could you make the toast extra crisp?','usvooac'],
    ['The fund’s return was below its benchmark this quarter.','sssskcccaa'],
    ['Tom, can you send me the meeting link?','fusviooo'],
    ["Don't be shy. Go and mingle.",'uukc/vlv'],
    ['I check the figures.','svoo'],
    ['I am a new analyst.','skccc'],
    ['If you heat ice, it melts.','lsvosv'],
    ['When I opened the box, it was empty.','lsvooskc'],
    ['Revenue rose while operating costs stayed flat.','svlsskc'],
    ['The contract states who is liable for the cost.','ssvskcaaa'],
    ['We chose between three named suppliers.','svaaaa'],
    ['Practise saying it in front of a colleague.','vvoaaaaa']
  ];
  for(const [text,expected] of tests){
    const parts=order.analyse(text);
    assert(parts.every(p=>p.exact),text);
    assert.equal(parts.map(p=>p.groups.map(g=>g.k.repeat(p.text.slice(g.start,g.end).match(/[a-z]+|\d+/ig).length)).join('')).join('/'),expected,text);
  }
  assert.match(bank.find('thread').zh,/電郵/);
  assert.match(bank.find('stoke').zh,/刺激/);
  const hashStub=context.hashStr;
  context.hashStr=read(html.match(/function hashStr\(s\)\{[^\n]+/)[0]+'\nhashStr');
  const destroy=bank.find('destroy');
  for(const translation of ['你想成為自由就摧毀你的電視。','我的翻譯']){
    const saved={ex:'If you want to be free, destroy your television set.',exzh:translation,note:'keep'};
    usage.refreshSaved('destroy',saved,destroy.day);
    assert.equal(saved.exzh,translation==='我的翻譯'?translation:destroy.exzh);
    assert.equal(saved.note,'keep');
  }
  context.hashStr=hashStub;
  const stoke=bank.find('stoke');
  for(const meaning of ['v. 司爐；(使)大吃','個人筆記']){
    const saved={ex:stoke.ex,zh:meaning};
    usage.refreshSaved('stoke',saved,stoke.day);
    assert.equal(saved.zh,meaning==='個人筆記'?meaning:stoke.zh);
  }
}
// Capture the actual click handler. Wrong answers survive a round and leave
// the review list on correction without replacing the full-length best score.
{
  const handlers={},env=vm.createContext({
    S:{},esc:s=>s,sayBtn:()=>'',snOn:()=>false,shuffle:a=>a.slice(),window:{addEventListener(){}},save(){},renderKeep(){},
    document:{addEventListener:(k,fn)=>handlers[k]=fn,querySelector:()=>null}
  });
  for(const name of ['prepositions','content','drills','app']){
    vm.runInContext(fs.readFileSync(path.join(root,'usage/'+name+'.js'),'utf8'),env);
  }
  const app=vm.runInContext('ENGLISH_USAGE',env);
  const examples=vm.runInContext(`[
    ...USAGE_PREPOSITIONS.flatMap(r=>r[6].map(x=>x[1])),
    ...USAGE_ARTICLES.flatMap(r=>r[2].map(x=>x[0])),
    ...USAGE_COLLOCATIONS.map(r=>r[3])
  ]`,env);
  examples.forEach(checkUsageColours);
  const seen=new Set(examples);
  function checkFeedback(view){
    const en=view.match(/data-usage-save="([^"]+)"/)?.[1];
    assert(en && !/___|undefined|Ø/.test(en),en);
    checkUsageColours(en);
    return en;
  }
  const click=(usageAct,answer)=>handlers.click({target:{closest:s=>s==='[data-usage-act]'?{dataset:{usageAct,answer}}:null}});
  for(const [topic,questions] of Object.entries(vm.runInContext('USAGE_QUIZZES',env))){
    assert(app.render(topic).includes('綜合練習 · '+questions.length+' 題'));
    assert.equal(new Set(questions.map(q=>q[0])).size,questions.length);
    app.render('practice-'+topic);
    questions.forEach(([,opts,a],i)=>{
      click('answer',i<2?(a+1)%opts.length:a);
      seen.add(checkFeedback(app.render('practice-'+topic)));
      click('next');
    });
    assert.equal(app.mistakeCount(),2);
    assert(app.mistakePanel().includes('#lib-usage-retry-'+topic));
    assert(app.render('retry-'+topic).includes('1 / 2'));
    for(const [, ,a] of questions.slice(0,2)){
      click('answer',a);click('next');
    }
    assert.equal(app.mistakeCount(),0);
    const drills=vm.runInContext('USAGE_DRILLS',env)[topic];
    const rows=vm.runInContext('USAGE_'+topic.toUpperCase(),env);
    const keys=Array.from(rows,(r,i)=>topic==='articles'?String(i+1):r[1].toLowerCase().match(/[a-z0-9]+/g).join('-'));
    assert.deepEqual(Object.keys(drills),keys);
    for(const key of keys){
      const [en,others,zh,why]=drills[key];
      const match=en.match(/\[([^\]]*)\]/);
      assert(match && zh && why,key);
      assert.equal(new Set([...others,match[1]||'Ø']).size,3,key);
      assert(app.render('try-'+topic+'-'+key).includes('usage-answers'),key);
    }
    for(let i=0;i<keys.length;i+=6){
      const route='batch-'+topic;
      assert(app.render(route).includes('1 / 6'));
      for(let j=0;j<6;j++){
        click('answer',i+j===keys.length-1?0:2);
        const feedback=app.render(route);
        assert(feedback.includes('usage-feedback') && feedback.includes('usage-reminder'));
        const en=checkFeedback(feedback);
        assert(!seen.has(en),'Use a fresh context in the drill: '+en);
        seen.add(en);
        click('next');
      }
      assert(app.render(route).includes('已答對 '+Math.min(i+6,keys.length-1)+' / '+keys.length));
      click('again');
    }
    assert.equal(app.mistakeCount(),1);
    assert(app.render('retry-'+topic).includes('1 / 1'));
    click('answer',2);click('next');
    assert.equal(app.mistakeCount(),0);
    assert.equal(new Set(env.S.usage.done[topic]).size,keys.length);
    assert.equal(env.S.usage.best[topic],questions.length-2);
  }
}
console.log('Passed sentence colours, 334 reference examples, 204 usage drills, 54 quiz questions and mistake review.');
console.log('Passed 180 daily word groups, 10,000 entries, 90 listening cases, review scheduling and offline asset checks.');
