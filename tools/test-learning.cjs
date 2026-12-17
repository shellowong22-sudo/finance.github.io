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
for(const name of ['sequence','lexicon-data','lexicon-examples','lexicon','term-examples','memory','briefings','recall'])load(name);
const bank=read('COURSE_LEXICON'),memory=read('MEMORY'),recall=read('RECALL');
const ids=new Set(),keys=new Set();
for(let day=1;day<=180;day++){
  const words=bank.words(day);
  assert([55,56].includes(words.length));
  for(const w of words){
    assert.equal(w.day,day);assert.equal(bank.at(w.rank),w);
    assert.ok(w.ipa&&w.zh&&w.ex&&w.exzh&&memory.blank(w),w.k);
    assert(!/[⁇�▁]/.test(w.exzh),w.k);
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
for(const [,url] of html.matchAll(/(?:src|href)="(course\/[\w.-]+\.(?:js|css)(?:\?v=\w+)?)"/g)){
  assert(sw.includes("'./"+url+"'"),url);
}
console.log('Passed 180 daily word groups, 10,000 entries, 90 listening cases, review scheduling and offline asset checks.');
